// 수다 한 장 — 카드 데이터
// 형식: 깊이(1 얕게, 2 중간, 3 깊게)|한국어|English|f(가족 모임에서도 OK인 설렘 카드)
const CARD_TEXT = {
light: `1|요즘 제일 자주 듣는 노래는 뭐예요?|What song have you been playing on repeat lately?
1|최근에 먹은 것 중 제일 맛있었던 건 뭐예요?|What's the best thing you've eaten recently?
1|휴대폰에서 제일 많이 쓰는 앱 세 개는요?|What are the top three apps on your phone?
1|편의점에 가면 꼭 사는 게 있나요?|Is there something you always buy at a convenience store?
1|요즘 빠져 있는 드라마, 유튜브, 웹툰이 있나요?|Any show, YouTube channel, or webtoon you're hooked on right now?
1|커피파예요, 차파예요, 아니면 둘 다 아니에요?|Coffee, tea, or neither?
1|가장 좋아하는 계절과 그 이유는요?|What's your favorite season, and why?
1|노래방 가면 꼭 부르는 18번이 있나요?|Do you have a go-to karaoke song?
1|최근에 산 물건 중 제일 만족스러운 건요?|What's the most satisfying thing you've bought recently?
1|아침형 인간이에요, 저녁형 인간이에요?|Are you a morning person or a night owl?
1|나만의 라면 꿀조합 레시피가 있나요?|Do you have a secret ramen recipe or food combo?
1|요즘 사진첩에 제일 많은 사진은 뭐예요?|What fills up your photo gallery these days?
1|가장 좋아하는 간식은요?|What's your all-time favorite snack?
1|비 오는 날 하고 싶은 것은요?|What do you like to do on a rainy day?
1|최근에 웃겼던 일 하나만 말해 주세요.|Tell us one thing that made you laugh recently.
1|좋아하는 냄새가 있나요?|Is there a smell you really love?
1|배달 앱을 열면 제일 먼저 보는 메뉴는요?|What's the first food you check on a delivery app?
1|요즘 꽂힌 단어나 말버릇이 있나요?|Any word or phrase you've been saying a lot lately?
1|인생 영화 한 편만 꼽는다면요?|If you had to pick just one favorite movie, what would it be?
1|즐겨 입는 옷 스타일은 어떤 편이에요?|What kind of clothes do you usually like to wear?
1|좋아하는 색깔이 있나요? 어디에 자주 써요?|Do you have a favorite color? Where do you use it most?
1|탕수육은 부먹이에요, 찍먹이에요?|Sweet and sour pork: sauce poured on, or dipped?
1|요즘 저장해 둔 맛집이나 가고 싶은 곳이 있나요?|Any restaurant or place you've saved to visit?
1|가장 좋아하는 이모티콘이나 리액션은 뭐예요?|What's your favorite emoji or reaction?
1|요즘 기분 좋아지는 작은 것 하나는요?|What's one small thing that's been making you happy lately?
1|혼밥할 때 자주 먹는 메뉴가 있나요?|What do you usually eat when dining alone?
1|휴대폰 배경 화면은 뭐예요? 사연이 있나요?|What's your phone wallpaper? Is there a story behind it?
1|좋아하는 동물은요?|What's your favorite animal?
1|최근에 본 것 중 추천하고 싶은 게 있나요?|Is there anything you watched recently that you'd recommend?
1|여행지에서 꼭 사 오는 기념품이 있나요?|Is there a souvenir you always pick up when traveling?
2|나만 아는 숨은 맛집이나 장소가 있나요?|Do you have a hidden gem spot that few people know about?
2|요즘 나를 가장 설레게 하는 일은 뭐예요?|What's been exciting you the most lately?
2|최근에 새로 알게 된 재미있는 사실이 있나요?|Did you learn any fun fact recently?
2|남들은 잘 모르는 내 취향 하나를 알려 주세요.|Share one taste of yours that most people don't know about.
2|요즘 가장 기다리고 있는 것은 뭐예요?|What are you looking forward to the most these days?
1|단골 카페에서 늘 시키는 메뉴는요?|What do you always order at your usual café?
1|겨울에 꼭 먹어야 하는 음식은요?|What's a food you must eat every winter?
1|좋아하는 소리가 있나요? 빗소리나 장작 소리처럼요.|Is there a sound you love, like rain or a crackling fire?
1|요즘 위시리스트 1순위는 뭐예요?|What's at the top of your wishlist right now?
1|즐겨 하는 모바일 게임이 있나요?|Do you play any mobile games?
1|오늘 아침에 일어나서 제일 먼저 한 일은요?|What was the first thing you did when you woke up today?
1|최근에 들은 칭찬 중 기분 좋았던 건요?|What's a compliment you got recently that made your day?
1|인생 최애 과자는요?|What's your all-time favorite chips or cookies?
2|요즘 나의 소확행은 뭐예요?|What's your little everyday happiness these days?
1|자주 쓰는 향수나 핸드크림이 있나요?|Is there a perfume or hand cream you use a lot?`,

daily: `1|주말을 가장 완벽하게 보내는 방법은요?|What's your idea of a perfect weekend?
1|요즘 하고 있는 운동이 있나요?|Are you doing any kind of exercise these days?
1|일이나 수업이 끝나고 집에 오면 제일 먼저 하는 일은요?|What's the first thing you do when you get home after work or class?
1|출퇴근길이나 등굣길에 주로 뭘 하면서 보내요?|How do you usually pass the time on your commute?
1|요즘 취미가 뭐예요?|What are your hobbies these days?
1|해 보고 싶었는데 아직 못 해 본 취미가 있나요?|Is there a hobby you've wanted to try but haven't yet?
1|하루 중 제일 좋아하는 시간대는요?|What's your favorite time of the day?
1|잠들기 전 루틴이 있나요?|Do you have a bedtime routine?
1|쉬는 날엔 집에 있는 편이에요, 밖에 나가는 편이에요?|On days off, are you a homebody or always out and about?
1|요리를 자주 하는 편이에요? 자신 있는 메뉴는요?|Do you cook often? What's your signature dish?
1|요즘 읽고 있는 책이나 글이 있나요?|Are you reading any books or articles lately?
1|스트레스 받을 때 푸는 나만의 방법은요?|How do you usually relieve stress?
1|산책을 좋아하나요? 좋아하는 코스가 있어요?|Do you like taking walks? Any favorite route?
1|혼자 있는 시간에 주로 뭘 해요?|What do you usually do when you have time to yourself?
1|일주일 중 제일 좋아하는 요일은요?|What's your favorite day of the week?
1|꾸준히 하고 있는 습관이 있나요?|Is there a habit you've kept up consistently?
1|집에서 제일 좋아하는 공간은 어디예요?|What's your favorite spot at home?
1|평일 아침 루틴을 소개해 주세요.|Walk us through your weekday morning routine.
1|운동은 혼자 하는 게 좋아요, 같이 하는 게 좋아요?|Do you prefer working out alone or with others?
1|최근에 새로 시작한 게 있나요?|Have you started anything new recently?
1|모으고 있는 물건이 있나요?|Do you collect anything?
1|반려동물이나 식물을 키우나요?|Do you have any pets or plants?
1|즐겨 보는 스포츠가 있나요?|Is there a sport you like to watch?
1|쉬는 날 꼭 챙기는 나만의 의식이 있나요?|Do you have a little ritual you always do on days off?
1|요즘 자주 가는 동네나 장소가 있나요?|Is there a neighborhood or place you've been going to a lot?
1|하루 중 휴대폰을 가장 많이 보는 때는요?|When during the day do you look at your phone the most?
1|장보기는 온라인으로 해요, 마트에서 해요?|Do you shop for groceries online or in stores?
2|요즘 하루 중 가장 소중한 시간은 언제예요?|What's the most precious part of your day lately?
2|취미 덕분에 생긴 재미있는 에피소드가 있나요?|Any funny story that came from one of your hobbies?
2|다른 사람에게 영업하고 싶은 취미가 있나요?|Is there a hobby you'd love to get others into?
1|다이어리나 플래너를 쓰는 편이에요?|Do you use a diary or planner?
1|운동하고 나서 꼭 먹는 게 있나요?|Is there something you always eat after a workout?
1|한 번 가 보고 단골이 된 곳이 있나요?|Is there a place you went once and became a regular?
1|요즘 듣는 팟캐스트나 라디오가 있나요?|Are you listening to any podcasts or radio shows?
1|청소는 몰아서 하는 편이에요, 그때그때 하는 편이에요?|Do you clean in big batches or a little at a time?
2|배우고 싶은 기술이나 악기가 있나요?|Is there a skill or instrument you want to learn?
1|계절마다 꼭 하는 일이 있나요?|Is there something you do every season without fail?
1|가장 오래 해 온 취미는 뭐예요?|What's the hobby you've kept the longest?
1|낮잠 자는 걸 좋아하나요?|Do you like taking naps?
1|사진 찍는 걸 좋아해요? 주로 뭘 찍어요?|Do you like taking photos? What do you usually shoot?
2|일상 속 나만의 작은 사치가 있다면요?|What's a small luxury you allow yourself in daily life?
1|요즘 날씨에 제일 하고 싶은 활동은요?|What activity do you most want to do in this weather?
1|가장 최근에 땀 흘린 활동은 뭐였어요?|What's the last activity that got you sweating?
2|몰입해서 시간 가는 줄 모르는 일은 뭐예요?|What makes you lose track of time completely?
1|하루를 마무리할 때 제일 좋아하는 순간은요?|What's your favorite moment when winding down the day?`,

past: `1|어릴 때 장래 희망은 뭐였어요?|What did you want to be when you were a kid?
1|어릴 때 제일 좋아했던 만화나 놀이는요?|What was your favorite cartoon or game as a child?
1|학창 시절 가장 좋아했던 과목은요?|What was your favorite subject in school?
1|처음으로 내 돈 주고 산 물건 기억나요?|Do you remember the first thing you bought with your own money?
1|기억에 남는 수학여행이나 소풍이 있나요?|Do you remember a school trip or picnic that stuck with you?
1|어릴 때 살던 동네에서 기억나는 장소는요?|What place do you remember from the neighborhood you grew up in?
1|처음 가 본 해외나 먼 여행지는 어디였어요?|Where was your first trip abroad or far from home?
1|첫 아르바이트나 첫 직장은 어땠어요?|What was your first part-time job or first job like?
1|어릴 때 믿었던 귀여운 착각이 있나요?|Is there a cute misconception you believed as a kid?
1|학창 시절 유행했던 것 중 기억나는 게 있나요?|What trends do you remember from your school days?
1|어릴 때 자주 먹던 추억의 음식은요?|What's a nostalgic food you ate a lot as a kid?
2|살면서 가장 크게 웃었던 날은 언제였어요?|When was the day you laughed the hardest in your life?
2|지금 생각해도 뿌듯한 일이 있나요?|Is there something you're still proud of?
2|인생에서 가장 용기 냈던 순간은요?|What's the bravest moment of your life?
1|기억에 남는 생일이 있나요?|Is there a birthday that's especially memorable?
1|어릴 때 가장 갖고 싶었던 장난감은요?|What toy did you want most as a kid?
1|가장 기억에 남는 선생님이 있나요?|Is there a teacher you remember the most?
1|처음 휴대폰이 생겼을 때 기억나요?|Do you remember getting your first phone?
2|계획 없이 떠났는데 좋았던 경험이 있나요?|Any unplanned trip or outing that turned out great?
1|어릴 때 집에서 자주 들었던 말은요?|What did you often hear at home as a kid?
2|우연이 겹쳐서 생긴 신기한 경험이 있나요?|Have you ever had a strange coincidence happen to you?
1|처음으로 혼자 해 본 일 중 기억나는 건요?|What's something you remember doing alone for the first time?
2|받아 본 선물 중 가장 감동적이었던 건요?|What's the most touching gift you've ever received?
1|학창 시절 별명이 있었나요?|Did you have a nickname in school?
1|가장 기억에 남는 공연이나 축제는요?|What concert or festival do you remember the most?
2|실패했지만 지금은 웃으며 말할 수 있는 일이 있나요?|Is there a failure you can laugh about now?
2|인생의 방향을 바꾼 작은 계기가 있었나요?|Was there a small moment that changed your direction in life?
1|어릴 때 무서워했던 것은요?|What were you scared of as a child?
1|방학 때 기억에 남는 추억이 있나요?|Do you have a favorite memory from a school vacation?
1|처음 혼자 여행 가 본 곳은 어디예요?|Where did you go on your first solo trip?
2|지금의 나를 만든 경험 하나를 꼽는다면요?|What one experience made you who you are?
1|길을 잃고 헤맸던 기억이 있나요?|Do you have a memory of getting lost?
1|어릴 때 가장 좋아했던 노래는요?|What song did you love as a kid?
2|가장 많이 성장했다고 느낀 시기는 언제예요?|When do you feel you grew the most?
1|처음 만들어 본 요리는 뭐였어요?|What was the first dish you ever cooked?
2|다시 돌아가 보고 싶은 하루가 있나요?|Is there a day you'd love to relive?
1|동아리나 모임 활동 중 기억에 남는 게 있나요?|Any memorable club or group activity?
1|상 받았던 기억 중 제일 뿌듯했던 건요?|What award or prize made you proudest?
2|낯선 사람에게 도움을 받았던 경험이 있나요?|Have you ever been helped by a stranger?
1|어릴 때 하던 엉뚱한 행동이 있나요?|Did you do anything quirky as a kid?
3|힘들었던 시기를 어떻게 지나왔는지 편한 만큼만 들려주세요.|How did you get through a tough time? Share only what you're comfortable with.
2|오래 기억에 남는 여행의 한 장면은요?|What's one scene from a trip that stays with you?
1|영화관에서 처음 본 영화 기억나요?|Do you remember the first movie you saw in a theater?
2|그때 그 선택 잘했다 싶은 결정이 있나요?|Is there a decision you're really glad you made?
1|어릴 때 가족과 자주 갔던 곳은요?|Where did you often go with your family as a kid?`,

friend: `1|가장 오래된 친구와는 어떻게 만났어요?|How did you meet your oldest friend?
1|친구들과 자주 가는 코스나 노는 방식이 있나요?|Do you have a usual hangout routine with your friends?
2|친구에게 들은 말 중 오래 기억에 남는 말은요?|What's something a friend said that stuck with you?
2|친구가 힘들 때 나는 어떻게 위로하는 편이에요?|How do you usually comfort a friend who's having a hard time?
1|친구들 사이에서 나는 어떤 역할이에요?|What role do you play in your friend group?
1|친구와 함께한 여행 중 기억에 남는 순간은요?|What's a memorable moment from a trip with friends?
2|좋은 친구의 조건은 뭐라고 생각해요?|What do you think makes a good friend?
1|친구랑 같이 해 보고 싶은 버킷리스트가 있나요?|Is there something on your bucket list you want to do with friends?
2|친구 덕분에 새로 알게 된 취미나 취향이 있나요?|Did a friend introduce you to a new hobby or taste?
1|친구에게 받은 선물 중 기억에 남는 건요?|What's a memorable gift from a friend?
2|최근에 고마웠던 친구가 있다면 어떤 일이었어요?|Is there a friend you felt grateful to recently? What happened?
1|친구들 단톡방에서 자주 나오는 이야기는요?|What topics come up most in your friends' group chat?
2|오랜만에 만나도 어색하지 않은 친구가 있나요? 왜 그런 것 같아요?|Do you have a friend you never feel awkward with, even after a long time? Why?
2|어른이 되고 사귄 친구와 학창 시절 친구는 어떻게 달라요?|How are friends you made as an adult different from school friends?
1|친구와 함께라서 가능했던 무모한 도전이 있나요?|Any crazy challenge you only did because a friend was with you?
2|친구에게 아직 못 한 고맙다는 말이 있나요?|Is there a thank-you you haven't said to a friend yet?
1|친구들이 나를 한 단어로 표현한다면 뭐라고 할까요?|If your friends described you in one word, what would it be?
2|우정이 깊어졌다고 느낀 순간은 언제예요?|When did you feel a friendship get deeper?
1|친구와 가장 오래 통화했던 기억이 있나요?|What's the longest phone call you've had with a friend?
1|친구와 맞춘 우정템이 있나요?|Do you have any matching items with a friend?
3|나에게 우정이란 어떤 의미예요?|What does friendship mean to you?
2|친구에게 배운 가장 큰 것은요?|What's the biggest thing you've learned from a friend?
1|친구들과 꼭 지키는 연례행사가 있나요?|Do you have an annual tradition with friends?
2|처음엔 어색했는데 친해진 친구 이야기를 들려주세요.|Tell us about a friend you got close to after an awkward start.
1|친구가 해 준 음식 중 기억에 남는 건요?|What's a memorable dish a friend made for you?
2|친구 관계에서 내가 가장 중요하게 생각하는 것은요?|What do you value most in a friendship?
1|친구들 사이에서 전설로 남은 에피소드가 있나요?|Is there a legendary story among your friends?
2|10년 뒤 친구들과 어떤 모습으로 만나고 싶어요?|How do you want to be meeting your friends 10 years from now?
1|친구 생일엔 주로 어떻게 축하해요?|How do you usually celebrate a friend's birthday?
2|나와 성격이 정반대인데 잘 맞는 친구가 있나요?|Do you have a friend who's your total opposite but you still click?
1|동네 친구, 학교 친구, 회사 친구 중 누구를 제일 자주 만나요?|Who do you meet most: neighborhood, school, or work friends?
2|친구에게 들은 조언 중 진짜 도움이 됐던 건요?|What advice from a friend actually helped you?
3|힘들 때 곁에 있어 준 사람이 있나요?|Is there someone who stayed by your side when things were hard?
1|친구들과 찍은 사진 중 제일 좋아하는 사진은요?|What's your favorite photo with friends?
2|친구가 되고 싶은 유명인이 있나요?|Is there a celebrity you'd like to be friends with?
2|온라인에서 시작된 인연이 있나요?|Have you ever made a friend online?
1|친구와 밤새 수다 떨었던 기억이 있나요?|Have you ever stayed up all night talking with a friend?
2|친구가 진짜 멋있다고 느꼈던 순간은요?|When did a friend make you think, “You're so cool”?
3|우정을 오래 지키는 나만의 비결이 있다면요?|What's your secret to keeping friendships for a long time?
1|이 자리에 있는 사람들의 첫인상은 어땠어요?|What was your first impression of the people here?`,

love: `1|첫사랑은 언제였어요? 말하고 싶은 만큼만요.|When was your first love? Share only as much as you like.|f
1|이상형을 세 가지 키워드로 말한다면요?|Describe your ideal type in three keywords.|f
1|기억에 남는 데이트가 있나요?|Is there a date you remember well?
1|최애 로맨스 영화나 드라마는요?|What's your favorite romance movie or drama?|f
1|나를 설레게 하는 포인트가 있다면요?|What gives you butterflies?
1|좋아하는 사람에게 어떻게 표현하는 편이에요?|How do you usually show someone you like them?
1|꿈의 데이트 코스를 짜 본다면요?|If you planned a dream date, what would it look like?
2|연인에게 가장 중요하다고 생각하는 것은요?|What do you think matters most in a partner?
1|첫눈에 반한다는 걸 믿어요?|Do you believe in love at first sight?|f
1|연애할 때 연락은 자주 하는 게 좋아요, 적당히가 좋아요?|In a relationship, do you prefer frequent texts or just enough?
1|받고 싶은 고백 방식이 있나요?|Is there a way you'd love someone to confess to you?
1|들으면 설레는 노래가 있나요?|Is there a song that gives you butterflies?|f
2|사랑에 대한 생각이 바뀐 계기가 있나요?|Has anything changed the way you think about love?
1|기념일을 잘 챙기는 편이에요?|Are you someone who celebrates anniversaries?
1|연인과 꼭 가 보고 싶은 여행지는요?|Where would you love to travel with a partner?
1|어떤 사람에게 호감을 느껴요?|What kind of person are you drawn to?
1|사랑을 말로 표현하는 편이에요, 행동으로 표현하는 편이에요?|Do you show love more through words or actions?
1|짝사랑해 본 적 있나요?|Have you ever had a crush you never confessed?
1|연애 상담을 해 주는 편이에요, 받는 편이에요?|Are you more often giving love advice or getting it?|f
1|첫 만남에서 꼭 물어보는 질문이 있나요?|Is there a question you always ask when you first meet someone?
1|이상형이 예전과 달라진 점이 있나요?|Has your ideal type changed over time?|f
2|오래가는 연애의 비결은 뭐라고 생각해요?|What do you think is the secret to a lasting relationship?|f
1|같이 요리하는 데이트와 맛집 탐방 데이트 중 어떤 게 좋아요?|Cooking together or exploring restaurants: which date do you prefer?
1|기억에 남는 로맨틱한 장면이 있나요? 영화든 현실이든요.|Is there a romantic scene, real or from a movie, that stays with you?|f
1|연인에게 받고 싶은 선물은요?|What gift would you love to get from a partner?
1|썸 탈 때 가장 설레는 순간은요?|What's the most exciting moment when you're just starting to like someone?
1|첫 데이트 장소로 어디가 좋을까요?|Where's the best place for a first date?
1|부모님이 어떻게 만나셨는지 들어 본 적 있나요?|Have you ever heard how your parents met?|f
2|사랑받고 있다고 느끼는 순간은 언제예요?|When do you feel most loved?|f
1|고백을 해 본 적 있어요, 받아 본 적 있어요?|Have you ever confessed, or been confessed to?
1|연인과 맞추고 싶은 커플템은요?|What matching item would you want with a partner?
1|이상형에 가까운 연예인이나 캐릭터가 있나요?|Is there a celebrity or character close to your ideal type?|f
2|연애할 때 나는 어떤 사람이 되는 것 같아요?|What kind of person do you become when you're in love?
1|기억에 남는 설렘 멘트가 있나요?|Is there a sweet line that made your heart flutter?
1|장거리 연애 가능해요?|Could you do a long-distance relationship?
2|좋아하는 사람이 생기면 제일 먼저 달라지는 내 모습은요?|What's the first thing that changes about you when you like someone?
1|손편지를 써 본 적 있나요?|Have you ever written someone a handwritten letter?|f
3|나에게 사랑이란 어떤 모양이에요?|What does love look like to you?|f
1|크리스마스에 하고 싶은 데이트는요?|What date would you like to go on at Christmas?
2|연애에서 꼭 지키고 싶은 나만의 원칙이 있나요?|Is there a personal rule you want to keep in relationships?`,

self: `2|살면서 꼭 지키고 싶은 원칙이 있나요?|Is there a principle you always want to keep?
2|나를 가장 잘 설명하는 단어 세 개는요?|What three words describe you best?
2|행복하다고 느끼는 순간은 언제예요?|When do you feel happiest?
2|돈보다 시간이 더 아깝다고 느낄 때는요?|When does time feel more valuable to you than money?
2|존경하는 사람이 있나요? 어떤 점 때문에요?|Is there someone you admire? What about them?
2|남들은 모르는 나의 반전 매력은요?|What's a surprising side of you that people don't know?
2|내가 가장 좋아하는 나의 모습은요?|What do you like most about yourself?
2|요즘 나에게 가장 중요한 가치는 뭐예요?|What value matters most to you these days?
2|기분이 가라앉을 때 나를 회복시키는 것은요?|What helps you recover when you're feeling down?
1|계획형이에요, 즉흥형이에요?|Are you a planner or spontaneous?
2|어떤 칭찬을 들으면 제일 기분 좋아요?|What kind of compliment makes you happiest?
2|나만의 좌우명이 있나요?|Do you have a life motto?
2|이건 양보 못 한다 싶은 나만의 고집이 있나요?|Is there something you just won't compromise on?
1|결정을 빨리 하는 편이에요, 오래 고민하는 편이에요?|Do you make decisions quickly or take your time?
2|나를 설레게 하는 일들의 공통점이 있다면요?|What do the things that excite you have in common?
2|성공이란 뭐라고 생각해요?|What does success mean to you?
3|인생에서 가장 크게 배운 교훈은요?|What's the biggest lesson life has taught you?
2|어떤 사람과 있을 때 가장 편해요?|Who are you most comfortable around?
1|나를 웃게 만드는 유머 코드는요?|What kind of humor makes you laugh?
2|요즘 나를 가장 힘나게 하는 말은요?|What words have been giving you strength lately?
3|다른 사람에게 어떤 사람으로 기억되고 싶어요?|How do you want to be remembered by others?
2|혼자 있을 때와 여럿이 있을 때 중 언제 에너지가 충전돼요?|Do you recharge alone or with other people?
2|최근에 생각이 바뀐 것이 있나요?|Has your mind changed about anything recently?
2|내가 생각하는 좋은 어른은 어떤 사람이에요?|What does a good grown-up look like to you?
2|사소하지만 나에게 큰 기쁨을 주는 것은요?|What's something small that brings you great joy?
2|감사함을 느끼는 순간은 언제예요?|When do you feel grateful?
3|나를 가장 나답게 만드는 것은 뭐예요?|What makes you feel most like yourself?
2|실수했을 때 나를 다독이는 방법은요?|How do you comfort yourself after a mistake?
2|좋아하는 일과 잘하는 일 중 하나를 고른다면요?|Would you choose what you love or what you're good at?
2|다른 사람에게 자주 듣는 말이 있나요?|Is there something people often tell you?
1|낯을 가리는 편이에요?|Are you shy around new people?
2|스트레스 받을 때 나타나는 나만의 신호가 있나요?|Do you have a personal sign that you're stressed?
2|요즘의 나에게 해 주고 싶은 말은요?|What would you like to say to yourself right now?
3|진짜 어른이 됐다고 느낀 순간은 언제예요?|When did you first feel like a real grown-up?
2|사람들이 잘 모르는 나의 장점은요?|What's a strength of yours people don't notice?
2|돈을 써도 아깝지 않은 곳은요?|What do you never regret spending money on?
2|나를 표현하는 노래가 있다면요?|If a song described you, which would it be?
2|요즘은 일과 삶 중 어디에 더 무게를 두고 있어요?|Right now, do you lean more toward work or life?
3|지금의 나에게 가장 필요한 것은 뭐라고 생각해요?|What do you think you need most right now?
2|내가 좋아하는 사람들의 공통점이 있나요?|Do the people you like have something in common?
2|쉬는 것도 잘하는 편이에요?|Are you good at resting?
2|나 진짜 많이 컸다 싶은 부분은요?|In what way do you feel you've really grown?
3|10년 전의 나에게 해 주고 싶은 말은요?|What would you tell yourself from 10 years ago?
2|나를 움직이게 하는 원동력은 뭐예요?|What motivates you?
2|첫인상과 실제 내가 다른 점이 있나요?|How is the real you different from your first impression?`,

future: `1|올해가 끝나기 전에 꼭 하고 싶은 일은요?|What do you want to do before this year ends?
2|5년 뒤 평일 아침은 어떤 모습이면 좋겠어요?|What would you like your weekday mornings to look like in 5 years?
1|언젠가 꼭 가 보고 싶은 여행지는요?|Where do you want to travel someday?
2|버킷리스트 1순위는 뭐예요?|What's number one on your bucket list?
2|나이 들어서 어떤 사람이 되고 싶어요?|What kind of person do you want to be when you're older?
1|다음 휴가에 하고 싶은 것은요?|What do you want to do on your next vacation?
2|살아 보고 싶은 도시나 나라가 있나요?|Is there a city or country you'd like to live in?
2|앞으로 배우고 싶은 것은요?|What do you want to learn next?
1|올해의 나에게 상을 준다면 무슨 상일까요?|If you gave yourself an award for this year, what would it be?
2|내 집이 생긴다면 꼭 갖추고 싶은 공간은요?|If you had your own home, what space would you want in it?
2|10년 뒤 오늘, 어디서 뭘 하고 있을 것 같아요?|Where do you think you'll be, and what will you be doing, 10 years from today?
2|은퇴하면 하고 싶은 일이 있나요?|Is there something you want to do when you retire?
1|내년에 새로 도전해 보고 싶은 것은요?|What's something new you want to try next year?
2|꿈꾸는 하루를 그려 본다면요?|If you imagined your dream day, what would it be like?
2|언젠가 꼭 만들어 보고 싶은 것이 있나요?|Is there something you want to create someday?
2|미래의 나에게 편지를 쓴다면 첫 문장은요?|If you wrote a letter to your future self, how would it start?
1|다음 달의 나에게 기대하는 것은요?|What are you looking forward to next month?
2|앞으로 이어 가고 싶은 작은 습관이 있나요?|Is there a small habit you want to keep going?
3|인생에서 꼭 이루고 싶은 한 가지는요?|What's the one thing you really want to achieve in life?
2|일하는 방식이 어떻게 바뀌면 좋겠어요?|How would you like the way you work to change?
1|가 보고 싶은 공연이나 축제가 있나요?|Is there a concert or festival you want to go to?
2|나중에 꼭 해 보고 싶은 직업 체험이 있나요?|Is there a job you'd love to try someday?
2|미래에 생겼으면 하는 기술이나 발명품은요?|What technology or invention do you hope exists someday?
2|함께 나이 들어 가고 싶은 사람들은 어떤 사람들이에요?|What kind of people do you want to grow old with?
1|올겨울 계획이 있나요?|Do you have any plans for this winter?
2|언젠가 도전하고 싶은 운동이나 대회가 있나요?|Is there a sport or competition you'd like to try someday?
3|지금의 선택이 10년 뒤 나에게 어떤 영향을 줄 것 같아요?|How do you think your choices now will shape you in 10 years?
2|미래의 내 방은 어떤 분위기였으면 해요?|What vibe do you want your future room to have?
2|바닷가 마을이나 디지털 노마드처럼 살아 보고 싶은 방식이 있나요?|Is there a lifestyle you'd like to try, like a seaside town or digital nomad life?
1|다음 생일엔 뭘 하고 싶어요?|What do you want to do on your next birthday?
2|앞으로 1년 동안 나에게 주고 싶은 선물은요?|What gift do you want to give yourself over the next year?
2|하고 싶은데 미뤄 둔 일이 있나요?|Is there something you want to do but keep putting off?
3|어떤 인생을 살았다고 말하고 싶어요?|What kind of life do you want to say you lived?
1|가장 기다려지는 다음 일정은요?|What upcoming plan are you most excited about?
2|누군가와 함께 이루고 싶은 목표가 있나요?|Is there a goal you want to achieve with someone?
2|미래의 나에게 기대되는 점은요?|What are you looking forward to about your future self?
1|써 보고 싶은 미래의 기기나 서비스가 있나요?|Is there a future gadget or service you'd love to use?
2|앞으로 내려놓고 싶은 것이 있나요?|Is there something you want to let go of?
2|언젠가 가게를 연다면 어떤 가게예요?|If you opened a shop someday, what kind would it be?
2|할머니, 할아버지가 된 나는 어떤 모습일까요?|What will you be like when you're a grandparent's age?`,

if: `1|300억이 갑자기 생긴다면 제일 먼저 뭘 할 거예요?|If you suddenly got 30 billion won (about $20 million), what would you do first?
1|하루 동안 투명 인간이 된다면요?|If you were invisible for a day, what would you do?
1|하루 동안 아무 직업이나 체험할 수 있다면요?|If you could try any job for a day, which would it be?
1|동물과 대화할 수 있다면 어떤 동물과 먼저 이야기할래요?|If you could talk to animals, which one would you talk to first?
1|순간 이동을 할 수 있다면 지금 당장 어디로 갈래요?|If you could teleport, where would you go right now?
1|과거와 미래 중 한 곳으로 시간 여행을 간다면요?|If you could time travel, would you go to the past or the future?
1|평생 한 가지 음식만 먹어야 한다면요?|If you could eat only one food for the rest of your life, what would it be?
1|내가 영화 주인공이라면 장르는 뭘까요?|If you were the main character of a movie, what genre would it be?
1|무인도에 세 가지만 가져갈 수 있다면요?|If you could take only three things to a deserted island, what would they be?
1|하루 동안 누군가와 몸이 바뀐다면 누구와 바뀌고 싶어요?|If you could swap bodies with someone for a day, who would it be?
1|유명인 한 명과 저녁을 먹을 수 있다면 누구와요?|If you could have dinner with any famous person, who would it be?
1|초능력 하나를 가질 수 있다면요?|If you could have one superpower, what would it be?
1|내 이름을 건 가게를 연다면 무슨 가게를 할래요?|If you opened a shop under your own name, what would it be?
1|모든 언어를 할 수 있게 된다면 제일 먼저 어디에 갈래요?|If you could speak every language, where would you go first?
1|내 인생에 배경 음악이 있다면 지금 나오는 곡은요?|If your life had a soundtrack, what song would be playing right now?
1|일주일 동안 휴대폰 없이 살아야 한다면요?|If you had to live without your phone for a week, how would it go?
1|게임 캐릭터라면 내 직업과 스킬은 뭘까요?|If you were a game character, what would your class and skills be?
1|동물로 태어난다면 무엇이 되고 싶어요?|If you were reborn as an animal, what would you be?
1|하루가 30시간이라면 남는 6시간에 뭘 할래요?|If a day had 30 hours, what would you do with the extra 6?
1|꿈속 세상을 마음대로 만들 수 있다면요?|If you could design your own dream world, what would it be like?
2|과거의 나에게 문자 한 통을 보낼 수 있다면요?|If you could send one text to your past self, what would it say?
2|1년 동안 아무 걱정 없이 쉴 수 있다면 뭘 할래요?|If you could take a year off with zero worries, what would you do?
1|마법 학교에 입학한다면 어떤 수업을 듣고 싶어요?|If you enrolled in a school of magic, what class would you take?
1|아이돌로 데뷔한다면 내 포지션은요?|If you debuted as an idol, what would your position be?
1|하늘을 날 수 있다면 어디 위를 날고 싶어요?|If you could fly, where would you want to fly over?
2|자고 일어났더니 10년 뒤라면 제일 먼저 뭘 확인할래요?|If you woke up 10 years in the future, what would you check first?
1|집에 방 하나를 마음대로 추가할 수 있다면요?|If you could add any room to your home, what would it be?
1|매일 한 가지가 공짜라면 무엇이면 좋겠어요?|If one thing were free for you every day, what would you pick?
1|이야기 속 세계 하나에 들어갈 수 있다면요?|If you could step into the world of any story, which would it be?
1|로봇 비서가 생긴다면 제일 먼저 맡길 일은요?|If you got a robot assistant, what's the first task you'd give it?
2|습관 하나를 바로 고칠 수 있다면요?|If you could instantly fix one habit, which would it be?
1|1년 동안 아무 도시에서나 살아 볼 수 있다면 어디요?|If you could live in any city for a year, where would it be?
1|새로운 요일이 하나 생긴다면 무슨 날로 할래요?|If you could add a new day of the week, what would it be for?
1|오늘 하루 모든 게 무료라면 뭘 하고 싶어요?|If everything were free today, what would you do?
2|다른 시대에 태어날 수 있다면 언제를 고를래요?|If you could be born in a different era, which would you choose?
1|세상의 사소한 불편 하나를 없앨 수 있다면요?|If you could get rid of one small annoyance in the world, what would it be?
1|복권 1등에 당첨된다면 누구에게 제일 먼저 말할래요?|If you won the lottery, who would you tell first?
1|내 방에 비밀 통로가 있다면 어디로 이어지면 좋겠어요?|If your room had a secret passage, where would you want it to lead?
2|다시 스무 살이 된다면 해 보고 싶은 것은요?|If you were 20 again, what would you want to try?
1|만화 속 아이템 하나를 가질 수 있다면요?|If you could own one item from a cartoon, what would it be?
1|나만의 축제를 연다면 이름과 콘셉트는요?|If you threw your own festival, what would it be called and what's the theme?
1|어떤 동물이든 반려동물로 키울 수 있다면요?|If you could keep any animal as a pet, which would it be?
2|하루 동안 한 사람의 마음을 읽을 수 있다면 읽을 거예요?|If you could read one person's mind for a day, would you?
1|기술 하나를 지금 당장 완벽하게 익힐 수 있다면요?|If you could master one skill instantly, what would it be?
2|300억이 생겼는데 남을 위해서만 써야 한다면요?|If you got 30 billion won but could spend it only on others, how would you use it?`,

either: `1|여름 바다 vs 겨울 온천|Summer beach vs. winter hot spring
1|평생 여름 vs 평생 겨울|Summer forever vs. winter forever
1|산 vs 바다|Mountains vs. ocean
1|짜장면 vs 짬뽕|Jjajangmyeon vs. jjamppong
1|일찍 자고 일찍 일어나기 vs 늦게 자고 늦게 일어나기|Early to bed, early to rise vs. late to bed, late to rise
1|집에서 영화 보기 vs 영화관 가기|Movie at home vs. at the theater
1|계획 여행 vs 즉흥 여행|Planned trip vs. spontaneous trip
1|고양이 vs 강아지|Cats vs. dogs
1|전화 vs 문자|Calling vs. texting
1|달달한 디저트 vs 짭짤한 간식|Sweet desserts vs. salty snacks
1|도시 생활 vs 시골 생활|City life vs. country life
1|과거로 가 보기 vs 미래로 가 보기|Visit the past vs. visit the future
1|투명 인간 되기 vs 순간 이동하기|Invisibility vs. teleportation
1|혼자 여행 vs 여럿이 여행|Solo travel vs. group travel
1|책 vs 영화|Book vs. movie
1|비 오는 날 vs 눈 오는 날|Rainy days vs. snowy days
1|매일 같은 옷 입기 vs 매일 같은 음식 먹기|Same outfit every day vs. same meal every day
1|말 많은 친구 vs 말 없는 친구|A chatty friend vs. a quiet friend
1|빠른 와이파이 vs 맛있는 커피|Fast Wi-Fi vs. great coffee
1|평생 라면 금지 vs 평생 치킨 금지|No ramen ever again vs. no fried chicken ever again
1|놀이공원 vs 캠핑|Amusement park vs. camping
1|떡볶이 vs 순대|Tteokbokki vs. sundae
1|노래방 vs PC방|Karaoke vs. PC bang
1|깜짝 파티 받기 vs 깜짝 파티 해 주기|Getting a surprise party vs. throwing one
1|1년 유급 휴가 vs 현금 1억|A paid year off vs. 100 million won in cash
1|동물과 대화하기 vs 모든 언어 하기|Talking to animals vs. speaking every human language
1|새벽 감성 vs 아침 상쾌함|Late-night vibes vs. fresh mornings
1|아침 샤워 vs 저녁 샤워|Morning shower vs. evening shower
1|민트초코 찬성 vs 반대|Mint chocolate: love it or hate it?
1|붕어빵 머리부터 vs 꼬리부터|Fish-shaped bread: head first or tail first?
1|슈퍼히어로 되기 vs 천재 되기|Become a superhero vs. become a genius
1|평생 무료 여행 vs 평생 무료 외식|Free travel for life vs. free dining out for life
1|한여름에 에어컨 없이 vs 한겨울에 난방 없이|Summer without AC vs. winter without heating
1|답장 빠른 사람 vs 전화 잘 받는 사람|Someone who texts back fast vs. someone who always picks up
1|조용한 카페 vs 활기찬 카페|Quiet café vs. lively café
1|실용적인 선물 vs 감성적인 선물|Practical gifts vs. sentimental gifts
1|1시간 일찍 퇴근 vs 1시간 늦게 출근|Leave an hour early vs. start an hour late
1|산책 vs 드라이브|A walk vs. a drive
1|후라이드 vs 양념|Plain fried chicken vs. sweet-and-spicy sauce
1|5년 전으로 돌아가기 vs 5년 뒤 미리 보기|Go back 5 years vs. peek 5 years ahead
1|SNS 없이 살기 vs 유튜브 없이 살기|Life without social media vs. life without YouTube
1|손편지 받기 vs 깜짝 선물 받기|Getting a handwritten letter vs. a surprise gift
1|매운 음식 vs 단 음식|Spicy food vs. sweet food
1|평생 해외 살기 vs 평생 한국 살기|Live abroad forever vs. live in Korea forever
1|겨울에도 아이스 vs 무조건 따뜻한 음료|Iced drinks even in winter vs. always a hot drink`
};

// 꼬리질문: 공통 + 탭별
const FOLLOW = {
  common: [
    ['그때 기분이 어땠어요?', 'How did that feel at the time?'],
    ['장면 하나만 더 자세히 들려주세요.', 'Tell us one scene in a bit more detail.'],
    ['그렇게 생각하게 된 계기가 있나요?', 'What made you think that way?'],
    ['지금 다시 고른다면 같은 답일까요?', 'Would you give the same answer if you chose again now?'],
    ['옆 사람은 어때요? 한 분만 더 들어 볼까요?', 'How about the person next to you? Let’s hear one more.'],
    ['그 이야기를 아는 사람이 또 있나요?', 'Does anyone else know this story?']
  ],
  light: [['언제부터 좋아하게 됐어요?', 'When did you start liking it?'], ['여기 있는 사람에게 추천한다면 누구에게요?', 'Who here would you recommend it to?']],
  daily: [['그걸 하면 하루가 어떻게 달라져요?', 'How does it change your day?'], ['처음 시작한 계기는요?', 'How did you get started?']],
  past: [['그때의 나에게 한마디 해 준다면요?', 'What would you say to yourself back then?'], ['그 일이 지금의 나에게 남긴 게 있나요?', 'Did it leave anything with you today?']],
  friend: [['그 친구에게 지금 한마디 보낸다면요?', 'If you sent that friend a message now, what would it say?'], ['그 친구는 나를 어떻게 기억할까요?', 'How do you think that friend remembers you?']],
  love: [['그때 가장 설렜던 순간은요?', 'What was the most fluttery moment?'], ['그 경험으로 달라진 생각이 있나요?', 'Did that experience change how you think?']],
  self: [['그 생각은 언제부터 갖게 됐어요?', 'Since when have you felt that way?'], ['예시를 하나 들어 줄 수 있나요?', 'Can you give us an example?']],
  future: [['그걸 위해 이번 달에 할 수 있는 작은 일은요?', 'What small step could you take this month?'], ['그때 옆에 누가 있으면 좋겠어요?', 'Who would you like beside you then?']],
  if: [['그다음엔 뭘 할래요?', 'And what would you do next?'], ['여기 있는 사람 중 한 명을 데려간다면요?', 'If you took one person here along, who would it be?']],
  either: [['반대쪽을 고른 사람은 왜 그런지 들어 볼까요?', 'Let’s hear from someone who picked the other side.'], ['딱 하나의 예외를 둔다면요?', 'If you could make just one exception, what would it be?']]
};

// 주제와 상황별 프리셋 덱 (테이블 모드, 방 모드, 서버가 함께 써요)
const CATS = [
  { id: 'light',  ko: '가볍게',     en: 'Light',        color: '#f5c543' },
  { id: 'daily',  ko: '일상과 취미', en: 'Daily life',   color: '#5fa77a' },
  { id: 'past',   ko: '그때 그 시절', en: 'Back then',    color: '#c98b4e' },
  { id: 'friend', ko: '우정',       en: 'Friendship',   color: '#f59a3c' },
  { id: 'love',   ko: '설렘',       en: 'Butterflies',  color: '#ee7a9a' },
  { id: 'self',   ko: '나라는 사람', en: 'About me',     color: '#7a6bd6' },
  { id: 'future', ko: '앞으로',     en: 'What’s next',  color: '#3ea6c9' },
  { id: 'if',     ko: '만약에',     en: 'What if',      color: '#f2622e' },
  { id: 'either', ko: '둘 중 하나',  en: 'This or that', color: '#4a416f' }
];

const PRESETS = [
  { id: 'icebreak',  name: '아이스브레이킹',   desc: '처음 만난 사이, 부담 없는 질문만', cats: ['light', 'daily', 'future', 'if', 'either'], depths: [1] },
  { id: 'hoesik',    name: '회식',           desc: '동료와 편하게, 사생활은 가볍게',   cats: ['light', 'daily', 'past', 'future', 'if', 'either'], depths: [1, 2] },
  { id: 'family',    name: '가족 모임',       desc: '세대 상관없이 같이 웃는 질문',     cats: ['light', 'daily', 'past', 'self', 'future', 'if', 'either', 'love'], depths: [1, 2], familyLove: true },
  { id: 'blind',     name: '소개팅',         desc: '서로의 취향과 가치관 알아 가기',   cats: ['light', 'daily', 'love', 'self', 'future', 'if', 'either'], depths: [1, 2] },
  { id: 'sometimes', name: '가끔 만나는 친구', desc: '근황부터 추억까지',               cats: CATS.map(c => c.id), depths: [1, 2] },
  { id: 'oldfriend', name: '오랜 친구',       desc: '깊은 이야기까지 꺼내도 좋은 사이',  cats: CATS.map(c => c.id), depths: [2, 3] }
];

if (typeof module !== 'undefined') module.exports = { CARD_TEXT, FOLLOW, CATS, PRESETS };
