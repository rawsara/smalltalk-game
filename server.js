// 수다 한 장 — 방 모드 서버
// 실행: npm install && npm start  →  http://localhost:3000
const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const { CARD_TEXT, FOLLOW, PRESETS } = require('./cards.js');

const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 8;
const CHAT_KEEP = 150;
const HISTORY_KEEP = 30;
const EMPTY_ROOM_TTL = 30 * 60 * 1000;   // 모두 나간 방은 30분 뒤 정리
const HOST_HANDOVER_MS = 60 * 1000;      // 방장이 1분 넘게 오프라인이면 방장 넘기기

/* ---------- 카드 ---------- */
const ALL = [];
for (const [cat, text] of Object.entries(CARD_TEXT)) {
  text.trim().split('\n').forEach((line, i) => {
    const [d, ko, en, f] = line.split('|');
    ALL.push({ id: cat + '-' + i, c: cat, n: i + 1, d: +d, ko: ko.trim(), en: (en || '').trim(), f: (f || '').trim() === 'f' });
  });
}
const BYID = new Map(ALL.map(c => [c.id, c]));
const CAT_IDS = [...new Set(ALL.map(c => c.c))];

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const clip = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);

/* ---------- 방 ---------- */
const rooms = new Map();
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() {
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!rooms.has(c)) return c;
  }
}

function cleanSettings(input, prev) {
  const s = Object.assign({ deck: 'all', tab: 'all', mode: 'all', timer: 0 }, prev || {});
  if (input) {
    if (input.deck === 'all' || PRESETS.some(p => p.id === input.deck)) s.deck = input.deck;
    if (input.tab === 'all' || CAT_IDS.includes(input.tab)) s.tab = input.tab;
    if (input.mode === 'all' || input.mode === 'drawer') s.mode = input.mode;
    const t = Math.round(+input.timer);
    if (Number.isFinite(t) && t >= 0 && t <= 600) s.timer = t;
  }
  return s;
}

function poolIds(room) {
  const st = room.settings;
  let list = ALL;
  if (st.deck !== 'all') {
    const p = PRESETS.find(x => x.id === st.deck);
    list = ALL.filter(c => p.cats.includes(c.c) && !(p.familyLove && c.c === 'love' && !c.f) && (c.c === 'either' || p.depths.includes(c.d)));
  }
  if (st.tab !== 'all') list = list.filter(c => c.c === st.tab);
  return list.map(c => c.id);
}
function rebuildPile(room) {
  const ids = poolIds(room);
  room.pile = shuffle(ids.filter(id => !room.seen.has(id)));
}

function createRoom(host, settings) {
  const room = {
    code: newCode(), hostId: host.id, players: [host],
    settings: cleanSettings(settings), seen: new Set(), pile: [], queue: [],
    turnIdx: 0, round: null, roundSeq: 0, history: [], chat: [], chatSeq: 0,
    emptyTimer: null, hostTimer: null, createdAt: Date.now()
  };
  rebuildPile(room);
  rooms.set(room.code, room);
  return room;
}

const connected = room => room.players.filter(p => p.connected);
const playerById = (room, id) => room.players.find(p => p.id === id);
const turnPlayer = room => room.players[room.turnIdx] || null;

function advanceTurn(room) {
  const n = room.players.length;
  if (!n) return;
  for (let k = 1; k <= n; k++) {
    const idx = (room.turnIdx + k) % n;
    if (room.players[idx].connected) { room.turnIdx = idx; return; }
  }
  room.turnIdx = (room.turnIdx + 1) % n;
}

function sysChat(room, text) { pushChat(room, { sys: true, text }); }
function pushChat(room, msg) {
  const m = Object.assign({ id: ++room.chatSeq, ts: Date.now() }, msg);
  room.chat.push(m);
  if (room.chat.length > CHAT_KEEP) room.chat.splice(0, room.chat.length - CHAT_KEEP);
  io.to(room.code).emit('chat:msg', m);
}

function publicState(room) {
  const r = room.round;
  return {
    code: room.code,
    hostId: room.hostId,
    settings: room.settings,
    players: room.players.map(p => ({ id: p.id, name: p.name, connected: p.connected })),
    turnId: turnPlayer(room) ? turnPlayer(room).id : null,
    pileCount: room.pile.length + room.queue.length,
    queueCount: room.queue.length,
    round: r && {
      n: r.n, card: r.card, drawerId: r.drawerId, mode: r.mode, phase: r.phase,
      follows: r.follows, timerEnd: r.timerEnd,
      answeredIds: Object.keys(r.answers),
      answers: r.phase === 'revealed' ? r.answers : null
    },
    history: room.history.slice(-HISTORY_KEEP),
    serverNow: Date.now()
  };
}
function broadcast(room) { io.to(room.code).emit('room:state', publicState(room)); }

function reveal(room, reason) {
  const r = room.round;
  if (!r || r.phase !== 'answering') return;
  r.phase = 'revealed';
  r.revealReason = reason;
  advanceTurn(room);
}
function checkAllAnswered(room) {
  const r = room.round;
  if (!r || r.phase !== 'answering' || r.mode !== 'all') return;
  const need = connected(room).map(p => p.id);
  if (need.length && need.every(id => r.answers[id] != null)) reveal(room, 'all');
}

function archiveRound(room) {
  const r = room.round;
  if (!r) return;
  room.history.push({ n: r.n, card: r.card, drawerId: r.drawerId, drawerName: (playerById(room, r.drawerId) || {}).name || r.drawerName, answers: r.answers, names: Object.fromEntries(room.players.map(p => [p.id, p.name])), follows: r.follows });
  if (room.history.length > HISTORY_KEEP) room.history.shift();
}

function draw(room, drawer) {
  archiveRound(room);
  let card;
  if (room.queue.length) card = room.queue.shift();
  else {
    if (!room.pile.length) {
      room.seen.clear(); rebuildPile(room);
      sysChat(room, '카드를 다 써서 더미를 다시 섞었어요.');
    }
    const id = room.pile.pop();
    if (!id) return false;
    room.seen.add(id);
    const c = BYID.get(id);
    card = { id: c.id, c: c.c, n: c.n, d: c.d, ko: c.ko, en: c.en };
  }
  const t = room.settings.timer;
  room.round = {
    n: ++room.roundSeq, card, drawerId: drawer.id, drawerName: drawer.name,
    mode: room.settings.mode, phase: 'answering', answers: {}, follows: [],
    timerEnd: t ? Date.now() + t * 1000 : null
  };
  return true;
}

function removePlayer(room, id) {
  const idx = room.players.findIndex(p => p.id === id);
  if (idx < 0) return;
  const [p] = room.players.splice(idx, 1);
  if (idx < room.turnIdx) room.turnIdx--;
  if (room.turnIdx >= room.players.length) room.turnIdx = 0;
  if (room.round && room.round.phase === 'answering') {
    delete room.round.answers[id];
    if (room.round.drawerId === id) reveal(room, 'left');
  }
  if (room.hostId === id) handOverHost(room);
  sysChat(room, `${p.name}님이 방을 나갔어요.`);
}
function handOverHost(room) {
  const next = connected(room)[0] || room.players[0];
  if (next && next.id !== room.hostId) {
    room.hostId = next.id;
    sysChat(room, `이제 ${next.name}님이 방장이에요.`);
  }
}
function scheduleCleanup(room) {
  clearTimeout(room.emptyTimer);
  if (connected(room).length) return;
  room.emptyTimer = setTimeout(() => { if (!connected(room).length) rooms.delete(room.code); }, EMPTY_ROOM_TTL);
}

/* ---------- 서버 ---------- */
const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 1e5 });

const send = file => (req, res) => res.sendFile(path.join(__dirname, file));
app.get(['/', '/index.html'], send('index.html'));
app.get(['/room', '/room.html'], send('room.html'));
app.get('/room.js', send('room.js'));
app.get('/cards.js', send('cards.js'));
app.get('/style.css', send('style.css'));
app.use('/assets', express.static(path.join(__dirname, 'assets'), { maxAge: '7d' }));
app.get('/healthz', (req, res) => res.json({ ok: true, rooms: rooms.size }));

io.on('connection', socket => {
  let room = null, me = null;

  const fail = (ack, error) => typeof ack === 'function' && ack({ ok: false, error });
  const okAck = (ack, extra) => typeof ack === 'function' && ack(Object.assign({ ok: true }, extra));
  const isHost = () => room && me && room.hostId === me.id;

  function attach(r, p) {
    room = r; me = p;
    p.connected = true; p.socketId = socket.id;
    socket.join(r.code);
    clearTimeout(r.emptyTimer);
    if (r.hostId === p.id) clearTimeout(r.hostTimer);
    socket.emit('chat:init', r.chat);
  }

  socket.on('room:create', (data, ack) => {
    if (room) return fail(ack, '이미 방에 들어와 있어요.');
    const name = clip(data && data.name, 10);
    const cid = clip(data && data.clientId, 64);
    if (!name || !cid) return fail(ack, '이름을 입력해 주세요.');
    const p = { id: cid, name, connected: true };
    const r = createRoom(p, data && data.settings);
    attach(r, p);
    sysChat(r, `${name}님이 방을 만들었어요. 방 코드는 ${r.code}예요.`);
    okAck(ack, { code: r.code, you: p.id });
    broadcast(r);
  });

  socket.on('room:join', (data, ack) => {
    if (room) return fail(ack, '이미 방에 들어와 있어요.');
    const code = clip(data && data.code, 8).toUpperCase();
    const name = clip(data && data.name, 10);
    const cid = clip(data && data.clientId, 64);
    const r = rooms.get(code);
    if (!r) return fail(ack, '그런 방이 없어요. 코드를 다시 확인해 주세요.');
    if (!name || !cid) return fail(ack, '이름을 입력해 주세요.');
    let p = playerById(r, cid);
    if (p) {
      const was = p.connected;
      p.name = name;
      attach(r, p);
      if (!was) sysChat(r, `${name}님이 다시 들어왔어요.`);
    } else {
      if (r.players.length >= MAX_PLAYERS) return fail(ack, `방이 가득 찼어요. 최대 ${MAX_PLAYERS}명까지 들어올 수 있어요.`);
      p = { id: cid, name, connected: true };
      r.players.push(p);
      attach(r, p);
      sysChat(r, `${name}님이 들어왔어요.`);
    }
    okAck(ack, { code: r.code, you: p.id });
    broadcast(r);
  });

  socket.on('room:settings', (data, ack) => {
    if (!isHost()) return fail(ack, '방장만 바꿀 수 있어요.');
    const before = JSON.stringify(room.settings);
    room.settings = cleanSettings(data, room.settings);
    if (before !== JSON.stringify(room.settings)) {
      rebuildPile(room);
      sysChat(room, '방장이 게임 설정을 바꿨어요.');
    }
    okAck(ack); broadcast(room);
  });

  socket.on('round:draw', (data, ack) => {
    if (!room) return fail(ack, '방에 먼저 들어와 주세요.');
    const r = room.round;
    if (r && r.phase === 'answering') return fail(ack, '아직 답변이 진행 중이에요.');
    const tp = turnPlayer(room);
    if (!tp || (tp.id !== me.id && !isHost())) return fail(ack, `${tp ? tp.name : '다른 사람'}님 차례예요.`);
    if (!draw(room, tp)) return fail(ack, '이 덱에는 카드가 없어요.');
    okAck(ack); broadcast(room);
  });

  socket.on('round:answer', (data, ack) => {
    const r = room && room.round;
    if (!r || r.phase !== 'answering') return fail(ack, '지금은 답변을 받지 않아요.');
    if (r.mode === 'drawer' && r.drawerId !== me.id) return fail(ack, '이번 카드는 뽑은 사람만 답해요.');
    const text = clip(data && data.text, 500);
    if (!text) return fail(ack, '답변을 적어 주세요.');
    r.answers[me.id] = text;
    if (r.mode === 'drawer') reveal(room, 'drawer');
    else checkAllAnswered(room);
    okAck(ack); broadcast(room);
  });

  socket.on('round:reveal', (data, ack) => {
    const r = room && room.round;
    if (!r || r.phase !== 'answering') return fail(ack, '공개할 답변이 없어요.');
    if (!isHost() && r.drawerId !== me.id) return fail(ack, '방장이나 카드를 뽑은 사람만 공개할 수 있어요.');
    reveal(room, 'manual');
    okAck(ack); broadcast(room);
  });

  socket.on('round:follow', (data, ack) => {
    const r = room && room.round;
    if (!r) return fail(ack, '먼저 카드를 뽑아 주세요.');
    if (r.follows.length >= 6) return fail(ack, '꼬리질문은 카드당 6개까지예요.');
    const opts = (FOLLOW[r.card.c] || []).concat(FOLLOW.common).filter(f => !r.follows.some(x => x[0] === f[0]));
    if (!opts.length) return fail(ack, '준비된 꼬리질문을 모두 꺼냈어요.');
    r.follows.push(opts[Math.floor(Math.random() * opts.length)]);
    okAck(ack); broadcast(room);
  });

  socket.on('turn:skip', (data, ack) => {
    if (!isHost()) return fail(ack, '방장만 차례를 넘길 수 있어요.');
    if (room.round && room.round.phase === 'answering') reveal(room, 'manual');
    else advanceTurn(room);
    okAck(ack); broadcast(room);
  });

  socket.on('deck:add', (data, ack) => {
    if (!room) return fail(ack, '방에 먼저 들어와 주세요.');
    const ko = clip(data && data.ko, 140);
    if (!ko) return fail(ack, '질문을 적어 주세요.');
    if (room.queue.length >= 20) return fail(ack, '추가한 질문이 너무 많이 쌓였어요.');
    room.queue.push({ id: 'm-' + Date.now().toString(36), c: 'mine', d: 0, ko, en: clip(data && data.en, 160), by: me.name });
    sysChat(room, `${me.name}님이 질문을 하나 넣었어요. 다음 카드로 나와요.`);
    okAck(ack); broadcast(room);
  });

  socket.on('chat:send', (data, ack) => {
    if (!room) return fail(ack, '방에 먼저 들어와 주세요.');
    const text = clip(data && data.text, 300);
    if (!text) return fail(ack, '');
    pushChat(room, { pid: me.id, name: me.name, text });
    okAck(ack);
  });

  socket.on('room:leave', (data, ack) => {
    if (!room) return okAck(ack);
    const r = room;
    socket.leave(r.code);
    removePlayer(r, me.id);
    room = null; me = null;
    if (!r.players.length) rooms.delete(r.code); else { checkAllAnswered(r); broadcast(r); scheduleCleanup(r); }
    okAck(ack);
  });

  socket.on('disconnect', () => {
    if (!room || !me || me.socketId !== socket.id) return;
    const r = room, p = me;
    p.connected = false;
    sysChat(r, `${p.name}님의 연결이 끊겼어요.`);
    if (r.hostId === p.id) {
      clearTimeout(r.hostTimer);
      r.hostTimer = setTimeout(() => { if (!p.connected && rooms.has(r.code)) { handOverHost(r); broadcast(r); } }, HOST_HANDOVER_MS);
    }
    checkAllAnswered(r);
    broadcast(r);
    scheduleCleanup(r);
  });
});

server.listen(PORT, () => console.log(`수다 한 장 서버가 http://localhost:${PORT} 에서 돌아가요`));
