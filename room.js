/* 수다 한 장 — 방 모드 화면 */
(() => {
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/* ---------- 테이블 모드와 같은 그림·색 ---------- */
const ART = {
  backs: { blue: 'assets/back-blue.webp', yellow: 'assets/back-yellow.webp', green: 'assets/back-green.webp', purple: 'assets/back-purple.webp' },
  mascots: {
    intro: 'assets/m-king.webp', empty: 'assets/m-sleep.webp',
    light: 'assets/m-drink.webp', daily: 'assets/m-hobby.webp', past: 'assets/m-box.webp',
    friend: 'assets/m-strawberry.webp', love: 'assets/m-love.webp', self: 'assets/m-star.webp',
    future: 'assets/m-plane.webp', if: 'assets/m-magic.webp', either: 'assets/m-play.webp',
    custom: 'assets/m-going.webp', mine: 'assets/m-going.webp'
  },
  backOf: { light: 'yellow', daily: 'green', past: 'purple', friend: 'yellow', love: 'purple', self: 'blue', future: 'blue', if: 'purple', either: 'green', custom: 'blue', mine: 'blue' }
};
const TINT = { yellow: '#fae29a', green: '#cfe7c9', purple: '#ddd0f8', blue: '#cbd7fb' };
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
CAT.mine = { id: 'mine', ko: '추가한 질문', en: 'Added question', color: '#ffffff' };
const DEPTH_NAME = { 1: '얕게', 2: '중간', 3: '깊게' };
const MODE_NAME = { all: '모두 답하고 한 번에 공개', drawer: '뽑은 사람만 답하기' };
const TIMES = [[0, '끔'], [30, '30초'], [60, '1분'], [120, '2분'], [180, '3분']];

const paper = cat => `<svg class="paper" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" rx="16" fill="#4a416f" opacity=".85" transform="translate(5 6)"/><rect x="0" y="0" width="100%" height="100%" rx="16" fill="${TINT[ART.backOf[cat]] || TINT.purple}" filter="url(#rough)"/><rect x="0" y="0" width="100%" height="100%" rx="16" fill="#ffffff" filter="url(#crayon)" opacity=".28"/></svg>`;
const mascot = (key, cls) => `<img class="${cls}" src="${ART.mascots[key] || ART.mascots.intro}" alt="" draggable="false">`;
const backImg = cat => `<img src="${ART.backs[ART.backOf[cat] || 'blue']}" alt="" draggable="false">`;
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.7l-5.6 3.1 1.3-6.2L3 9.3l6.3-.7z" fill="none" stroke="#4a416f" stroke-width="2" stroke-linejoin="round"/></svg>';
const CROWN = '<svg class="crown" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 11 L2 3 L6 7 L9 1 L12 7 L16 3 L17 11 Z" fill="#f5c543" stroke="#4a416f" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const CHECK = '<span class="done" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.5l2.3 2.3L9.5 3.5"/></svg></span>';
const depthIcons = d => {
  if (!d) return '';
  const w = '<svg viewBox="0 0 16 10"><path d="M1 6 q3.5 -5 7 0 t7 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
  return `<span class="depth" title="깊이: ${DEPTH_NAME[d]}">${w.repeat(d)}<span class="sr">깊이 ${DEPTH_NAME[d]}</span></span>`;
};

/* ---------- 테이블 모드와 함께 쓰는 저장소 (언어, 즐겨찾기, 이름) ---------- */
const KEY = 'suda-hanjang-v1';
function loadStore() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
function saveStore(fn) { const s = loadStore(); fn(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
const lang = () => (loadStore().settings || {}).lang || 'ko';
const favs = () => loadStore().favs || {};
let clientId;
try { clientId = localStorage.getItem('suda-client-id'); } catch (e) {}
if (!clientId) { clientId = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); try { localStorage.setItem('suda-client-id', clientId); } catch (e) {} }
const savedName = () => { try { return localStorage.getItem('suda-name') || ''; } catch (e) { return ''; } };
const saveName = n => { try { localStorage.setItem('suda-name', n); } catch (e) {} };
const sessionRoom = { get() { try { return sessionStorage.getItem('suda-room'); } catch (e) { return null; } }, set(c) { try { c ? sessionStorage.setItem('suda-room', c) : sessionStorage.removeItem('suda-room'); } catch (e) {} } };

/* ---------- 상태 ---------- */
let S = null;            // 서버가 보낸 방 상태
let me = clientId;
let offset = 0;          // 서버 시계 - 내 시계
let chat = [];
let draft = '';
let lastRoundN = null, lastAnswerSig = '', feed = 'chat', unread = 0;
let joining = false;

const socket = io({ transports: ['websocket', 'polling'] });

/* ---------- 입장 ---------- */
const params = new URLSearchParams(location.search);
$('nameIn').value = savedName();
$('codeIn').value = (params.get('code') || '').toUpperCase().slice(0, 4);

function entryError(msg) { $('entryErr').textContent = msg || ''; }
function getName() {
  const n = $('nameIn').value.trim();
  if (!n) { entryError('이름을 먼저 적어 주세요.'); $('nameIn').focus(); return null; }
  saveName(n); return n;
}
function enterRoom(res) {
  sessionRoom.set(res.code);
  history.replaceState(null, '', location.pathname + '?code=' + res.code);
  $('entryView').hidden = true; $('roomView').hidden = false; $('chatBar').hidden = false;
  document.body.classList.add('in-room');
  entryError('');
}
function join(code, name, quiet) {
  if (joining) return;
  joining = true;
  socket.emit('room:join', { code, name, clientId }, res => {
    joining = false;
    if (res && res.ok) enterRoom(res);
    else { sessionRoom.set(null); if (!quiet) entryError(res ? res.error : '연결이 불안정해요. 잠시 뒤 다시 해 주세요.'); showEntry(); }
  });
}
function showEntry() { $('entryView').hidden = false; $('roomView').hidden = true; $('chatBar').hidden = true; document.body.classList.remove('in-room'); }

$('btnCreate').addEventListener('click', () => {
  const name = getName(); if (!name) return;
  socket.emit('room:create', { name, clientId }, res => {
    if (res && res.ok) { enterRoom(res); toast('방을 만들었어요. 위의 코드를 눌러 친구들을 초대해요.'); }
    else entryError(res ? res.error : '방을 만들지 못했어요.');
  });
});
$('joinForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = getName(); if (!name) return;
  const code = $('codeIn').value.trim().toUpperCase();
  if (code.length !== 4) { entryError('방 코드 4자리를 적어 주세요.'); $('codeIn').focus(); return; }
  join(code, name);
});
$('codeIn').addEventListener('input', e => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });

socket.on('connect', () => {
  // 새로고침하거나 연결이 잠깐 끊겼다 돌아오면 같은 자리로 다시 들어가요
  const code = sessionRoom.get();
  const name = savedName();
  if (code && name) join(code, name, true);
});
socket.on('disconnect', () => { if (S) setStatusNote('연결이 끊겼어요. 다시 연결하는 중이에요…'); });

/* ---------- 서버 이벤트 ---------- */
socket.on('room:state', st => {
  offset = st.serverNow - Date.now();
  S = st;
  render();
});
socket.on('chat:init', list => { chat = list.slice(); renderChat(true); });
socket.on('chat:msg', m => {
  chat.push(m); if (chat.length > 150) chat.shift();
  appendChat(m);
  if (feed !== 'chat' && !m.sys) { unread++; renderUnread(); }
});

/* ---------- 렌더 ---------- */
const player = id => S.players.find(p => p.id === id);
const nameOf = id => (player(id) || {}).name || '누군가';
const isHost = () => S && S.hostId === me;
const deckName = () => S.settings.deck === 'all' ? '전체 카드' : (PRESETS.find(p => p.id === S.settings.deck) || {}).name || '전체 카드';

function render() {
  if (!S) return;
  $('codeLabel').textContent = S.code;
  document.querySelectorAll('#langSeg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang())));
  const st = S.settings;
  $('metaLine').textContent = [deckName() + (st.tab !== 'all' ? ' · ' + CAT[st.tab].ko : ''), MODE_NAME[st.mode], '타이머 ' + (st.timer ? (TIMES.find(t => t[0] === st.timer) || [0, st.timer + '초'])[1] : '끔'), '남은 카드 ' + S.pileCount].join('  ·  ');
  renderSeats(); renderStatus(); renderStage(); renderAnswer(); renderActions(); renderHistory();
  if (sheetKind) drawSheet();
}

function renderSeats() {
  const r = S.round;
  const answering = r && r.phase === 'answering';
  $('seats').innerHTML = S.players.map(p => {
    const turnNow = answering ? r.drawerId === p.id : S.turnId === p.id;
    const done = answering && r.answeredIds.includes(p.id);
    const tag = turnNow ? `<span class="tag">${answering ? '뽑음' : '차례'}</span>` : '';
    return `<div class="rseat${turnNow ? ' turn' : ''}${p.connected ? '' : ' off'}${p.id === me ? ' me' : ''}" title="${esc(p.name)}${p.connected ? '' : ' (연결 끊김)'}">
      ${p.id === S.hostId ? CROWN : ''}<span class="face">${esc([...p.name][0] || '?')}${done ? CHECK : ''}</span>
      <span class="nm">${esc(p.name)}${p.id === me ? ' (나)' : ''}</span>${tag}</div>`;
  }).join('');
}

let statusNote = '';
function setStatusNote(t) { statusNote = t; renderStatus(); }
function renderStatus() {
  const el = $('status');
  if (!S) return;
  if (!socket.connected) { el.textContent = statusNote || '연결하는 중이에요…'; return; }
  statusNote = '';
  const r = S.round;
  const conn = S.players.filter(p => p.connected).length;
  let html;
  if (!r || r.phase === 'revealed') {
    const turnName = nameOf(S.turnId);
    const lead = r ? '답변이 공개됐어요. ' : '';
    html = S.turnId === me ? `${lead}<b>내</b> 차례예요. 카드를 뽑아 주세요!` : `${lead}${r ? '다음은 ' : ''}<b>${esc(turnName)}</b>님이 카드를 뽑을 차례예요.`;
  } else if (r.mode === 'all') {
    html = `모두 답을 적어 주세요. 다 모이면 한 번에 공개돼요. <b>${r.answeredIds.length}/${conn}</b>`;
  } else {
    html = r.drawerId === me ? '내가 뽑은 카드예요. 답을 적어 공개하거나 말로 이야기해 주세요.' : `<b>${esc(nameOf(r.drawerId))}</b>님이 답하는 중이에요. 채팅으로 리액션해 주세요!`;
  }
  if (r && r.phase === 'answering' && r.timerEnd) html += `<span class="clock-inline" id="clockInline"></span>`;
  el.innerHTML = html;
  tickTimer();
}

function canDraw() { const r = S.round; return (!r || r.phase === 'revealed') && (S.turnId === me || isHost()); }

function renderStage() {
  const stage = $('stage');
  const r = S.round;
  const L = lang();
  const showWaiting = !r;
  if (showWaiting) {
    lastRoundN = null;
    stage.innerHTML = `<div class="card3d"><article class="card wait face-front">${paper('love')}
      <div class="pile-big">${['blue', 'yellow', 'purple'].map(k => `<img src="${ART.backs[k]}" alt="">`).join('')}</div>
      <h2>${S.turnId === me ? '첫 카드를 뽑아 주세요' : esc(nameOf(S.turnId)) + '님이 첫 카드를 뽑을 거예요'}</h2>
      <p>친구들이 다 모이면 시작해요. 위의 코드를 눌러 초대할 수 있어요.</p>
      ${canDraw() ? `<button class="btn primary" type="button" data-act="draw">${S.turnId === me ? '카드 뽑기' : esc(nameOf(S.turnId)) + '님 대신 뽑기'}</button>` : ''}
    </article></div>`;
    return;
  }
  const deal = r.n !== lastRoundN;
  lastRoundN = r.n;
  const card = r.card, cat = CAT[card.c] || CAT.mine;
  const fav = !!favs()[card.id];
  const main = L === 'en' && card.en ? card.en : card.ko;
  const sub = L === 'both' && card.en ? card.en : '';
  const follows = r.follows.length ? `<ul class="follows">${r.follows.map(f => `<li>${L === 'en' ? esc(f[1]) : esc(f[0])}${L === 'both' ? `<small>${esc(f[1])}</small>` : ''}</li>`).join('')}</ul>` : '';
  const no = card.n ? `${esc(cat.ko)} ${String(card.n).padStart(2, '0')}` : (card.by ? `${esc(card.by)}님이 넣은 질문` : esc(cat.ko));
  stage.innerHTML = `<div class="card3d${deal ? ' deal' : ''}">
    <article class="card face-front">${paper(card.c)}
      <div class="card-head">
        <span class="cat-tag"><i style="background:${cat.color}"></i>${L === 'en' ? esc(cat.en) : esc(cat.ko)}</span>
        ${depthIcons(card.d)}
        <button class="star" type="button" data-act="fav" aria-pressed="${fav}" aria-label="${fav ? '즐겨찾기에서 빼기' : '즐겨찾기 덱에 담기'}">${STAR}</button>
      </div>
      <div class="q">
        <p class="q-main${L === 'en' && card.en ? ' en' : ''}">${esc(main)}</p>
        ${sub ? `<p class="q-sub">${esc(sub)}</p>` : ''}
      </div>
      ${follows}
      <div class="card-foot"><span>${no} · ${esc(nameOf(r.drawerId))}님이 뽑음</span><span class="tbar" id="cardTbar" hidden><i></i></span></div>
      ${mascot(card.c, 'buddy')}
    </article>
    <div class="face-back">${backImg(card.c)}</div>
  </div>`;
  tickTimer();
}

function renderAnswer() {
  const box = $('answerBox');
  const r = S.round;
  if (!r) { box.innerHTML = ''; lastAnswerSig = ''; return; }
  const conn = S.players.filter(p => p.connected).length;
  const mine = r.answeredIds.includes(me);
  const canWrite = r.phase === 'answering' && !mine && (r.mode === 'all' || r.drawerId === me);
  const sig = [r.n, r.phase, mine, canWrite, r.answeredIds.length, conn, r.phase === 'revealed' ? JSON.stringify(r.answers) : ''].join('|');
  if (sig === lastAnswerSig) return;
  if (lastAnswerSig.split('|')[0] !== String(r.n)) draft = '';
  lastAnswerSig = sig;

  if (r.phase === 'answering') {
    if (canWrite) {
      box.innerHTML = `<form id="answerForm" class="answer">
        <label class="sr" for="answerIn">내 답변</label>
        <textarea class="field" id="answerIn" maxlength="500" placeholder="${r.mode === 'all' ? '모두 다 적으면 한 번에 공개돼요' : '적으면 바로 모두에게 보여요'}"></textarea>
        <div class="row"><span class="note">${r.mode === 'all' ? `${r.answeredIds.length}/${conn}명 제출` : '말로만 이야기하고 싶으면 비워 두고 공개해도 돼요'}</span><button class="btn primary" type="submit">${r.mode === 'all' ? '제출하기' : '답변 공개'}</button></div>
      </form>`;
      const ta = $('answerIn'); ta.value = draft;
      ta.addEventListener('input', () => { draft = ta.value; });
    } else if (mine) {
      box.innerHTML = `<p class="mute">내 답변을 냈어요. 다른 사람을 기다리는 중이에요 (${r.answeredIds.length}/${conn}).</p>`;
    } else {
      box.innerHTML = `<p class="mute">${esc(nameOf(r.drawerId))}님의 답을 기다리고 있어요.</p>`;
    }
    return;
  }
  // 공개됨
  const entries = Object.entries(r.answers || {});
  entries.sort((a, b) => (a[0] === r.drawerId ? -1 : b[0] === r.drawerId ? 1 : 0));
  box.innerHTML = entries.length
    ? `<div class="answers">${entries.map(([pid, text]) => `<div class="bubble${pid === r.drawerId ? ' drawer' : ''}"><b>${esc(nameOf(pid))}${pid === r.drawerId ? ' · 뽑은 사람' : ''}</b><p>${esc(text)}</p></div>`).join('')}</div>`
    : `<p class="mute">적은 답변 없이 넘어갔어요. 말이나 채팅으로 나눠 보세요!</p>`;
}

function renderActions() {
  const r = S.round;
  const b = [];
  if (r && r.phase === 'revealed' && canDraw()) b.push(`<button class="btn primary wide" type="button" data-act="draw">${S.turnId === me ? '다음 카드 뽑기' : esc(nameOf(S.turnId)) + '님 대신 뽑기'}</button>`);
  if (r) b.push(`<button class="btn" type="button" data-act="follow">더 물어보기</button>`);
  b.push(`<button class="btn${r ? '' : ' wide'}" type="button" data-act="add">질문 넣기</button>`);
  if (r && r.phase === 'answering' && (isHost() || r.drawerId === me)) b.push(`<button class="btn ghost wide" type="button" data-act="reveal">지금 공개하고 넘기기</button>`);
  if (isHost() && S.turnId !== me && (!r || r.phase === 'revealed') && S.players.length > 1) b.push(`<button class="btn ghost wide" type="button" data-act="skip">${esc(nameOf(S.turnId))}님 차례 건너뛰기</button>`);
  $('actions').innerHTML = b.join('');
}

function msgHTML(m) {
  if (m.sys) return `<div class="msg sys"><span class="txt">${esc(m.text)}</span></div>`;
  const mine = m.pid === me;
  return `<div class="msg${mine ? ' mine' : ''}">${mine ? '' : `<span class="who">${esc(m.name)}</span>`}<span class="txt">${esc(m.text)}</span></div>`;
}
const nearBottom = () => window.innerHeight + window.scrollY > document.body.scrollHeight - 160;
function renderChat() {
  $('chatList').innerHTML = chat.length ? chat.map(msgHTML).join('') : '<p class="mute">아직 대화가 없어요. 먼저 인사해 볼까요?</p>';
}
function appendChat(m) {
  const list = $('chatList');
  const stick = nearBottom();
  if (list.querySelector('.mute')) list.innerHTML = '';
  list.insertAdjacentHTML('beforeend', msgHTML(m));
  if (stick && feed === 'chat') window.scrollTo({ top: document.body.scrollHeight });
}
function renderUnread() { const u = $('unread'); u.hidden = !unread; u.textContent = unread; }

function renderHistory() {
  const h = (S.history || []).slice().reverse();
  const L = lang();
  $('histList').innerHTML = h.length ? h.map(item => {
    const q = L === 'en' && item.card.en ? item.card.en : item.card.ko;
    const ans = Object.entries(item.answers || {});
    return `<article class="hist-item"><span class="hm">${item.n}번째 카드 · ${esc(item.drawerName || (item.names || {})[item.drawerId] || '')}님이 뽑음</span><p class="hq">${esc(q)}</p>
      ${ans.length ? `<ul>${ans.map(([pid, t]) => `<li><b>${esc((item.names || {})[pid] || nameOf(pid))}</b>${esc(t)}</li>`).join('')}</ul>` : '<span class="hm">말로 나눴어요</span>'}</article>`;
  }).join('') : '<p class="mute">카드를 넘기면 여기에 지난 질문과 답이 쌓여요.</p>';
}

/* ---------- 타이머 ---------- */
function tickTimer() {
  if (!S || !S.round) return;
  const r = S.round;
  const bar = $('cardTbar'), clock = $('clockInline');
  if (!r.timerEnd || r.phase !== 'answering') { if (bar) bar.hidden = true; return; }
  const total = S.settings.timer || 60;
  const left = Math.max(0, (r.timerEnd - (Date.now() + offset)) / 1000);
  if (bar) { bar.hidden = false; bar.classList.toggle('done', left <= 0); bar.firstElementChild.style.width = Math.min(100, left / total * 100) + '%'; }
  if (clock) clock.textContent = left > 0 ? `${Math.floor(Math.ceil(left) / 60)}:${String(Math.ceil(left) % 60).padStart(2, '0')}` : '시간 끝!';
}
setInterval(tickTimer, 250);

/* ---------- 시트 ---------- */
let sheetKind = null, lastFocus = null;
function openSheet(kind) { lastFocus = document.activeElement; sheetKind = kind; $('scrim').classList.add('open'); drawSheet(); const f = $('sheet').querySelector('textarea, input, button'); if (f) f.focus(); }
function closeSheet() { $('scrim').classList.remove('open'); sheetKind = null; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
const head = t => `<div class="sheet-h"><h2 id="sheetTitle">${t}</h2><button class="icon-btn" type="button" data-close aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`;
function drawSheet() {
  const sh = $('sheet');
  if (!S) return;
  if (sheetKind === 'menu') {
    const st = S.settings, host = isHost();
    const dis = host ? '' : ' disabled';
    sh.innerHTML = head('방 설정') + `
      ${host ? '' : '<p class="hint" style="margin:0">게임 설정은 방장만 바꿀 수 있어요.</p>'}
      <div class="sec"><h3>덱</h3><div class="list">
        <button class="opt" type="button" data-deck="all" aria-pressed="${st.deck === 'all'}"${dis}><span class="t"><b>전체 카드</b><span>모든 주제를 한 더미에</span></span></button>
        ${PRESETS.map(p => `<button class="opt" type="button" data-deck="${p.id}" aria-pressed="${st.deck === p.id}"${dis}><span class="t"><b>${p.name}</b><span>${p.desc}</span></span></button>`).join('')}
      </div></div>
      <div class="sec"><h3>주제</h3>
        <label class="sr" for="tabSel">주제</label>
        <select class="field" id="tabSel"${dis}><option value="all">모든 주제</option>${CATS.map(c => `<option value="${c.id}"${st.tab === c.id ? ' selected' : ''}>${c.ko}</option>`).join('')}</select>
      </div>
      <div class="sec"><h3>답변 방식</h3>
        <div class="seg wide" role="group" aria-label="답변 방식">
          <button type="button" data-mode="all" aria-pressed="${st.mode === 'all'}"${dis}>모두 답하기</button>
          <button type="button" data-mode="drawer" aria-pressed="${st.mode === 'drawer'}"${dis}>뽑은 사람만</button>
        </div>
        <p class="hint">${st.mode === 'all' ? '모두 답을 적고, 다 모이면 한 번에 공개돼요.' : '카드를 뽑은 사람의 답만 공개돼요. 나머지는 채팅으로 리액션해요.'}</p>
      </div>
      <div class="sec"><h3>답변 타이머</h3>
        <div class="seg wide" role="group" aria-label="타이머">${TIMES.map(([v, l]) => `<button type="button" data-timer="${v}" aria-pressed="${st.timer === v}"${dis}>${l}</button>`).join('')}</div>
      </div>
      <div class="sec"><h3>참가자 ${S.players.length}/8</h3><div class="list">
        ${S.players.map(p => `<div class="item"><p>${esc(p.name)}${p.id === S.hostId ? ' · 방장' : ''}${p.id === me ? ' (나)' : ''}<small>${p.connected ? '접속 중' : '연결 끊김'}</small></p></div>`).join('')}
      </div></div>
      <button class="btn ghost" type="button" data-act="leave">방 나가기</button>`;
  } else if (sheetKind === 'add') {
    sh.innerHTML = head('질문 넣기') + `
      <form class="sec" id="addForm">
        <p class="hint">넣은 질문은 바로 다음 카드로 나오고, 이 방에서만 쓰여요.</p>
        <label for="addKo" class="sr">질문</label><textarea class="field" id="addKo" maxlength="140" placeholder="예: 요즘 제일 자주 가는 산책길은 어디예요?" required></textarea>
        <label for="addEn" class="sr">영어 질문 (선택)</label><input class="field" id="addEn" maxlength="160" placeholder="영어 버전 (선택)">
        <button class="btn primary" type="submit">더미에 넣기</button>
      </form>`;
  }
}

/* ---------- 동작 ---------- */
function emit(ev, data) {
  return new Promise(resolve => socket.emit(ev, data || {}, res => { if (res && !res.ok && res.error) toast(res.error); resolve(res || {}); }));
}
async function invite() {
  const url = location.origin + location.pathname + '?code=' + S.code;
  const text = `수다 한 장 방에 들어와요! 방 코드 ${S.code}`;
  try { if (navigator.share) { await navigator.share({ title: '수다 한 장', text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('초대 링크를 복사했어요. 친구에게 붙여 넣어 보내 주세요.'); }
  catch (e) { toast('방 코드 ' + S.code + ' 를 친구에게 알려 주세요.'); }
}
function toggleFav() {
  const c = S && S.round && S.round.card; if (!c) return;
  let added;
  saveStore(s => { s.favs = s.favs || {}; if (s.favs[c.id]) { delete s.favs[c.id]; added = false; } else { s.favs[c.id] = { c: c.c, d: c.d, ko: c.ko, en: c.en }; added = true; } });
  toast(added ? '즐겨찾기 덱에 담았어요. 테이블 모드에서도 쓸 수 있어요.' : '즐겨찾기에서 뺐어요.');
  const btn = document.querySelector('.star');
  if (btn) btn.setAttribute('aria-pressed', String(added));
}

document.addEventListener('click', async e => {
  const t = e.target.closest('button');
  if (!t) { if (e.target === $('scrim')) closeSheet(); return; }
  const d = t.dataset;
  if (t.id === 'btnInvite') return invite();
  if (t.id === 'btnMenu') return openSheet('menu');
  if (d.close !== undefined) return closeSheet();
  if (d.lang) { saveStore(s => { s.settings = Object.assign({}, s.settings, { lang: d.lang }); }); lastRoundN = S && S.round ? S.round.n : null; render(); return; }
  if (d.feed) {
    feed = d.feed;
    document.querySelectorAll('[data-feed]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.feed === feed)));
    $('chatList').hidden = feed !== 'chat'; $('histList').hidden = feed !== 'hist';
    if (feed === 'chat') { unread = 0; renderUnread(); }
    return;
  }
  if (d.act === 'draw') { t.disabled = true; await emit('round:draw'); return; }
  if (d.act === 'fav') return toggleFav();
  if (d.act === 'follow') return emit('round:follow');
  if (d.act === 'add') return openSheet('add');
  if (d.act === 'reveal') return emit('round:reveal');
  if (d.act === 'skip') return emit('turn:skip');
  if (d.act === 'leave') {
    if (t.dataset.armed !== '1') { t.dataset.armed = '1'; t.textContent = '한 번 더 누르면 나가요'; return; }
    await emit('room:leave'); sessionRoom.set(null); S = null; closeSheet();
    history.replaceState(null, '', location.pathname); showEntry(); return;
  }
  if (!isHost()) return;
  if (d.deck) return emit('room:settings', { deck: d.deck, tab: 'all' });
  if (d.mode) return emit('room:settings', { mode: d.mode });
  if (d.timer !== undefined) return emit('room:settings', { timer: +d.timer });
});
document.addEventListener('change', e => { if (e.target.id === 'tabSel' && isHost()) emit('room:settings', { tab: e.target.value }); });
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id === 'answerForm') {
    e.preventDefault();
    const text = $('answerIn').value.trim();
    const r = S.round;
    if (!text) { if (r.mode === 'drawer') emit('round:reveal'); else toast('답을 적어 주세요.'); return; }
    const res = await emit('round:answer', { text });
    if (res.ok) draft = '';
  } else if (f.id === 'addForm') {
    e.preventDefault();
    const ko = $('addKo').value.trim(); if (!ko) return;
    const res = await emit('deck:add', { ko, en: $('addEn').value.trim() });
    if (res.ok) { closeSheet(); toast('다음 카드로 준비했어요.'); }
  } else if (f.id === 'chatForm') {
    e.preventDefault();
    const inp = $('chatIn'); const text = inp.value.trim(); if (!text) return;
    inp.value = '';
    const res = await emit('chat:send', { text });
    if (!res.ok) inp.value = text;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheetKind) closeSheet(); });

let toastT;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
})();
