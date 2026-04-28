/* ===========================
   JIYA FUN ZONE — script.js
=========================== */

// ============ UTILITIES ============
const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function toast(msg, dur=2800){
  const t=$('toast'); t.textContent=msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), dur);
}

function saveLS(key, val){ localStorage.setItem('jfz_'+key, JSON.stringify(val)); }
function loadLS(key, def){ try{ const v=localStorage.getItem('jfz_'+key); return v?JSON.parse(v):def; }catch{ return def; } }

// ============ NAVBAR ============
const navbar=$('navbar'), ham=$('ham'), navLinks=$('navLinks');
window.addEventListener('scroll',()=>navbar.classList.toggle('stuck',scrollY>40));
ham.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

// ============ FOOTER EMOJIS ============
$('footerEmojis').textContent = '🎈 🌈 🎉 ⭐ 🦄 🎊 🍭 🎮 🏆 ✅ 🎨 🧠 🃏 ⚡ 🔨';

// ============ QUOTES ============
const QUOTES = {
  motivation:[
    {t:"Dream big, work hard, stay humble.",a:"Unknown",e:"💪"},
    {t:"You are braver than you believe, stronger than you seem.",a:"A.A. Milne",e:"🦁"},
    {t:"Keep going. Everything you need will come to you.",a:"Unknown",e:"🚀"},
    {t:"Your only limit is your mind.",a:"Unknown",e:"🧠"},
    {t:"Small steps every day lead to big results.",a:"Unknown",e:"👣"},
    {t:"Wake up. Kick ass. Repeat.",a:"Unknown",e:"🔥"},
    {t:"Don't stop until you're proud.",a:"Unknown",e:"🏆"},
    {t:"The harder you work, the luckier you get.",a:"Gary Player",e:"⭐"},
    {t:"Believe you can and you're halfway there.",a:"T. Roosevelt",e:"💫"},
    {t:"Be the energy you want to attract.",a:"Unknown",e:"✨"},
  ],
  funny:[
    {t:"I told my computer I needed a break. Now it won't stop sending me Kit-Kat ads.",a:"Unknown",e:"😂"},
    {t:"I'm not lazy. I'm on energy-saving mode.",a:"Unknown",e:"🛋️"},
    {t:"My bed is a magical place where I remember everything I forgot to do.",a:"Unknown",e:"🛏️"},
    {t:"Exercise? I thought you said extra fries!",a:"Unknown",e:"🍟"},
    {t:"I'm not weird, I'm a limited edition.",a:"Unknown",e:"💎"},
    {t:"Wi-Fi went down for five minutes so I had to talk to my family. They seem nice.",a:"Unknown",e:"📶"},
    {t:"My life is like a WiFi password — complicated.",a:"Unknown",e:"🔑"},
    {t:"Running late is my cardio.",a:"Unknown",e:"🏃"},
    {t:"I need 6 hours of sleep. Plus 8 more to be functional.",a:"Unknown",e:"😴"},
    {t:"The trash will take itself out — oh wait, that's me going to school.",a:"Unknown",e:"🎒"},
  ],
  wisdom:[
    {t:"In the middle of every difficulty lies opportunity.",a:"Albert Einstein",e:"🦉"},
    {t:"The only true wisdom is in knowing you know nothing.",a:"Socrates",e:"📚"},
    {t:"Life is not about waiting for the storm to pass — it's about learning to dance in the rain.",a:"Vivian Greene",e:"🌧️"},
    {t:"It does not matter how slowly you go as long as you do not stop.",a:"Confucius",e:"🐢"},
    {t:"To be yourself in a world that is constantly trying to change you is a great accomplishment.",a:"R.W. Emerson",e:"🌻"},
    {t:"Kindness is a language which the deaf can hear and the blind can see.",a:"Mark Twain",e:"❤️"},
    {t:"The best time to plant a tree was 20 years ago. The second best time is now.",a:"Chinese Proverb",e:"🌳"},
    {t:"What you think, you become. What you feel, you attract.",a:"Buddha",e:"☯️"},
    {t:"Don't count the days. Make the days count.",a:"Muhammad Ali",e:"🥊"},
    {t:"You miss 100% of the shots you don't take.",a:"Wayne Gretzky",e:"🏒"},
  ],
  friendship:[
    {t:"A good friend knows all your stories. A best friend helped you write them.",a:"Unknown",e:"👯"},
    {t:"Friendship is born at that moment when one person says to another: 'You too? I thought I was the only one!'",a:"C.S. Lewis",e:"🤝"},
    {t:"True friends are never apart. Maybe in distance but never in heart.",a:"Unknown",e:"💖"},
    {t:"Friends are the family you choose.",a:"Jess C. Scott",e:"❤️"},
    {t:"A real friend is one who walks in when the rest of the world walks out.",a:"W. Winchell",e:"🌟"},
    {t:"Good friends are like stars — you don't always see them, but you know they're always there.",a:"Unknown",e:"⭐"},
    {t:"A friend is someone who gives you total freedom to be yourself.",a:"Jim Morrison",e:"🦋"},
    {t:"Friendship is the only cement that will hold the world together.",a:"Woodrow Wilson",e:"🌍"},
    {t:"Side by side or miles apart, real friends are always close to your heart.",a:"Unknown",e:"💞"},
    {t:"Find your tribe. Love them hard.",a:"Unknown",e:"🎉"},
  ],
};
QUOTES.all = Object.values(QUOTES).flat();

let currentCat='all', quoteLikes=loadLS('quoteLikes',0);
$('likeCnt').textContent=quoteLikes;

function getRandomQuote(){
  const pool=QUOTES[currentCat]||QUOTES.all;
  return pool[Math.floor(Math.random()*pool.length)];
}

function showQuote(q){
  const card=$('.quote-card');
  card.style.opacity='0'; card.style.transform='scale(.97) translateY(8px)';
  setTimeout(()=>{
    $('qText').textContent=q.t;
    $('qAuthor').textContent='— '+q.a;
    $('qEmoji').textContent=q.e;
    card.style.transition='all .35s ease';
    card.style.opacity='1'; card.style.transform='scale(1) translateY(0)';
  },180);
}

// Auto-show first quote
showQuote(getRandomQuote());

$('newQBtn').addEventListener('click',()=>showQuote(getRandomQuote()));
$('copyQBtn').addEventListener('click',()=>{
  const t=`"${$('qText').textContent}" ${$('qAuthor').textContent}`;
  navigator.clipboard?.writeText(t).then(()=>toast('📋 Quote copied!')).catch(()=>toast('📋 Copy: '+t));
});
$('likeQBtn').addEventListener('click',()=>{
  quoteLikes++; saveLS('quoteLikes',quoteLikes); $('likeCnt').textContent=quoteLikes; toast('❤️ Liked!');
});
$('shareQBtn').addEventListener('click',()=>{
  const t=`"${$('qText').textContent}" ${$('qAuthor').textContent} — Jiya Fun Zone`;
  if(navigator.share) navigator.share({text:t}).catch(()=>{});
  else { navigator.clipboard?.writeText(t); toast('🔗 Copied to share!'); }
});

$$('.cat').forEach(btn=>{
  btn.addEventListener('click',()=>{
    $$('.cat').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentCat=btn.dataset.cat;
    showQuote(getRandomQuote());
  });
});

// ============ DAILY TASKS ============
const TASKS = [
  {id:'t1',title:'🎮 Play a game',desc:'Play any game on this site and beat your score!',xp:20},
  {id:'t2',title:'💬 Read a quote',desc:'Read and like your favorite quote of the day.',xp:10},
  {id:'t3',title:'🤸 Stretch break',desc:'Do 10 jumping jacks or stretch for 2 minutes.',xp:15},
  {id:'t4',title:'📚 Learn one new word',desc:'Look up a word you\'ve never heard before.',xp:10},
  {id:'t5',title:'😊 Do something kind',desc:'Say something nice to a friend or family member.',xp:25},
  {id:'t6',title:'🎨 Draw something',desc:'Sketch anything — a doodle counts!',xp:15},
  {id:'t7',title:'🌈 Mood check-in',desc:'Pick your mood below in the Vibe Check section.',xp:10},
  {id:'t8',title:'🏆 Beat a high score',desc:'Set a new personal best in any game!',xp:30},
];
const LEVELS=[
  {name:'⭐ Beginner',min:0},
  {name:'🔥 Explorer',min:50},
  {name:'⚡ Gamer',min:120},
  {name:'💎 Pro',min:220},
  {name:'👑 Legend',min:350},
];

let taskState = loadLS('tasks',{});
let playerName = loadLS('playerName','Friend');
let totalXP = loadLS('totalXP',0);

function getLevel(xp){
  for(let i=LEVELS.length-1;i>=0;i--) if(xp>=LEVELS[i].min) return LEVELS[i];
  return LEVELS[0];
}
function getNextLevelXP(xp){
  for(let i=0;i<LEVELS.length;i++) if(xp<LEVELS[i].min) return LEVELS[i].min;
  return LEVELS[LEVELS.length-1].min+100;
}

function renderTasks(){
  const today=new Date().toDateString();
  $('tasksDate').textContent='📅 '+today;
  if(taskState.date!==today){ taskState={date:today,done:{}}; saveLS('tasks',taskState); }

  $('xpName').textContent=playerName;
  const lv=getLevel(totalXP); $('xpLevel').textContent=lv.name;
  const prevLvl=LEVELS.findIndex(l=>l.name===lv.name);
  const cur=totalXP-(LEVELS[prevLvl]?.min||0);
  const nxt=getNextLevelXP(totalXP)-(LEVELS[prevLvl]?.min||0);
  $('xpFill').style.width=Math.min(100,Math.round(cur/nxt*100))+'%';
  $('xpVal').textContent=totalXP; $('xpMax').textContent=getNextLevelXP(totalXP);

  const grid=$('tasksGrid'); grid.innerHTML='';
  TASKS.forEach(task=>{
    const done=!!taskState.done?.[task.id];
    const card=document.createElement('div');
    card.className='task-card'+(done?' done':'');
    card.innerHTML=`<div class="task-check">${done?'✓':''}</div>
      <div class="task-body">
        <div class="task-title">${task.title}</div>
        <div class="task-desc">${task.desc}</div>
        <div class="task-xp">+${task.xp} XP</div>
      </div>`;
    card.addEventListener('click',()=>{
      if(done) return;
      taskState.done=taskState.done||{};
      taskState.done[task.id]=true;
      saveLS('tasks',taskState);
      totalXP+=task.xp;
      saveLS('totalXP',totalXP);
      renderTasks();
      toast(`✅ Task done! +${task.xp} XP earned 🎉`);
    });
    grid.appendChild(card);
  });
}
renderTasks();

$('resetTasksBtn').addEventListener('click',()=>{
  taskState={date:new Date().toDateString(),done:{}}; saveLS('tasks',taskState); renderTasks(); toast('🔄 Tasks reset!');
});

// ============ GAME TABS ============
$$('.gtab').forEach(btn=>{
  btn.addEventListener('click',()=>{
    $$('.gtab').forEach(b=>b.classList.remove('active'));
    $$('.gpanel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    $('game-'+btn.dataset.g).classList.add('active');
  });
});

// ============ SCOREBOARD ============
let playerSBName = loadLS('playerName','Friend');
$('pNameIn').value = playerSBName==='Friend'?'':playerSBName;
$('xpName').textContent = playerSBName;

function addScore(game, score, extra=''){
  const key='scores_'+game;
  const list = loadLS(key, []);
  list.push({name:playerSBName, score, extra, date:new Date().toLocaleDateString()});
  list.sort((a,b)=>{
    if(game==='memory') return a.score-b.score; // lower time is better
    if(game==='reaction') return a.score-b.score;
    return b.score-a.score;
  });
  if(list.length>10) list.pop();
  saveLS(key,list);
  renderBoard(currentBoard);
}

let currentBoard='memory';
function renderBoard(game){
  currentBoard=game;
  $$('.stab').forEach(b=>b.classList.toggle('active',b.dataset.sb===game));
  const list=loadLS('scores_'+game,[]);
  const board=$('board');
  if(!list.length){ board.innerHTML='<div class="board-empty">No scores yet! Play a game to see your scores here. 🎮</div>'; return; }
  const medals=['🥇','🥈','🥉'];
  board.innerHTML=list.map((s,i)=>`
    <div class="board-row">
      <div class="board-rank">${medals[i]||'#'+(i+1)}</div>
      <div class="board-name">${s.name||'Anonymous'}</div>
      <div class="board-score">${game==='memory'?s.score+'s':game==='reaction'?s.score+'ms':s.score+' pts'}</div>
      <div class="board-date">${s.date}</div>
    </div>`).join('');
}
renderBoard('memory');

$$('.stab').forEach(btn=>{
  btn.addEventListener('click',()=>renderBoard(btn.dataset.sb));
});

$('setNameBtn').addEventListener('click',()=>{
  const n=$('pNameIn').value.trim();
  if(!n){toast('Enter a name first!');return;}
  playerSBName=n; playerName=n;
  saveLS('playerName',n);
  $('xpName').textContent=n;
  toast('✅ Name saved as "'+n+'"!');
});

$('clearScores').addEventListener('click',()=>{
  ['memory','whack','trivia','reaction'].forEach(g=>localStorage.removeItem('jfz_scores_'+g));
  renderBoard(currentBoard); toast('🗑️ Scores cleared!');
});

// ============ MEMORY GAME ============
const MEM_EMOJIS=['🦊','🐸','🌈','⭐','🎉','🍭','🚀','💎'];
let memCards=[], memFlipped=[], memMatched=0, memMoves=0, memTimer=null, memSecs=0, memRunning=false;

function buildMemory(){
  const grid=$('memGrid'); grid.innerHTML='';
  const pairs=[...MEM_EMOJIS,...MEM_EMOJIS].sort(()=>Math.random()-.5);
  memCards=[]; memFlipped=[]; memMatched=0; memMoves=0; memSecs=0;
  $('mPairs').textContent='0'; $('mTime').textContent='0'; $('mMoves').textContent='0';
  clearInterval(memTimer);
  pairs.forEach((emoji,i)=>{
    const card=document.createElement('button');
    card.className='mem-card'; card.dataset.i=i; card.dataset.e=emoji;
    card.textContent=''; card.disabled=false;
    card.addEventListener('click',()=>flipCard(card));
    grid.appendChild(card); memCards.push(card);
  });
  memRunning=true;
  memTimer=setInterval(()=>{ memSecs++; $('mTime').textContent=memSecs; },1000);
  $('memStart').textContent='Restart 🔄';
  const best=loadLS('scores_memory',[]);
  $('mBest').textContent=best.length? best[0].score+'s':'—';
}

function flipCard(card){
  if(!memRunning||card.classList.contains('flipped')||card.classList.contains('matched')||memFlipped.length===2) return;
  card.classList.add('flipped'); card.textContent=card.dataset.e; memFlipped.push(card);
  if(memFlipped.length===2){
    memMoves++; $('mMoves').textContent=memMoves;
    if(memFlipped[0].dataset.e===memFlipped[1].dataset.e){
      memFlipped.forEach(c=>c.classList.add('matched')); memMatched++;
      $('mPairs').textContent=memMatched; memFlipped=[];
      if(memMatched===8){
        clearInterval(memTimer); memRunning=false;
        addScore('memory',memSecs,'Pairs:8 Moves:'+memMoves);
        toast('🎉 You won! Time: '+memSecs+'s in '+memMoves+' moves!');
        $('memStart').textContent='Play Again 🃏';
      }
    } else {
      setTimeout(()=>{
        memFlipped.forEach(c=>{c.classList.remove('flipped');c.textContent='';});
        memFlipped=[];
      },900);
    }
  }
}
$('memStart').addEventListener('click',buildMemory);

// ============ WHACK A MOLE ============
let wScore=0, wTime=30, wCombo=0, wComboTimer=null, wMoleTimer=null, wCountdown=null, wRunning=false;

function buildMoles(){
  const grid=$('moleGrid'); grid.innerHTML='';
  for(let i=0;i<9;i++){
    const hole=document.createElement('div');
    hole.className='hole'; hole.dataset.i=i; hole.textContent='🟤';
    hole.addEventListener('click',()=>whack(hole));
    grid.appendChild(hole);
  }
}

function whack(hole){
  if(!wRunning||!hole.classList.contains('up')) return;
  hole.classList.remove('up'); hole.classList.add('whacked'); hole.textContent='💥';
  clearTimeout(hole._timer);
  wCombo++; wScore+=(10*Math.min(wCombo,5));
  $('wScore').textContent=wScore; $('wCombo').textContent='x'+Math.min(wCombo,5);
  clearTimeout(wComboTimer);
  wComboTimer=setTimeout(()=>{wCombo=0;$('wCombo').textContent='x1';},1500);
  setTimeout(()=>{hole.classList.remove('whacked');hole.textContent='🟤';},300);
}

function popMole(){
  if(!wRunning) return;
  const holes=$$('.hole');
  const available=[...holes].filter(h=>!h.classList.contains('up'));
  if(!available.length) return;
  const hole=available[Math.floor(Math.random()*available.length)];
  hole.classList.add('up'); hole.textContent='🦔';
  const spd=Math.max(400,1000-((30-wTime)*20));
  hole._timer=setTimeout(()=>{if(hole.classList.contains('up')){hole.classList.remove('up');hole.textContent='🟤';}},spd);
}

function startWhack(){
  buildMoles(); wScore=0; wTime=30; wCombo=0; wRunning=true;
  $('wScore').textContent=0; $('wCombo').textContent='x1';
  $('whackStart').textContent='Running... 🔨'; $('whackStart').disabled=true;
  const best=loadLS('scores_whack',[]);
  $('wBest').textContent=best.length?best[0].score+' pts':'—';
  wMoleTimer=setInterval(popMole, 650);
  wCountdown=setInterval(()=>{
    wTime--; $('wTime').textContent=wTime;
    if(wTime<=0){
      clearInterval(wMoleTimer); clearInterval(wCountdown);
      wRunning=false; $('whackStart').textContent='Play Again 🔨'; $('whackStart').disabled=false;
      $$('.hole').forEach(h=>{h.classList.remove('up');h.textContent='🟤';});
      addScore('whack',wScore);
      toast('🎯 Time\'s up! Score: '+wScore);
    }
  },1000);
}
$('whackStart').addEventListener('click',startWhack);
buildMoles();

// ============ TRIVIA ============
const TRIVIA=[
  {q:"What is the largest planet in our solar system?",opts:["Earth","Mars","Jupiter","Saturn"],a:2,cat:"Science"},
  {q:"What is 12 × 12?",opts:["124","144","136","148"],a:1,cat:"Math"},
  {q:"How many sides does a hexagon have?",opts:["5","6","7","8"],a:1,cat:"Math"},
  {q:"Which country invented pizza?",opts:["France","Spain","Italy","Greece"],a:2,cat:"World"},
  {q:"What is the capital of Japan?",opts:["Seoul","Beijing","Tokyo","Bangkok"],a:2,cat:"World"},
  {q:"Who wrote 'Harry Potter'?",opts:["J.R.R. Tolkien","J.K. Rowling","Roald Dahl","C.S. Lewis"],a:1,cat:"Books"},
  {q:"What is the fastest land animal?",opts:["Lion","Cheetah","Horse","Greyhound"],a:1,cat:"Animals"},
  {q:"How many colors in a rainbow?",opts:["5","6","7","8"],a:2,cat:"Science"},
  {q:"What gas do plants absorb?",opts:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],a:2,cat:"Science"},
  {q:"Which planet is closest to the Sun?",opts:["Venus","Earth","Mercury","Mars"],a:2,cat:"Science"},
  {q:"How many legs does a spider have?",opts:["6","8","10","12"],a:1,cat:"Animals"},
  {q:"What is the square root of 81?",opts:["7","8","9","10"],a:2,cat:"Math"},
  {q:"Who painted the Mona Lisa?",opts:["Van Gogh","Picasso","Da Vinci","Michelangelo"],a:2,cat:"Art"},
  {q:"What is the longest river in the world?",opts:["Amazon","Nile","Mississippi","Yangtze"],a:1,cat:"World"},
  {q:"Which instrument has 88 keys?",opts:["Guitar","Violin","Piano","Harp"],a:2,cat:"Music"},
];

let tQs=[], tIdx=0, tScore=0, tTimer=null, tSecs=15, tAnswered=false;

function shuffledTrivia(){
  return [...TRIVIA].sort(()=>Math.random()-.5).slice(0,10);
}

function startTrivia(){
  tQs=shuffledTrivia(); tIdx=0; tScore=0; tAnswered=false;
  $('triviaStart').style.display='none';
  const best=loadLS('scores_trivia',[]);
  $('tBest').textContent=best.length?best[0].score+' pts':'—';
  showTriviaQ();
}

function showTriviaQ(){
  if(tIdx>=tQs.length){ endTrivia(); return; }
  clearInterval(tTimer); tSecs=15; tAnswered=false;
  const q=tQs[tIdx];
  $('tQ').textContent=(tIdx+1)+'/10';
  $('tScore').textContent=tScore;
  $('triviaProg').style.width=(tIdx/10*100)+'%';
  $('tqText').textContent=q.q;
  const opts=$('tqOpts'); opts.innerHTML='';
  q.opts.forEach((opt,i)=>{
    const btn=document.createElement('button');
    btn.className='tq-opt'; btn.textContent=opt;
    btn.addEventListener('click',()=>answerTrivia(i,btn));
    opts.appendChild(btn);
  });
  $('tTimer').textContent=tSecs;
  tTimer=setInterval(()=>{
    tSecs--; $('tTimer').textContent=tSecs;
    if(tSecs<=0){ clearInterval(tTimer); if(!tAnswered) autoSkip(); }
  },1000);
}

function answerTrivia(i,btn){
  if(tAnswered) return; tAnswered=true; clearInterval(tTimer);
  const q=tQs[tIdx];
  const btns=$$('.tq-opt');
  btns[q.a].classList.add('correct');
  if(i===q.a){ tScore+=10+tSecs; toast('✅ Correct! +'+(10+tSecs)+' pts'); btn.classList.add('correct'); }
  else { btn.classList.add('wrong'); toast('❌ Nope! The answer was: '+q.opts[q.a]); }
  btns.forEach(b=>b.disabled=true);
  setTimeout(()=>{ tIdx++; showTriviaQ(); }, 1200);
}

function autoSkip(){ tAnswered=true; $$('.tq-opt').forEach(b=>b.disabled=true); $$('.tq-opt')[tQs[tIdx].a].classList.add('correct'); toast('⏱ Time up!'); setTimeout(()=>{tIdx++;showTriviaQ();},1000); }

function endTrivia(){
  clearInterval(tTimer);
  $('tqText').textContent='🎉 Quiz done! Final score: '+tScore+'/'+tQs.length*10;
  $('tqOpts').innerHTML='';
  $('triviaStart').style.display=''; $('triviaStart').textContent='Play Again 🧠';
  $('tScore').textContent=tScore;
  $('triviaProg').style.width='100%';
  addScore('trivia',tScore);
  toast('🏆 Quiz complete! You scored '+tScore+' points!');
}

$('triviaStart').addEventListener('click',startTrivia);

// ============ TIC TAC TOE ============
let tttBoard=Array(9).fill(''), tttXW=0, tttOW=0, tttD=0, tttActive=true;
const WIN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function buildTTT(){
  const b=$('tttBoard'); b.innerHTML='';
  for(let i=0;i<9;i++){
    const cell=document.createElement('div');
    cell.className='ttt-cell'; cell.dataset.i=i;
    cell.addEventListener('click',()=>tttMove(i));
    b.appendChild(cell);
  }
}

function tttMove(i){
  if(!tttActive||tttBoard[i]) return;
  tttBoard[i]='X'; $$('.ttt-cell')[i].textContent='❌';
  const xWin=checkWin('X');
  if(xWin){ tttEnd('X',xWin); return; }
  if(tttBoard.every(c=>c)){ tttEnd(null); return; }
  tttActive=false; $('tttStatus').textContent='Bot thinking...';
  setTimeout(()=>botMove(),500);
}

function botMove(){
  let i=bestMove();
  tttBoard[i]='O'; $$('.ttt-cell')[i].textContent='⭕';
  const oWin=checkWin('O');
  if(oWin){ tttEnd('O',oWin); return; }
  if(tttBoard.every(c=>c)){ tttEnd(null); return; }
  tttActive=true; $('tttStatus').textContent='Your Turn!';
}

function bestMove(){
  for(const [a,b,c] of WIN) if(tttBoard[a]==='O'&&tttBoard[b]==='O'&&!tttBoard[c]) return c;
  for(const [a,b,c] of WIN) if(tttBoard[a]==='O'&&!tttBoard[b]&&tttBoard[c]==='O') return b;
  for(const [a,b,c] of WIN) if(!tttBoard[a]&&tttBoard[b]==='O'&&tttBoard[c]==='O') return a;
  for(const [a,b,c] of WIN) if(tttBoard[a]==='X'&&tttBoard[b]==='X'&&!tttBoard[c]) return c;
  for(const [a,b,c] of WIN) if(tttBoard[a]==='X'&&!tttBoard[b]&&tttBoard[c]==='X') return b;
  for(const [a,b,c] of WIN) if(!tttBoard[a]&&tttBoard[b]==='X'&&tttBoard[c]==='X') return a;
  if(!tttBoard[4]) return 4;
  const corners=[0,2,6,8].filter(i=>!tttBoard[i]);
  if(corners.length) return corners[Math.floor(Math.random()*corners.length)];
  return tttBoard.findIndex(c=>!c);
}

function checkWin(p){ return WIN.find(([a,b,c])=>tttBoard[a]===p&&tttBoard[b]===p&&tttBoard[c]===p)||null; }

function tttEnd(winner,combo){
  tttActive=false;
  if(combo) combo.forEach(i=>$$('.ttt-cell')[i].classList.add('win'));
  if(winner==='X'){ tttXW++; $('tttXW').textContent=tttXW; $('tttStatus').textContent='🎉 You Win!'; toast('🎉 You beat the bot!'); }
  else if(winner==='O'){ tttOW++; $('tttOW').textContent=tttOW; $('tttStatus').textContent='🤖 Bot Wins!'; toast('🤖 Bot wins this one!'); }
  else { tttD++; $('tttD').textContent=tttD; $('tttStatus').textContent='🤝 Draw!'; toast("🤝 It's a draw!"); }
}

function resetTTT(){ tttBoard=Array(9).fill(''); tttActive=true; $('tttStatus').textContent='Your Turn!'; buildTTT(); }
$('tttReset').addEventListener('click',resetTTT);
buildTTT();

// ============ REACTION TEST ============
let rState='idle', rStart=0, rTimer=null, rResults=[], rBestVal=loadLS('scores_reaction',[]).length?loadLS('scores_reaction',[])[0].score:Infinity;

$('reactionBox').addEventListener('click',()=>{
  if(rState==='waiting'){
    const ms=Date.now()-rStart; rState='idle';
    clearTimeout(rTimer);
    rResults.push(ms);
    $('rLast').textContent=ms+'ms';
    const best=Math.min(...rResults);
    $('rBest').textContent=best+'ms';
    $('rAvg').textContent=Math.round(rResults.reduce((a,b)=>a+b,0)/rResults.length)+'ms';
    $('reactionBox').style.background='var(--card)'; $('reactionBox').style.borderColor='var(--border)';
    if(ms<230) { $('rMsg').textContent='🚀 Insane!'; toast('🚀 '+ms+'ms — That\'s legendary!'); }
    else if(ms<300) { $('rMsg').textContent='⚡ Super Fast!'; toast('⚡ '+ms+'ms — Blazing!'); }
    else if(ms<400) { $('rMsg').textContent='✅ Nice!'; toast('✅ '+ms+'ms — Good reflexes!'); }
    else { $('rMsg').textContent='🐢 Keep trying!'; toast('🐌 '+ms+'ms — You can do better!'); }
    $('rSub').textContent='Click Start for another try!';
    addScore('reaction',ms);
    rState='done';
  } else if(rState==='early'){
    clearTimeout(rTimer); rState='idle';
    $('reactionBox').style.background='var(--card)'; $('reactionBox').style.borderColor='var(--red)';
    $('rMsg').textContent='⚠️ Too early!'; $('rSub').textContent='Wait for GREEN, then click!';
    setTimeout(()=>{$('rMsg').textContent='👆 Ready?';$('rSub').textContent='Click Start';},1500);
  }
});

$('rStart').addEventListener('click',()=>{
  rState='idle'; $('reactionBox').style.background='#fff9e6'; $('reactionBox').style.borderColor='var(--yellow)';
  $('rMsg').textContent='🟡 Get ready...'; $('rSub').textContent='Wait for green!';
  const delay=1500+Math.random()*3000;
  rTimer=setTimeout(()=>{
    rState='waiting'; rStart=Date.now();
    $('reactionBox').style.background='linear-gradient(135deg,#e8fff5,#f0fff8)'; $('reactionBox').style.borderColor='var(--green)';
    $('rMsg').textContent='🟢 CLICK NOW!'; $('rSub').textContent='As fast as you can!';
  },delay);
  $('reactionBox').addEventListener('click',()=>{
    if(rState==='idle'){ rState='early'; clearTimeout(rTimer); }
  },{once:true});
});

// ============ MOOD CHECK ============
const MOODS={
  happy:{emoji:'😄',title:'Radiating Happiness!',text:"You're glowing today! Keep spreading those good vibes — they're contagious!",acts:['🎮 Play Memory','💬 Share a Quote','🎨 Doodle Something']},
  bored:{emoji:'😒',title:'Boredom? Let\'s Fix That!',text:"Challenge accepted. We've got 5 games, 50+ quotes, and 8 daily tasks waiting for you!",acts:['🔨 Try Whack-a-Mole','🧠 Take the Trivia Quiz','✅ Crush your Tasks']},
  hyper:{emoji:'🤪',title:'You\'re On Fire!',text:"All that energy needs a destination! Channel it into some fast-paced fun!",acts:['⚡ Reaction Test','🔨 Whack-a-Mole','🏆 Beat the Scoreboard']},
  chill:{emoji:'😌',title:'Smooth & Relaxed!',text:"Vibe is immaculate. Perfect mood to read quotes, do tasks, and enjoy the ride.",acts:['💬 Browse Quotes','🃏 Memory Game','✅ Complete a Task']},
  tired:{emoji:'😴',title:'Rest Mode: ON',text:"Take it easy! Light games and chill tasks are just right for today. No pressure!",acts:['🃏 Memory Game','💬 Read a Funny Quote','✅ 1 Easy Task']},
  creative:{emoji:'🎨',title:'Creative Vibes!',text:"Your mind is in maker mode! Perfect time to try new things and express yourself.",acts:['🎨 Draw Challenge','🧠 Trivia Quiz','💬 Wisdom Quotes']},
};

$$('.mood').forEach(btn=>{
  btn.addEventListener('click',()=>{
    $$('.mood').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const m=MOODS[btn.dataset.m];
    const r=$('moodResult');
    $('mrEmoji').textContent=m.emoji;
    $('mrTitle').textContent=m.title;
    $('mrText').textContent=m.text;
    $('mrActs').innerHTML=m.acts.map(a=>`<div class="mr-act">${a}</div>`).join('');
    r.classList.remove('hidden');
    r.scrollIntoView({behavior:'smooth',block:'nearest'});
    toast(m.emoji+' '+m.title);
    // Mark mood task as done
    if(!taskState.done?.t7){ 
      taskState.done=taskState.done||{}; taskState.done.t7=true;
      totalXP+=10; saveLS('tasks',taskState); saveLS('totalXP',totalXP); renderTasks();
    }
  });
});

// ============ INITIAL BEST SCORES ============
function updateGameBests(){
  const mem=loadLS('scores_memory',[]); $('mBest').textContent=mem.length?mem[0].score+'s':'—';
  const wh=loadLS('scores_whack',[]); $('wBest').textContent=wh.length?wh[0].score+' pts':'—';
  const tr=loadLS('scores_trivia',[]); $('tBest').textContent=tr.length?tr[0].score+' pts':'—';
  const re=loadLS('scores_reaction',[]); $('rBest').textContent=re.length?re[0].score+'ms':'—';
}
updateGameBests();

// ============ SCROLL REVEAL ============
const toReveal=document.querySelectorAll('.quote-card,.task-card,.game-tabs,.mood,.board,.xp-panel');
const revObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.style.opacity='1'; e.target.style.transform='translateY(0)'; revObs.unobserve(e.target); } });
},{threshold:0.1});
toReveal.forEach(el=>{ el.style.opacity='0'; el.style.transform='translateY(18px)'; el.style.transition='opacity .55s ease,transform .55s ease'; revObs.observe(el); });
