{
// ═════════ outils ═════════
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const strip=w=>w.replace(/[؟?،,.!]/g,'');
const dkey=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
const dayN=k=>{const d=new Date();d.setDate(d.getDate()-k);return d};
const today=()=>dkey(new Date());
const addDays=n=>dkey(dayN(-n));

const IC={
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h5"/></svg>',
 cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/></svg>',
 chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>',
 crown:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>',
 flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-1 1-3 0-9z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>',
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>'
};
// mascotte : un verre de thé à la menthe
const MASCOT=(mood='happy')=>`<svg class="mascot" viewBox="0 0 120 140" aria-hidden="true"><path d="M60 6c-8 6-4 12 0 16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/><path d="M28 34h64l-8 88a10 10 0 0 1-10 9H46a10 10 0 0 1-10-9z" fill="#d9f2ff" fill-opacity=".9"/><path d="M33 58h54l-6 63a8 8 0 0 1-8 7H47a8 8 0 0 1-8-7z" fill="#e9a21a"/><path d="M28 34h64l-2 14H30z" fill="#e9a21a" opacity=".9"/><path d="M30 40c10 6 50 6 60 0" fill="none" stroke="#b07810" stroke-width="3"/><path d="M78 22c8-8 18-6 20 2-8 4-14 4-20-2z" fill="#3aa05a"/><path d="M70 26c2-10 12-14 18-8-4 7-10 10-18 8z" fill="#2f8a4b"/><circle cx="50" cy="82" r="5" fill="#141a33"/><circle cx="72" cy="82" r="5" fill="#141a33"/><circle cx="52" cy="80" r="1.6" fill="#fff"/><circle cx="74" cy="80" r="1.6" fill="#fff"/>${mood==='happy'?'<path d="M50 96c6 8 16 8 22 0" fill="none" stroke="#141a33" stroke-width="4" stroke-linecap="round"/>':'<path d="M51 100c6-5 14-5 20 0" fill="none" stroke="#141a33" stroke-width="4" stroke-linecap="round"/>'}<circle cx="42" cy="92" r="5" fill="#ff8a7a" opacity=".6"/><circle cx="80" cy="92" r="5" fill="#ff8a7a" opacity=".6"/></svg>`;

// ═════════ état ═════════
const KEY='darija-v1';
const DEF={steps:{},xp:0,xpDay:{},cards:{},mine:[],lat:true,time:{},goal:20,badges:{},sound:true,bestCombo:0,perfect:0,profUses:0,revDay:0,chrono:0,exprSeen:{}};
let st={...DEF};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st={...DEF,...s}}catch(e){}
if(!st.latV2){st.lat=false;st.latV2=1}
if(st.done){for(const id in st.done)if(U.some(u=>u.id===id)&&!st.steps[id+':lecon'])st.steps[id+':lecon']=Math.min(3,Math.max(1,st.done[id]|0));delete st.done}
let ui={tab:'path',verb:'kteb'};
let docRef=null,saveT=null;
function save(){
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 if(docRef){clearTimeout(saveT);saveT=setTimeout(()=>{const {...d}=st;docRef.set(d).catch(()=>{})},800)}
}
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3500)}

// ═════════ enregistrements (sur le téléphone) ═════════
const AUD={db:null,keys:new Set()};
function idbOpen(){return new Promise((res,rej)=>{const r=indexedDB.open('darija-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function idbReq(mode,fn){return new Promise((res,rej)=>{if(!AUD.db){rej(new Error('no db'));return}const tx=AUD.db.transaction('a',mode),r=fn(tx.objectStore('a'));tx.oncomplete=()=>res(r&&r.result);tx.onerror=()=>rej(tx.error)})}
const audPut=(k,b)=>idbReq('readwrite',o=>o.put(b,k));
const audGet=k=>idbReq('readonly',o=>o.get(k));
const audDel=k=>idbReq('readwrite',o=>o.delete(k));
let curAudio=null;
async function playKey(k,rate=1){
 let b;try{b=await audGet(k)}catch(e){}
 const vf=!b&&voixOf(k);
 if(!b&&!vf){if(tts)speak(k,true);return}
 if(curAudio){curAudio.pause();if(curAudio.src.startsWith('blob:'))URL.revokeObjectURL(curAudio.src)}
 const a=new Audio(b?URL.createObjectURL(b):'a/'+vf);a.playbackRate=rate;a.preservesPitch=true;curAudio=a;try{await a.play()}catch(e){}
}
const voixOf=k=>typeof VOIX!=='undefined'&&VOIX[bareAr(k)];
const canSay=ar=>!!tts||AUD.keys.has(ar)||!!voixOf(ar);

// ═════════ voix et sons ═════════
let tts=null;
const sayBtn=ar=>`<button class="say" data-say="${esc(ar)}" aria-label="Écouter" ${canSay(ar)?'':'hidden'}>${IC.spk}</button>`;
const arw=(a,l,tag='div')=>`<${tag} class="ar" lang="ar">${esc(a)}</${tag}>${l?`<div class="lat">${esc(l)}</div>`:''}`;
function speak(t,noRec){
 if((!noRec&&AUD.keys.has(t))||voixOf(t)){playKey(t);return}
 if(!tts)return;
 if(tts.speak){tts.speak(t,{language:'ar'}).catch(()=>{});return}
 try{const u=new SpeechSynthesisUtterance(t);const vs=speechSynthesis.getVoices();u.voice=vs.find(v=>/^ar-MA/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))||null;u.lang=u.voice?u.voice.lang:'ar';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
}
function showSay(){document.querySelectorAll('.say').forEach(b=>b.hidden=!canSay(b.dataset.say))}
function webVoice(){try{if(!tts&&speechSynthesis.getVoices().some(v=>/^ar/i.test(v.lang))){tts={web:true};showSay()}}catch(e){}}
try{webVoice();speechSynthesis.addEventListener('voiceschanged',webVoice)}catch(e){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)});
let actx=null;
const SND={ok:[[660,.11],[880,.2]],ko:[[311,.16],[233,.28]],end:[[523,.12],[659,.12],[784,.12],[1047,.35]],pop:[[880,.08],[1175,.12]]};
function tone(name){
 if(!st.sound)return;
 try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();let t=actx.currentTime;
  for(const [f,d] of SND[name]){const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d+.03);t+=d*.85}}catch(e){}
}

// ═════════ données dérivées ═════════
const STEPS=[{k:'lecon',t:'Leçon',ic:'book'},{k:'mots',t:'Mots',ic:'cards'},{k:'phrases',t:'Phrases',ic:'chat'},{k:'defi',t:'Défi',ic:'crown'}];
function vocabOf(u){
 if(u._v)return u._v;const out=[];
 for(const b of u.b)if(b.rows&&!b.nov&&!b.conj)for(const r of b.rows){const ars=r.filter(Array.isArray),fr=r.filter(c=>!Array.isArray(c)),a=ars[b.k||0],f=fr[fr.length-1];if(a&&f)out.push({ar:a[0],lat:a[1],fr:f})}
 (u.v||[]).forEach(x=>out.push({ar:x[0],lat:x[1],fr:x[2]}));
 const sa=new Set(),sf=new Set();
 return u._v=out.filter(x=>{if(sa.has(x.ar)||sf.has(x.fr))return false;sa.add(x.ar);sf.add(x.fr);return true});
}
function sentsOf(u){
 if(u._s)return u._s;const out=[];
 for(const b of u.b)if(b.ex)for(const e of b.ex){const a=e[0].split(' '),l=e[1].split(' ');out.push({ar:e[0],lat:e[1],fr:e[2],wa:a,w:a.length===l.length?a.map((x,i)=>[x,l[i]]):null})}
 S.filter(s=>s[0]===u.id).forEach(s=>out.push({ar:s[2].map(w=>w[0]).join(' '),lat:s[2].map(w=>w[1]).join(' '),fr:s[1],wa:s[2].map(w=>w[0]),w:s[2],x:s[3]}));
 return u._s=out;
}
const allVocab=()=>U.flatMap(vocabOf);
const allSents=()=>U.flatMap(sentsOf);
const FL=U.flatMap((u,ui)=>STEPS.map((s,k)=>({ui,k,key:u.id+':'+s.k})));
const TOTAL_STEPS=LEVELS.reduce((a,l)=>a+l.units,0)*4;
const lvlOf=ui=>SECTIONS[U[ui].s].n;
function lvlStats(n){const idx=FL.map((f,i)=>i).filter(i=>lvlOf(FL[i].ui)===n),dn=idx.filter(isDone).length;return{n,dn,tot:LEVELS[n].units*4,have:idx.length}}
const globalPct=()=>FL.filter((f,i)=>isDone(i)).length/TOTAL_STEPS*100;
const isDone=i=>(st.steps[FL[i].key]||0)>0;
const unlocked=i=>i===0||isDone(i-1)||isDone(i);
const curIdx=()=>{for(let i=0;i<FL.length;i++)if(unlocked(i)&&!isDone(i))return i;return -1};
const learnedUnits=()=>U.filter(u=>st.steps[u.id+':lecon']);

// ═════════ XP, niveaux, séries ═════════
function level(xp){let l=1,need=60,base=0;while(xp>=base+need){base+=need;l++;need+=30}return{l,cur:xp-base,need}}
const mins=k=>Math.floor((st.time[k]||0)/60);
function activeDay(k){return (st.time[k]||0)>=st.goal*60}
function streak(){let n=0,i=activeDay(today())?0:1;for(;;i++){if(activeDay(dkey(dayN(i))))n++;else break}return n}
function best(){
 const ks=Object.keys(st.time).map(Number).sort((a,b)=>a-b);let b=0,c=0,prev=null;
 for(const k of ks){if(!activeDay(k)){c=0;prev=k;continue}const y=String(k),d=new Date(+y.slice(0,4),+y.slice(4,6)-1,+y.slice(6));d.setDate(d.getDate()-1);c=(prev===dkey(d)&&c>0)?c+1:1;b=Math.max(b,c);prev=k}
 return b;
}
function addXp(n){st.xp+=n;const k=today();st.xpDay[k]=(st.xpDay[k]||0)+n}

// ═════════ badges ═════════
const sectDone=s=>U.filter(u=>u.s===s).every(u=>st.steps[u.id+':defi']);
const known=()=>Object.values(st.cards).filter(c=>c.box>=3).length;
const BADGES=[
 ['premier','Premier pas','Terminer une première étape',()=>Object.keys(st.steps).length>0,'#2442c4'],
 ['unite','Première unité','Finir le défi d\'une unité',()=>U.some(u=>st.steps[u.id+':defi']),'#2442c4'],
 ['parfait','Sans faute','Une étape sans aucune erreur',()=>st.perfect>0,'#1d7a4a'],
 ['parfait10','Perfectionniste','10 étapes sans faute',()=>st.perfect>=10,'#1d7a4a'],
 ['combo10','Sur sa lancée','10 bonnes réponses d\'affilée',()=>st.bestCombo>=10,'#e9a21a'],
 ['combo25','Inarrêtable','25 bonnes réponses d\'affilée',()=>st.bestCombo>=25,'#e9a21a'],
 ['serie3','3 jours','Objectif atteint 3 jours de suite',()=>best()>=3,'#b8441f'],
 ['serie7','Une semaine','Objectif atteint 7 jours de suite',()=>best()>=7,'#b8441f'],
 ['serie30','Un mois','Objectif atteint 30 jours de suite',()=>best()>=30,'#b8441f'],
 ['xp200','200 XP','Gagner 200 points',()=>st.xp>=200,'#8a5a00'],
 ['xp1000','1 000 XP','Gagner 1 000 points',()=>st.xp>=1000,'#8a5a00'],
 ['cartes50','Bonne mémoire','50 cartes bien sues',()=>known()>=50,'#0f7680'],
 ['s0','Premiers pas','Section 1 terminée',()=>sectDone(0),SECTIONS[0].c],
 ['s1','Les verbes','Section 2 terminée',()=>sectDone(1),SECTIONS[1].c],
 ['s2','Faire des phrases','Section 3 terminée',()=>sectDone(2),SECTIONS[2].c],
 ['s3','Se débrouiller','Section 4 terminée : tout le parcours !',()=>sectDone(3),SECTIONS[3].c],
 ['n1','Élémentaire','Niveau 2 terminé',()=>[4,5,6,7].every(sectDone),'#6a3fa0'],
 ['rev7','Fidèle','Faire la révision du jour',()=>!!st.revDay,'#2442c4']
];
const medal=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 4h10l6 18H26zM34 4h10l-6 18h-10z" fill="${c}" opacity=".55"/><circle cx="32" cy="40" r="20" fill="${c}"/><circle cx="32" cy="40" r="14" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M32 30l3 6.2 6.8.8-5 4.7 1.3 6.8L32 45.2l-6.1 3.3 1.3-6.8-5-4.7 6.8-.8z" fill="#fff"/></svg>`;
function checkBadges(){return [];
 const got=[];for(const b of BADGES)if(!st.badges[b[0]]&&b[3]()){st.badges[b[0]]=today();got.push(b[1])}
 if(got.length){save();setTimeout(()=>{toast('Nouveau badge : '+got.join(', '));tone('pop')},600)}
 return got;
}

// ═════════ en-tête ═════════
function renderHead(){
 const t=mins(today()),pc=Math.min(1,t/st.goal);
 $('hStreak').textContent=streak();$('hXp').textContent=st.xp;const sec=Math.floor(st.time[today()]||0),mmss=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;$('hMin').textContent=mmss;$('hGoal').textContent=st.goal;const stt=$('sesTime');if(stt)stt.textContent=mmss;
 $('hRing').setAttribute('stroke-dashoffset',String(94.2*(1-pc)));
}
$('hStreakB').onclick=$('hXpB').onclick=$('hMinB').onclick=()=>tab('suivi');

// ═════════ parcours ═════════
const starsHtml=n=>`<div class="stars">${[1,2,3].map(i=>`<span class="${i<=n?'':'off'}">${IC.star}</span>`).join('')}</div>`;
let openU=null;
function stepBtns(uidx,ci,big){
 const u=U[uidx];
 return `<div class="st4 ${big?'big':''}">${STEPS.map((stp,k)=>{const i=uidx*4+k,done=isDone(i),cur=i===ci,un=unlocked(i);
  return `<button class="s4 ${cur?'cur':done?'done':un?'open':'lock'}" style="--c:${SECTIONS[u.s].c}" data-go="${i}" aria-label="${esc(u.t)} : ${stp.t}${done?' (terminé)':un?'':' (verrouillé)'}"><span class="s4i">${IC[un||done?stp.ic:'lock']}</span><span class="s4t">${stp.t}</span>${done?starsHtml(st.steps[FL[i].key]):'<div class="stars"></div>'}</button>`}).join('')}</div>`;
}
function renderPath(){
 const ci=curIdx(),us=learnedUnits(),t=today(),done=st.revDay===t;
 const due=us.flatMap(vocabOf).filter(v=>st.cards[v.ar]&&st.cards[v.ar].due<=t).length;
 let h=`<div class="tiles one">
  <button class="tl ${us.length&&!done?'now':''} ${done?'ok':''}" data-act="rev" ${us.length?'':'disabled'}><span class="tli">${done?IC.check:IC.cards}</span><b>Révision</b><span>${!us.length?'Après la 1<sup>re</sup> leçon':done?'Faite · encore ?':due?`${due} à revoir`:'4 min'}</span></button>
</div>`;
 if(ci>=0){const f=FL[ci],u=U[f.ui],L=lvlOf(f.ui);
  h+=`<div class="curu" style="--c:${SECTIONS[u.s].c}"><p>Niveau ${L+1} · Unité ${f.ui+1} · ${esc(SECTIONS[u.s].t)}</p><b>${esc(u.t)}</b>${stepBtns(f.ui,ci,true)}
  <div class="curb"><button class="btn sun wide" data-go="${ci}">${Object.keys(st.steps).length?'Continuer':'Commencer'} : ${STEPS[f.k].t}</button>${st.steps[u.id+':lecon']?`<button class="linkb lt" data-read="${f.ui}">Revoir la leçon</button>`:''}</div>
  <div class="todaybar"><span>Aujourd'hui : ${mins(t)} / ${st.goal} min</span><div class="bar2"><i class="${mins(t)>=st.goal?'full':''}" style="width:${Math.min(100,mins(t)/st.goal*100)}%"></i></div></div></div>`;
 }else h+=`<div class="curu"><b>Parcours terminé, mabrouk !</b><p>Refaites les étapes pour gagner des étoiles, et révisez chaque jour.</p></div>`;
 $('path').innerHTML=h;
}
function renderLecons(){
 let h=`<h2>Leçons</h2><p class="note">Toutes les leçons, à relire quand vous voulez. Une leçon s'ouvre quand vous arrivez à son unité.</p>`;
 const maxL=Math.max(...SECTIONS.map(x=>x.n));let s=-1;
 for(let n=0;n<=maxL;n++){
  h+=`<div class="lgrp"><small>Niveau ${n+1}</small><b>${esc(LEVELS[n].t)}</b></div>`;
  U.forEach((u,uidx)=>{if(lvlOf(uidx)!==n)return;
   if(u.s!==s){s=u.s;h+=`<div class="usec" style="--c:${SECTIONS[s].c}">${esc(SECTIONS[s].t)}</div>`}
   const un=unlocked(uidx*4)||!!st.steps[u.id+':lecon'];
   h+=`<button class="lrow ${un?'':'lock'}" style="--c:${SECTIONS[u.s].c}" ${un?`data-read="${uidx}"`:'data-locked="1"'}><span class="un">${un?uidx+1:IC.lock}</span><span class="ut">${esc(u.t)}</span><span class="chev">›</span></button>`;
  });
 }
 for(let n=maxL+1;n<LEVELS.length;n++)h+=`<div class="lgrp soon"><small>Niveau ${n+1} · bientôt</small><b>${esc(LEVELS[n].t)}</b></div>`;
 $('lecons').innerHTML=h;
}
$('lecons').addEventListener('click',e=>{const r=e.target.closest('[data-read]');if(r){openRead(+r.dataset.read);return}if(e.target.closest('[data-locked]'))toast("Cette leçon s'ouvrira quand vous arriverez à son unité.")});
// ═════════ expressions ═════════
const exprItems=t=>t._i||(t._i=t.items.map(x=>({ar:x[0],lat:x[1],fr:x[2],note:x[3],xo:1})));
const allExpr=()=>EXPR.flatMap(exprItems);
function exprOfDay(){
 const d=new Date(),md=(d.getMonth()+1)*100+d.getDate(),A=allExpr();
 if(md===1231||md===101)return A.find(x=>x.lat==='ras l3am');
 const n=Math.floor(Date.now()/864e5);return A[(n*37)%A.length];
}
function exprCard(x,big){return `<div class="xp ${big?'big':''}"><div class="xpa"><div>${arw(x.ar,x.lat)}</div>${sayBtn(x.ar)}</div><b>${esc(x.fr)}</b>${x.note?`<p>${esc(x.note)}</p>`:''}</div>`}
function renderExpr(){
 let h=`<h2>Expressions</h2><p class="note">Ce que les Marocains disent tous les jours. Lisez un thème, puis touchez « S'entraîner ». Les expressions travaillées reviennent ensuite dans vos révisions.</p>`;
 EXPR.forEach((t,i)=>{
  h+=`<details class="xth" style="--c:${t.c}"><summary><span class="xdot"></span><span><b>${esc(t.t)}</b><small>${t.items.length} expressions${st.exprSeen&&st.exprSeen[t.id]?' · travaillé ✓':''}</small></span><span class="chev">›</span></summary><div class="xlist">${exprItems(t).map(x=>exprCard(x)).join('')}</div><button class="btn wide" data-xtrain="${i}">S'entraîner sur ce thème</button></details>`;
 });
 $('expr').innerHTML=h;
}
const frW=f=>new Set(f.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z]+/).filter(w=>w.length>=4&&!['avec','pour','dans','plus','tout','quelqu'].includes(w)));
function xPick(x,dir){const w=frW(x.fr),pool=allExpr().filter(y=>y!==x&&![...frW(y.fr)].some(z=>w.has(z)));return exPick(x,dir,pool)}
function exprSession(t){
 const it=shuf(exprItems(t).slice()),q=[],add=x=>{if(x)q.push(x)},pool=allExpr();
 it.slice(0,6).forEach((x,i)=>q.push(xPick(x,i%2?'fr2ar':'ar2fr')));
 q.push({t:'pairs',items:shuf(it.slice(6)).slice(0,5).length>=4?shuf(it.slice(6)).slice(0,5):it.slice(0,5)});
 it.slice(6,8).forEach(x=>add(exTF(x,pool)));
 it.filter(writable).slice(0,2).forEach(x=>add(exWrite(x)));
 it.slice(8,10).forEach(x=>q.push(xPick(x,'fr2ar')));
 return q;
}
if($('expr'))$('expr').addEventListener('click',e=>{const b=e.target.closest('[data-xtrain]');if(!b)return;const t=EXPR[+b.dataset.xtrain];st.exprSeen=st.exprSeen||{};st.exprSeen[t.id]=today();save();startSession(exprSession(t),{review:true,expr:t})});
function renderUnits(){
 if(!$('allUnits'))return;
 const ci=curIdx();
 const curL=ci>=0?lvlOf(FL[ci].ui):LEVELS.length-1;
 let h=`<h2>Toutes les unités</h2><p class="note">Pour revoir une ancienne leçon ou refaire une étape.</p>`;
 const maxL=Math.max(...SECTIONS.map(x=>x.n));
 for(let n=0;n<LEVELS.length;n++){
  if(n>maxL){h+=`<div class="lacc soon"><div class="lsum"><span><small>Niveau ${n+1} · bientôt</small><b>${esc(LEVELS[n].t)}</b></span></div></div>`;continue}
  const S2=lvlStats(n),pc=Math.round(S2.dn/S2.tot*100);
  h+=`<details class="lacc" ${n===curL?'open':''}><summary class="lsum"><span><small>Niveau ${n+1} · ${pc} %</small><b>${esc(LEVELS[n].t)}</b></span><div class="bar2"><i style="width:${pc}%"></i></div></summary>`;
  let s=-1;
  U.forEach((u,uidx)=>{if(lvlOf(uidx)!==n)return;
   if(u.s!==s){s=u.s;h+=`<div class="usec" style="--c:${SECTIONS[s].c}">${esc(SECTIONS[s].t)}</div>`}
   const dn=STEPS.filter((x,k)=>isDone(uidx*4+k)).length,un=unlocked(uidx*4),isCur=ci>=0&&FL[ci].ui===uidx,op=openU===uidx;
   h+=`<div class="urow ${un?'':'lock'} ${isCur?'cur':''} ${op?'op':''}" style="--c:${SECTIONS[u.s].c}"><button class="uh" data-unit="${uidx}" aria-expanded="${op}"><span class="un">${dn===4?IC.check:uidx+1}</span><span class="ut">${esc(u.t)}</span><span class="ud">${[0,1,2,3].map(k=>`<i class="${k<dn?'on':''}"></i>`).join('')}</span></button>${op?`<div class="ubody">${stepBtns(uidx,ci,false)}${st.steps[u.id+':lecon']?`<button class="linkb" data-read="${uidx}">Revoir la leçon</button>`:''}</div>`:''}</div>`;
  });
  h+='</details>';
 }
 $('allUnits').innerHTML=h;
}
function pathClick(e){
 const uh=e.target.closest('[data-unit]');if(uh){const x=+uh.dataset.unit;openU=openU===x?null:x;renderUnits();return}
 const r=e.target.closest('[data-read]');if(r){openRead(+r.dataset.read);return}
 const a=e.target.closest('[data-act]');if(a){const k=a.dataset.act;if(k==='rev'){const q=reviewSession();if(q)startSession(q,{review:true,daily:true})}else if(k==='chrono')startChrono();else tab(k);return}
 const b=e.target.closest('[data-go]');if(!b)return;const i=+b.dataset.go;
 if(!unlocked(i)){toast('Terminez d\'abord l\'étape précédente.');return}
 startStep(i);
}
$('path').addEventListener('click',pathClick);
function scrollToCur(){scrollTo(0,0)}

// ═════════ couleurs de conjugaison : chaque pronom a sa couleur, et sa marque sur le verbe aussi ═════════
const clus=s=>s.match(/[^\u064B-\u0652\u0670][\u064B-\u0652\u0670]*/g)||[];
const NOJ='اأإآدذرزوؤةء ';
const SUFP=[['ت'],['تي'],['تي'],[],['ات','ت'],['نا'],['تو'],['و']],SUFR=[[],[],['ي'],[],[],['و'],['و'],['و']];
const IMPK=[1,2,6];
// découpe une forme en morceaux [{s,c}] (c = classe de couleur, ou '' pour le radical)
function cparts(ar,t,k,v){
 if(!ar)return [];if(t==='i')k=IMPK[k]??k;
 const c=clus(ar),b=c.map(x=>x[0]),bs=b.join('');let pre=[];
 if(t!=='p'){
  if(b[0]==='ك'&&'نتي'.includes(b[1]))pre=[[1,'tm'],[1,'p'+k]];
  else if(bs.startsWith('غا')&&'نتي'.includes(b[2]))pre=[[2,'tm'],[1,'p'+k]];
  else if(t==='b'&&'نتي'.includes(b[0]))pre=[[1,'p'+k]];
 }
 const np=pre.reduce((a,x)=>a+x[0],0);let ns=0;
 let same=false;if(v&&k===2&&t!=='p'&&t!=='i'){try{same=forms(v,t)[1][0]===ar}catch(e){}}
 if(!same)for(const x of (t==='p'?SUFP:SUFR)[k]||[])if(bs.endsWith(x)&&b.length-x.length>np){ns=x.length;break}
 const out=[];let i=0;for(const [n,cl] of pre){out.push({s:c.slice(i,i+n).join(''),c:cl});i+=n}
 out.push({s:c.slice(i,c.length-ns).join(''),c:''});if(ns)out.push({s:c.slice(c.length-ns).join(''),c:'p'+k});
 return out.filter(x=>x.s);
}
// assemble en gardant les lettres attachées (ZWJ aux frontières)
function joinParts(ps){
 return ps.map((p,i)=>{let s=p.s;const pv=ps[i-1],nx=ps[i+1];
  if(pv&&!NOJ.includes(clus(pv.s).pop()[0]))s='\u200d'+s;
  if(nx&&!NOJ.includes(clus(s.replace('\u200d','')).pop()[0]))s+='\u200d';
  return p.c?`<span class="af ${p.c}">${esc(s)}</span>`:esc(s)}).join('');
}
const cform=(ar,t,k,v)=>joinParts(cparts(ar,t,k,v));
const cpron=k=>`<span class="af p${k}">${P[k]}</span>`;
let _cx=null;
function CX(){if(_cx)return _cx;_cx=new Map();for(const t of ['p','r','f','b','i'])for(const v of V){let F;try{F=t==='i'?[].concat(v.i).map(a=>[a]):forms(v,t)}catch(e){continue}F.forEach((f,k)=>{if(!f||!f[0])return;const l=_cx.get(f[0])||[];l.push({v,t,k});_cx.set(f[0],l)})}return _cx}
// colore pronoms et verbes d'une phrase entière
function csent(ar,fr){
 const ws=ar.split(' '),pk=ws.map(w=>P.indexOf(strip(w))).filter(k=>k>=0);
 return ws.map(w=>{const core=strip(w),k=P.indexOf(core);
  if(k>=0){const i=w.indexOf(core);return esc(w.slice(0,i))+cpron(k)+esc(w.slice(i+core.length))}
  const l=CX().get(core);if(!l)return esc(w);
  let c=l.find(x=>pk.includes(x.t==='i'?IMPK[x.k]:x.k))||(fr&&/\belle\b/i.test(fr)&&l.find(x=>x.k===4))||l[0];
  return cform(core,c.t,c.k,c.v)+esc(w.slice(w.indexOf(core)+core.length));
 }).join(' ');
}
const arwH=(h,l,tag='div')=>`<${tag} class="ar" lang="ar">${h}</${tag}>${l?`<div class="lat">${esc(l)}</div>`:''}`;

// ═════════ leçon (affichage) ═════════
function conjRows(v,t,pat){
 const f=forms(v,t||'r');
 return P.map((p,k)=>`<tr class="pr${k}"><td><span class="ar" lang="ar" style="font-size:20px">${cpron(k)}</span> <span class="note">${PF[k]}</span></td>${pat?`<td class="c-ar"><span class="ar" lang="ar" style="font-size:20px"><span class="af p${k}">${esc(pat[k])}</span></span></td>`:''}<td class="c-ar"><div class="cell">${sayBtn(f[k][0])}<div>${arwH(cform(f[k][0],t||'r',k,v),f[k][1])}</div></div></td></tr>`).join('');
}
function table(b){
 const body=b.conj?conjRows(VB[b.conj],b.t,b.pat):b.rows.map(r=>`<tr>${r.map(c=>Array.isArray(c)?`<td class="c-ar"><div class="cell">${sayBtn(c[0])}<div>${arwH(csent(c[0]),c[1])}</div></div></td>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('');
 return `<div class="scroll"><table class="${b.conj?'conj':''}"><thead><tr>${b.h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
}
function lessonHtml(u){
 let h=`<p class="note">Unité ${U.indexOf(u)+1} · ${esc(SECTIONS[u.s].t)}</p><h2>${esc(u.t)}</h2><p class="intro">${u.intro}</p>${st.lat===false?'<p class="note lattip">Touchez un mot arabe pour voir sa prononciation en lettres latines.</p>':''}`;
 for(const b of u.b){
  if(b.tip)h+=`<div class="tip">${b.tip}</div>`;
  if(b.h3)h+=`<h3>${b.h3}</h3>`;
  if(b.p)h+=`<p>${b.p}</p>`;
  if(b.h)h+=table(b);
  if(b.xp)h+=`<div class="xlist0">${b.xp.map(x=>exprCard(x)).join('')}</div>`;
  if(b.ex)h+=`<h3>Exemples</h3><div class="ex">${b.ex.map(e=>`<div class="exi"><div>${arwH(csent(e[0],e[2]),e[1])}</div>${sayBtn(e[0])}<div>${esc(e[2])}</div></div>`).join('')}</div>`;
 }
 return h;
}

// ═════════ fabrique d'exercices ═════════
function distract(item,pool,n=3){
 const sa=new Set([item.ar]),sf=new Set([item.fr]),out=[];
 const fw=frW(item.fr||''),cand=pool.concat(item.wa||item.xo?[]:allVocab()).filter(p=>p.ar!==item.ar&&p.fr!==item.fr&&(item.wa||![...frW(p.fr||'')].some(z=>fw.has(z)))).map(p=>[p,dist(p.ar,item.ar)+Math.random()*.25]).sort((x,y)=>x[1]-y[1]);
 for(const [p] of cand){if(out.length>=n)break;if(sa.has(p.ar)||sf.has(p.fr))continue;sa.add(p.ar);sf.add(p.fr);out.push(p)}
 return out;
}
function exPick(item,dir,pool){const ch=shuf([item,...distract(item,pool)]);return{t:'pick',dir,item,ch,a:ch.indexOf(item)}}
function exRule(r){const all=r[1].map(a=>({ar:a})),it=all[r[2]],ch=shuf(all);return{t:'rule',q:r[0],ch,a:ch.indexOf(it),item:it}}
const TNAME={p:'au passé',r:'au présent',f:'au futur',b:'après « vouloir » (sans كَـ)'}
const VEUX=['je veux','tu veux','tu veux','il veut','elle veut','nous voulons','vous voulez','ils veulent'];
const bCtx=(k,v)=>{const g=forms(VB.bgha,'p')[k];return `<div class="fillsent" lang="ar">${cpron(k)} ${esc(g[0])} <span class="blank">${'\u00a0'.repeat(6)}</span></div><p class="wfr">« ${VEUX[k]} ${esc(v.fr)} »</p><p class="note" style="text-align:center">Après « vouloir », le verbe se met sans كَـ.</p>`};;
function exConj(u){
 const v=VB[pick(u.verbs)],t=pick(u.tense||['r']);let k=rnd(8);if(t==='p'&&k===2)k=1;
 const F=forms(v,t),ans={ar:F[k][0],lat:F[k][1],ck:k,ct:t},pool=[];
 F.forEach((f,j)=>pool.push({ar:f[0],lat:f[1],ck:j,ct:t}));
 ['p','r','f'].filter(x=>x!==t).forEach(x=>{const f=forms(v,x)[k];pool.push({ar:f[0],lat:f[1],ck:k,ct:x})});
 const seen=new Set([ans.ar]),o=[];for(const p of shuf(pool).sort((x,y)=>dist(x.ar,ans.ar)-dist(y.ar,ans.ar)))if(!seen.has(p.ar)&&o.length<3){seen.add(p.ar);o.push(p)}
 const ch=shuf([ans,...o]);
 return{t:'conj',v,tense:t,k,ch,a:ch.indexOf(ans),item:ans};
}
function exFill(s,pool){
 const idx=s.wa.map((w,i)=>i).filter(i=>strip(s.wa[i]).length>=2);if(!idx.length)return null;
 const pri=idx.filter(i=>FX().has(strip(s.wa[i]))||P.includes(strip(s.wa[i])));
 const k=pick(pri.length&&Math.random()<.7?pri:idx),corr=strip(s.wa[k]),alts=simWords(corr,3);if(alts.length<2)return null;
 const ch=shuf([corr,...alts]).map(a=>({ar:a}));
 return{t:'fill',s,k,ch,a:ch.findIndex(c=>c.ar===corr),item:{ar:s.ar,lat:s.lat,fr:s.fr}};
}
function exBuild(s,pool){
 let extra=s.x?s.x.slice(0,1):[];
 if(!extra.length&&Math.random()<.5){const o=shuf(pool.filter(p=>p!==s&&p.w));for(const p of o){const w=pick(p.w);if(!s.wa.includes(w[0])){extra=[w];break}}}
 return{t:'build',s,item:{ar:s.ar,lat:s.lat,fr:s.fr},tiles:shuf([...s.w,...extra])};
}
function order(q){const a=shuf(q.filter(x=>x.t!=='write')),w=shuf(q.filter(x=>x.t==='write'));w.forEach(x=>a.splice(Math.ceil(a.length/2)+rnd(Math.floor(a.length/2)+1),0,x));
 for(let i=1;i<a.length;i++)if(a[i].t===a[i-1].t){const j=a.findIndex((x,jj)=>jj>i&&x.t!==a[i].t&&(a[i].t!=='write'||x.t!=='write'));if(j>0)[a[i],a[j]]=[a[j],a[i]]}
 return a}
function buildSession(ui,k){
 const u=U[ui],Vv=vocabOf(u),Sx=sentsOf(u),prevV=U.slice(0,ui).flatMap(vocabOf),poolV=Vv.concat(prevV),pool=Sx.concat(allSents());
 const bld=Sx.filter(s=>s.w&&s.w.length>=2&&s.w.length<=7),q=[],add=x=>{if(x)q.push(x)},one=a=>a.length?pick(a):null;
 if(k==='lecon'){
  q.push({t:'read',u});u.q.forEach(r=>q.push(exRule(r)));
  shuf(Vv).slice(0,2).forEach(it=>q.push(exPick(it,'fr2ar',poolV)));
  add(exTF(one(Vv),poolV));
  return q;
 }
 if(k==='mots'){
  const it=shuf(Vv);
  if(it.length>=4)q.push(Math.random()<.5?{t:'pairs',items:it.slice(0,5)}:{t:'memory',items:shuf(it).slice(0,4)});
  add(exReply(u));if(u.xu)add(exReply(u));
  it.slice(0,4).forEach((x,i)=>q.push(exPick(x,i%2?'ar2fr':'fr2ar',poolV)));
  it.slice(4,6).forEach(x=>add(exTF(x,poolV)));
  shuf(Vv.filter(writable)).slice(0,2).forEach(x=>add(exWrite(x)));
  shuf(prevV).slice(0,2).forEach(x=>q.push(exPick(x,'fr2ar',prevV)));
  if(u.verbs)q.push(exConjPairs(u));
 }else if(k==='phrases'){
  shuf(bld).slice(0,2).forEach(s=>q.push(exBuild(s,pool)));
  shuf(Sx).slice(0,2).forEach(s=>add(exFill(s,pool)));
  add(exErr(one(Sx)));add(exPickS(one(Sx)));add(exTF(one(Sx),pool));
  if(u.verbs){q.push(exConj(u));add(exWriteConj(u))}
  add(Math.random()<.5?exFillW(one(Sx.filter(s=>s.w))):exWrite(one(Sx.filter(writable))||one(Vv.filter(writable))));
  if(Sx.length>=2)add(exPick(one(Sx),'ar2fr',pool));
  add(exSwap(Sx.concat(U.slice(0,ui).flatMap(sentsOf))));
  shuf(Vv).slice(0,Math.max(0,10-q.length)).forEach(x=>q.push(exPick(x,'ar2fr',poolV)));
 }else{
  shuf(Vv).slice(0,2).forEach((x,i)=>q.push(exPick(x,i?'ar2fr':'fr2ar',poolV)));
  shuf(bld).slice(0,2).forEach(s=>q.push(exBuild(s,pool)));
  add(exFill(one(Sx),pool));add(exErr(one(Sx)));add(exPickS(one(Sx)));
  if(u.verbs){q.push(exConj(u));add(exWriteConj(u))}
  q.push(exRule(pick(u.q)));
  const extra=[()=>Vv.length>=4?{t:'memory',items:shuf(Vv).slice(0,4)}:null,()=>exFillW(one(Sx.filter(s=>s.w))),()=>exSwap(Sx.concat(U.slice(0,ui).flatMap(sentsOf))),()=>u.verbs?exIntrus(ui):null,()=>exReply(u.xu?u:null),()=>Sx.length?exPick(one(Sx),'ar2fr',pool):null];
  shuf(extra).slice(0,3).forEach(f=>add(f()));
  shuf(Vv.concat(Sx).filter(writable)).slice(0,2).forEach(x=>add(exWrite(x)));
  add(exTF(one(prevV.length?prevV:Vv),poolV));
  if(Vv.length>=4)q.push({t:'pairs',items:shuf(Vv).slice(0,4)});
 }
 return addListen(order(q),Vv.concat(Sx),2);
}
function reviewSession(){
 const us=learnedUnits();if(!us.length)return null;
 const Vv=us.flatMap(vocabOf).concat(EXPR.filter(t=>st.exprSeen&&st.exprSeen[t.id]).flatMap(exprItems)),Sx=us.flatMap(sentsOf),t=today(),one=a=>a.length?pick(a):null;
 const due=shuf(Vv).sort((a,b)=>((st.cards[a.ar]?.due||0)>t)-((st.cards[b.ar]?.due||0)>t));
 const q=[],add=x=>{if(x)q.push(x)};
 due.slice(0,4).forEach((x,i)=>q.push(exPick(x,i%2?'ar2fr':'fr2ar',Vv)));
 due.slice(4,6).forEach(x=>add(exTF(x,Vv)));
 due.slice(6).filter(writable).slice(0,2).forEach(x=>add(exWrite(x)));
 shuf(Sx.filter(s=>s.w&&s.w.length>=2&&s.w.length<=7)).slice(0,1).forEach(s=>q.push(exBuild(s,Sx)));
 add(exFill(one(Sx),Sx));add(exErr(one(Sx)));
 if(Vv.length>=4)q.push(Math.random()<.5?{t:'pairs',items:shuf(Vv).slice(0,5)}:{t:'memory',items:shuf(Vv).slice(0,4)});
 {const ui=U.indexOf(us[us.length-1]);const extra=[()=>exFillW(one(Sx.filter(s=>s.w))),()=>exSwap(Sx),()=>exIntrus(ui),()=>us.some(u=>u.xu)?exReply(pick(us.filter(u=>u.xu))):null,()=>Sx.length?exPick(one(Sx),'ar2fr',Sx.concat(allSents())):null];shuf(extra).slice(0,2).forEach(f=>add(f()))}
 const vu=us.filter(u=>u.verbs);if(vu.length){const u=pick(vu);q.push(Math.random()<.5?exConj(u):exConjPairs(u));add(exWriteConj(pick(vu)))}
 return addListen(order(q),Vv.concat(Sx),3);
}

const R={};
// ═════════ ressemblances (pour des propositions qui se ressemblent) ═════════
const HAR=/[\u064B-\u0652\u0670\u0640]/g;
const bareAr=s=>String(s).replace(HAR,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[؟?،,.!«»"]/g,'').replace(/\s+/g,' ').trim();
function lev(a,b){if(a===b)return 0;if(!a.length)return b.length;if(!b.length)return a.length;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const dist=(a,b)=>{const x=bareAr(a),y=bareAr(b);return lev(x,y)/Math.max(x.length,y.length,1)};
let _fx=null,_wb=null;
function FX(){if(_fx)return _fx;_fx=new Map();for(const v of V)for(const t of ['p','r','f'])forms(v,t).forEach((f,k)=>{if(!_fx.has(f[0]))_fx.set(f[0],{v,t,k})});return _fx}
function WB(){if(_wb)return _wb;const s=new Set();allSents().forEach(x=>x.wa.forEach(w=>{w=strip(w);if(bareAr(w).length>=2)s.add(w)}));allVocab().forEach(x=>{if(!x.ar.includes(' '))s.add(strip(x.ar))});return _wb=[...s]}
function near(w,list,n){return list.filter(x=>x!==w).map(x=>[x,dist(x,w)+Math.random()*.2]).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0])}
// mots qui ressemblent à w : autres formes du même verbe, autres pronoms, sinon mots qui s'écrivent presque pareil
// « racine » grossière : sans petits mots collés (و ف ب ل ال) ni voyelles longues, pour repérer les variantes d'un même mot
const rootAr=w=>{let b=bareAr(w).replace(/ /g,'');b=b.replace(/^[وفبل]?(ال|ل)/,'').replace(/^[وفب](?=..)/,'');return b.replace(/[اوي]/g,'').replace(/[ةه]$/,'')};
function simWords(w,n){
 const r0=rootAr(w),out=[],seen=new Set([bareAr(w)]),push=x=>{const b=bareAr(x);if(b&&!seen.has(b)&&rootAr(x)!==r0){seen.add(b);out.push(x)}};
 const f=FX().get(w);
 if(f){shuf(forms(f.v,f.t).map(x=>x[0])).forEach(push);['p','r','f'].filter(t=>t!==f.t).forEach(t=>push(forms(f.v,t)[f.k][0]))}
 else if(P.includes(w))shuf(P).forEach(push);
 if(out.length<n)near(w,WB(),n*3).forEach(push);
 return out.slice(0,n);
}
// la même phrase avec un seul mot qui change
function mutate(s){
 if(!s||!s.wa)return null;const wa=s.wa,c=wa.map((w,i)=>i).filter(i=>bareAr(strip(wa[i])).length>=2);
 const pri=c.filter(i=>FX().has(strip(wa[i]))||P.includes(strip(wa[i])));
 for(const i of shuf(pri).concat(shuf(c.filter(i=>!pri.includes(i))))){
  const w=strip(wa[i]),alt=pick(simWords(w,2));if(!alt)continue;
  const nw=wa.slice();nw[i]=wa[i].replace(w,alt);return{wa:nw,i};
 }
 return null;
}
const writable=x=>x&&x.lat&&x.ar.split(' ').length<=4&&!/[(\/]/.test(x.fr+x.lat);

// ═════════ nouveaux jeux ═════════
function exPickS(s){
 if(!s||!s.wa)return null;const ms=[],seen=new Set([bareAr(s.ar)]);
 for(let t=0;t<15&&ms.length<3;t++){const m=mutate(s);if(!m)break;const ar=m.wa.join(' ');if(!seen.has(bareAr(ar))){seen.add(bareAr(ar));ms.push({ar,lat:''})}}
 if(ms.length<2)return null;const it={ar:s.ar,lat:s.lat,fr:s.fr},ch=shuf([it,...ms]);
 return{t:'pick',dir:'fr2ar',item:it,ch,a:ch.indexOf(it)};
}
function exTF(it,pool){
 if(!it)return null;const r=Math.random();
 if(it.wa&&r<.4){const m=mutate(it);if(m)return{t:'tf',show:m.wa.join(' '),fr:it.fr,a:false,item:it}}
 if(r<.7)return{t:'tf',show:it.ar,fr:it.fr,a:true,item:it};
 const o=distract(it,(pool||[]).filter(p=>!!p.wa===!!it.wa),1)[0];if(!o)return{t:'tf',show:it.ar,fr:it.fr,a:true,item:it};
 return{t:'tf',show:it.ar,fr:o.fr,a:false,item:it};
}

// ─── question ratée : on la repose plus tard, sous une autre forme ───
function retryOf(ex){
 const it=ex.item,V0=allVocab();
 if(ex.t==='pick'&&it&&it.fr&&!it.wa){
  const opts=['flip','tf'];if(writable(it))opts.push('write');const o=pick(opts);
  if(o==='tf'){const t=exTF(it,V0);if(t)return{...t,retry:true}}
  if(o==='write')return{...exWrite(it),retry:true};
  return{...exPick(it,ex.dir==='fr2ar'?'ar2fr':'fr2ar',V0),retry:true};
 }
 const r={...ex,retry:true};
 if(ex.ch&&ex.a!==undefined){const c=ex.ch[ex.a];for(let k=0;k<6;k++){r.ch=shuf(ex.ch);if(r.ch.indexOf(c)!==ex.a)break}r.a=r.ch.indexOf(c)}
 if(ex.tiles)r.tiles=shuf(ex.tiles);
 return r;
}
// ─── nouveaux jeux ───
// mot manquant à écrire soi-même
function exFillW(s){
 if(!s||!s.w)return null;const idx=s.w.map((w,i)=>i).filter(i=>bareAr(strip(s.w[i][0])).length>=2&&s.w[i][1].replace(/[^a-z0-9]/gi,'').length>=2);if(!idx.length)return null;
 const k=pick(idx),w=s.w[k],sent=s.wa.map((x,i)=>i===k?`<span class="blank">${'\u00a0'.repeat(6)}</span>`:esc(x)).join(' ');
 return{t:'write',q:`Écrivez le mot qui manque<div class="fillsent" lang="ar">${sent}</div><p class="wfr">« ${esc(s.fr)} »</p>`,item:{ar:strip(w[0]),lat:w[1].replace(/[?!.,;:]/g,''),fr:s.fr}};
}
// changer la personne d'une phrase
function exSwap(pool){
 for(const s of shuf(pool.slice())){
  if(!s||!s.wa)continue;const ws=s.wa.map(strip),pi=ws.findIndex(w=>P.includes(w));if(pi<0)continue;const k=P.indexOf(ws[pi]);
  let vi=-1,c=null;ws.forEach((w,i)=>{if(vi>=0)return;const l=CX().get(w);const m=l&&l.find(x=>['p','r','f'].includes(x.t)&&(x.k===k||forms(x.v,x.t)[k][0]===w));if(m){vi=i;c=m}});
  if(vi<0)continue;const F=forms(c.v,c.t);
  const ks=shuf([0,1,2,3,4,5,6,7].filter(x=>x!==k&&F[x][0]!==F[k][0]));if(!ks.length)continue;const k2=ks[0];
  const mk=(kp,kv)=>s.wa.map((w,i)=>i===pi?w.replace(ws[pi],P[kp]):i===vi?w.replace(ws[vi],F[kv][0]):w).join(' ');
  const good=mk(k2,k2),seen=new Set([good]),ch=[{ar:good}];
  for(const kv of shuf([k,...[0,1,2,3,4,5,6,7].filter(x=>x!==k2)])){if(ch.length>=4)break;const a=mk(k2,kv);if(!seen.has(a)){seen.add(a);ch.push({ar:a})}}
  if(ch.length<3)continue;const sh=shuf(ch);
  return{t:'swap',s,k,k2,ch:sh,a:sh.indexOf(ch[0]),item:{ar:good,fr:''}};
 }
 return null;
}
// l'intrus : trois verbes avec la même personne, un avec une autre
function exIntrus(ui){
 const vs=[...new Set(U.slice(0,ui+1).flatMap(u=>u.verbs||[]))].map(id=>VB[id]).filter(Boolean);if(vs.length<4)return null;
 const t=pick(U[ui].tense||['r','p']),k=pick(t==='p'?[0,3,5,6,7]:[0,3,5,6,7]);
 const sel=shuf(vs).slice(0,4),odd=sel[3],F=forms(odd,t),ko=pick([0,1,2,3,4,5,6,7].filter(x=>F[x][0]!==F[k][0]));
 const ch=sel.slice(0,3).map(v=>({ar:forms(v,t)[k][0],ck:k,ct:t,cv:v}));const o={ar:F[ko][0],ck:ko,ct:t,cv:odd};ch.push(o);const sh=shuf(ch);
 return{t:'intrus',k,tense:t,ch:sh,a:sh.indexOf(o),item:{ar:o.ar,fr:`${PF[ko]} · ${odd.fr} ${TNAME[t]}`},cfx:o};
}
// répondre à une phrase toute faite
const REPLY=()=>{if(REPLY._)return REPLY._;const out=[];for(const t of EXPR)for(const x of t.items){const m=(x[3]||'').match(/(?:On répond|Réponse)\s*:\s*([^\(\.,«]+)/);if(m&&/[\u0600-\u06FF]/.test(m[1]))out.push({th:t.id,said:x[0],lat:x[1],ar:m[1].trim()})}return REPLY._=out};
function exReply(u){
 const R0=REPLY(),mine=u?R0.filter(r=>'x_'+r.th===u.id):R0;if(!mine.length)return null;const r=pick(mine);
 const others=[...new Set(R0.map(x=>x.ar).filter(a=>a!==r.ar))],ch=shuf([{ar:r.ar},...shuf(others).slice(0,3).map(a=>({ar:a}))]);
 return{t:'reply',r,ch,a:ch.findIndex(c=>c.ar===r.ar),item:{ar:r.ar,fr:''}};
}
function exErr(s){const m=mutate(s);if(!m)return null;return{t:'err',s,wa:m.wa,i:m.i,item:{ar:s.ar,lat:s.lat,fr:s.fr}}}
function exWrite(it){if(!writable(it))return null;return{t:'write',q:`Écrivez en darija : « ${esc(it.fr)} »`,item:{ar:it.ar,lat:it.lat,fr:it.fr}}}
function exWriteConj(u){
 const v=VB[pick(u.verbs)],t=pick(u.tense||['r']);let k=rnd(8);if(t==='p'&&k===2)k=1;const f=forms(v,t)[k];
 return{t:'write',q:t==='b'?`Complétez avec le verbe « ${esc(v.fr)} » :${bCtx(k,v)}`:`Écrivez « ${esc(v.fr)} » ${TNAME[t]}, avec <span class="ar" lang="ar">${cpron(k)}</span> (${PF[k]})`,item:{ar:f[0],lat:f[1],fr:`${PF[k]} · ${v.fr} ${TNAME[t]}`},drop:[P[k],PL[k]],cf:{t,k,v}};
}
function exConjPairs(u){
 const v=VB[pick(u.verbs)],t=pick(u.tense||['r']),F=forms(v,t),seen=new Set(),items=[];
 for(const k of shuf([0,1,2,3,4,5,6,7])){if(items.length>=4)break;if(seen.has(F[k][0]))continue;seen.add(F[k][0]);items.push({ar:F[k][0],lat:'',html:cform(F[k][0],t,k,v),frh:`<span class="ar" lang="ar">${cpron(k)}</span> ${PF[k]}`})}
 return{t:'pairs',items,q:`« ${esc(v.fr)} » ${TNAME[t]} : reliez chaque forme à sa personne`,conj:true};
}
R.tf=(ex,b)=>{
 b.innerHTML=`<div class="qt">Vrai ou faux ?</div><div class="tfbox"><div class="ar" lang="ar">${esc(ex.show)}</div><div class="tfeq">veut dire</div><div class="tffr">« ${esc(ex.fr)} »</div></div><div class="tfb"><button class="choice" data-tf="1">Vrai</button><button class="choice" data-tf="0">Faux</button></div>`;
 b.querySelectorAll('[data-tf]').forEach(x=>x.onclick=()=>{
  if(ses.answered)return;const ok=(x.dataset.tf==='1')===ex.a;
  b.querySelectorAll('[data-tf]').forEach(y=>{y.disabled=true;if((y.dataset.tf==='1')===ex.a)y.classList.add('good')});
  if(!ok)x.classList.add('wrong');answer(ok,ex);
 });
};
R.err=(ex,b)=>{
 b.innerHTML=`<div class="qt">Un mot ne va pas : touchez-le</div><p class="tffr" style="text-align:center">« ${esc(ex.s.fr)} »</p><div class="errw">${ex.wa.map((w,i)=>`<button class="tile" data-e="${i}"><span class="ar" lang="ar">${esc(w)}</span></button>`).join('')}</div>`;
 b.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{
  if(ses.answered)return;const ok=+x.dataset.e===ex.i;
  b.querySelectorAll('[data-e]').forEach(y=>{y.disabled=true;if(+y.dataset.e===ex.i)y.classList.add('wrongw')});
  if(ok)x.classList.add('found');else x.classList.add('miss');answer(ok,ex);
 });
};
R.write=(ex,b)=>{
 ex.note='';
 b.innerHTML=`<div class="qt">${ex.q}</div><input class="wr" id="wIn" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="En lettres latines ou en arabe" aria-label="Votre réponse"><div class="whint"><button class="linkb" id="wHint">Un indice</button><span id="wH" class="note"></span></div>`;
 const inp=$('wIn');setTimeout(()=>inp.focus({preventScroll:true}),60);if(ex.auto)playKey(ex.auto);
 inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(!ses.answered)checkWrite(ex);else next()}};
 $('wHint').onclick=()=>{if(ex.cf){const ps=cparts(ex.item.ar,ex.cf.t,ex.cf.k,ex.cf.v),pre=ps.filter((p,i)=>p.c&&i<ps.findIndex(x=>!x.c)),suf=ps.slice(ps.findIndex(x=>!x.c)+1);$('wH').innerHTML=`Marque de la personne : <span class="ar" lang="ar" style="font-size:22px">${pre.length?joinParts(pre)+'ـ':''} … ${suf.length?'ـ'+joinParts(suf):''}</span>`;ex.hinted=true;return}const n=ex.item.ar.split(' ').length,l=ex.item.lat;$('wH').innerHTML=`${n} mot${n>1?'s':''} · commence par « ${esc(l.slice(0,Math.min(3,Math.ceil(l.length/3))))}… » / <span class="ar" lang="ar">${esc(ex.item.ar.split(' ')[0].slice(0,3))}…</span>`;ex.hinted=true};
};
const normLat=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[?!.,;:'"’«»\-]/g,' ').replace(/ch/g,'sh').replace(/ou/g,'u').replace(/w/g,'u').replace(/y/g,'i').replace(/dj/g,'j').replace(/5/g,'kh').replace(/7/g,'h').replace(/[32]/g,'').replace(/[9q]/g,'k').replace(/([a-z0-9])\1+/g,'$1').replace(/\s+/g,'');
const skel=s=>s.replace(/[aeiou]/g,'');
// autres façons correctes de dire la même chose (même sens en français)
const SYN={'merci':[['شُكْرًا','shukran'],['شُكْرًا بْزَّافْ','shukran bzzaf'],['بَارَكْ اللّٰهُ فِيكْ','barak llahu fik'],['اللهْ يْبَارْكْ فِيكْ','llah ybarek fik'],['اللهْ يْعْطِيكْ الصّْحَّة','llah y3tik sse77a']],"s'il te plait":[['عَافَاكْ','3afak'],['عْفَاكْ','3fak'],['اللهْ يْخَلِّيكْ','llah ykhellik']],'au revoir':[['بْسْلَامَة','bslama'],['مْعَ السّْلَامَة','m3a ssalama']],"d'accord":[['وَاخَّا','wakha'],['صَافِي','safi']]};
const frKey=f=>String(f||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\(.*?\)/g,'').replace(/[!?.…,«»]/g,'').replace(/\s+/g,' ').trim();
let SYNIDX=null;
function synOf(it){
 if(!SYNIDX){SYNIDX=new Map();const add=(k,x)=>{if(!x.lat)return;if(!SYNIDX.has(k))SYNIDX.set(k,[]);SYNIDX.get(k).push({ar:x.ar,lat:x.lat})};
  allVocab().concat(EXPR.flatMap(exprItems)).forEach(x=>add(frKey(x.fr),x));for(const k in SYN)SYN[k].forEach(([ar,lat])=>add(frKey(k),{ar,lat}))}
 return (SYNIDX.get(frKey(it.fr))||[]).filter(x=>x.ar!==it.ar);
}
function checkWrite(ex){
 let v=$('wIn').value.trim();if(!v){toast('Écrivez votre réponse, ou touchez « Je ne sais pas ».');return}
 const isAr=/[\u0600-\u06FF]/.test(v);
 if(ex.drop){const d=isAr?ex.drop[0]:ex.drop[1];if(isAr?bareAr(v).startsWith(bareAr(d)+' '):v.toLowerCase().startsWith(d+' '))v=v.slice(v.indexOf(' ')+1)}
 const g=isAr?bareAr(v).replace(/ /g,''):normLat(v);
 const test=it=>{
  const a=isAr?bareAr(it.ar).replace(/ /g,''):normLat(it.lat),d=lev(g,a),tol=a.length<=4?0:a.length<=9?1:2;
  if(d===0)return{ok:true,note:''};
  if(ex.loose&&!isAr){const d2=Math.min(d,ex.alt?lev(g,normLat(ex.alt)):99);if(d2<=Math.max(2,Math.ceil(a.length*.25)))return{ok:true,note:d2?'Accepté : quelques lettres diffèrent, regardez la bonne orthographe.':''}}
  if(d<=tol)return{ok:true,note:'Presque parfait : attention à l\'orthographe.'};
  if(!isAr&&skel(g)===skel(a)&&d<=Math.ceil(a.length*.5))return{ok:true,note:'Accepté : seules les voyelles changent.'};
  return{ok:false};
 };
 let r=test(ex.item),ok=r.ok;ex.note=r.note||'';
 if(!ok&&!ex.cf&&!ex.loose){
  for(const it of synOf(ex.item)){const r2=test(it);if(r2.ok){ok=true;ex.note=`Bonne réponse ! On peut aussi dire : ${ex.item.ar} (${ex.item.lat}).`;ex.item={...ex.item,ar:it.ar,lat:it.lat};break}}
 }
 $('wIn').disabled=true;$('wIn').classList.add(ok?'good':'wrong');answer(ok,ex);
}
// ─── défi chrono ───
function chronoQueue(){
 const us=learnedUnits().length?learnedUnits():[U[0]],Vv=us.flatMap(vocabOf),Sx=us.flatMap(sentsOf),vu=us.filter(u=>u.verbs),q=[];
 for(let i=0;i<80;i++){const r=rnd(10);let e=null;
  if(r<4)e=exPick(pick(Vv),r%2?'ar2fr':'fr2ar',Vv);
  else if(r<6)e=exTF(pick(Vv),Vv);
  else if(r<7&&Sx.length)e=exTF(pick(Sx),Sx);
  else if(r<9&&vu.length)e=exConj(pick(vu));
  else if(Sx.length)e=exPickS(pick(Sx));
  q.push(e||exPick(pick(Vv),'fr2ar',Vv))}
 return q;
}
function startChrono(){startSession(chronoQueue(),{chrono:true});ses.end=Date.now()+60000;const s=ses;s.tm=setInterval(()=>{if(ses!==s||s.done){clearInterval(s.tm);return}setBar();if(Date.now()>=s.end){clearInterval(s.tm);finish()}},200)}

// ═════════ accueil : programme du jour ═════════
function dailyHtml(ci){
 const us=learnedUnits();if(!us.length)return '';
 const t=today(),V2=us.flatMap(vocabOf),due=V2.filter(v=>st.cards[v.ar]&&st.cards[v.ar].due<=t).length,done=st.revDay===t,m=mins(t);
 const f=ci>=0?FL[ci]:null;
 return `<div class="daily"><h2>Aujourd'hui</h2>
 <div class="dl ${done?'ok':'now'}"><span class="dn">${done?IC.check:'1'}</span><div><b>Révision</b><span>${done?'Faite, bravo !':due?`${due} mot${due>1?'s':''} à revoir · 4 min`:'Ce que vous avez appris · 4 min'}</span></div><button class="btn ${done?'alt':'sun'}" data-act="rev">${done?'Encore':'Réviser'}</button></div>
 <div class="dl ${done&&f?'now':''} ${m>=st.goal?'ok':''}"><span class="dn">${m>=st.goal?IC.check:'2'}</span><div><b>${f?esc(U[f.ui].t):'Parcours terminé'}</b><span>${f?STEPS[f.k].t+' · ':''}${m} / ${st.goal} min</span></div>${f?`<button class="btn ${done?'sun':'alt'}" data-go="${ci}">Continuer</button>`:''}</div>
 <div class="dl"><span class="dn">${IC.bolt}</span><div><b>Défi chrono</b><span>60 secondes${st.chrono?` · record ${st.chrono}`:''}</span></div><button class="btn alt" data-act="chrono">Jouer</button></div>
 </div>`;
}

// ═════════ séance ═════════
let ses=null;
function startStep(i){const f=FL[i];startSession(buildSession(f.ui,STEPS[f.k].k),{i,step:STEPS[f.k],u:U[f.ui]})}
function openRead(ui){startSession([{t:'read',u:U[ui],only:true}],{readOnly:true,u:U[ui]})}
function startSession(q,meta){
 ses={q,i:0,mist:0,combo:0,right:0,meta,t0:Date.now()};
 $('ses').hidden=false;document.body.classList.add('noscroll');renderEx();
}
function closeSession(){if(curAudio)curAudio.pause();if(ses&&ses.tm)clearInterval(ses.tm);$('ses').hidden=true;document.body.classList.remove('noscroll');ses=null;renderAll();if(ui.tab==='path')scrollToCur()}
$('sesX').onclick=()=>{
 if(!ses||ses.done||ses.meta.readOnly||ses.meta.chrono||ses.i===0){closeSession();return}
 const f=$('sesFoot');f.className='ses-foot';f.innerHTML=`<div><span class="fbt" style="font-size:17px">Quitter ? Cette étape ne sera pas enregistrée.</span><div class="confirm"><button class="btn alt" id="stay">Continuer l'étape</button><button class="btn" id="quit">Quitter</button></div></div>`;
 $('stay').onclick=()=>{f.innerHTML='';renderFootFor(ses.q[ses.i])};$('quit').onclick=closeSession;
};
function setBar(){
 if(ses.meta.chrono&&!ses.done){const r=Math.max(0,ses.end-Date.now());$('sesBar').style.width=(r/600)+'%';$('sesBar').classList.toggle('late',r<10000);$('sesCombo').innerHTML=`${IC.bolt}${Math.ceil(r/1000)} s · ${ses.right}`;return}
 $('sesBar').classList.remove('late');$('sesBar').style.width=(ses.done?100:ses.i/ses.q.length*100)+'%';$('sesCombo').innerHTML=ses.combo>=3?`${IC.flame}${ses.combo}`:''}
function renderEx(){
 const ex=ses.q[ses.i];ses.answered=false;setBar();
 const b=$('sesBody');b.scrollTop=0;$('sesFoot').className='ses-foot';$('sesFoot').innerHTML='';
 R[ex.t](ex,b);renderFootFor(ex);showSay();
}
function renderFootFor(ex){
 const f=$('sesFoot');
 if(ex.t==='read')f.innerHTML=`<div><span></span><button class="btn wide" id="go">${ex.only?'Fermer':'J\'ai lu, je passe aux questions'}</button></div>`,$('go').onclick=()=>ex.only?closeSession():next();
 else if(ex.t==='write')f.innerHTML=`<div><button class="btn alt" id="idk">Je ne sais pas</button><button class="btn" id="chk">Vérifier</button></div>`,$('chk').onclick=()=>checkWrite(ex),$('idk').onclick=()=>{$('wIn').disabled=true;answer(false,ex)};
 else if(ex.t==='build')f.innerHTML=`<div><span class="note">Touchez les mots dans l'ordre (de droite à gauche).</span><button class="btn" id="chk">Vérifier</button></div>`,$('chk').onclick=()=>checkBuild(ex);
 else f.innerHTML='';
}
const PRAISE=[['مْزْيَانْ!','mzyan !'],['بْرَافُو!','bravo !'],['هَايْلْ!','hayel !'],['تْبَارْكْ اللهْ!','tbarkellah !'],['زْوِينْ!','zwin !']];
function answer(ok,ex){
 if(ses.answered)return;ses.answered=true;
 if(ok){ses.combo++;ses.right++;st.bestCombo=Math.max(st.bestCombo,ses.combo);tone('ok');if(ses.combo===5||ses.combo===10||ses.combo===20)popMsg(`${ses.combo} d'affilée !`)}
 else{ses.mist++;ses.combo=0;tone('ko');if(!ex.retry&&!['pairs','memory'].includes(ex.t)&&!ses.meta.chrono){const r=retryOf(ex);if(r)ses.q.splice(Math.min(ses.q.length,ses.i+3+rnd(3)),0,r)}}
 if(ex.item&&ex.item.fr)rateCard(ex.item.ar,ok,!!ses.meta.review);
 setBar();
 const it=ex.item||{},f=$('sesFoot');f.className='ses-foot '+(ok?'ok':'ko');
 const pr=pick(PRAISE);
 f.innerHTML=`<div><div>${ok?`<div class="fbt">${esc(pr[1])} <span class="ar" lang="ar" style="font-size:22px">${pr[0]}</span></div>`:`<div class="fbt">La bonne réponse :</div>`}${ex.note?`<div class="note" style="color:inherit">${esc(ex.note)}</div>`:''}${(!ok||ex.note||['build','fill','listen','write','err'].includes(ex.t)||(ex.t==='tf'&&!ex.a))&&it.ar?`<div class="fbans">${arwH(ex.cf?cform(it.ar,ex.cf.t,ex.cf.k,ex.cf.v):ex.t==='conj'?cform(it.ar,ex.tense,ex.k,ex.v):ex.cfx?cform(ex.cfx.ar,ex.cfx.ct,ex.cfx.ck,ex.cfx.cv):csent(it.ar,it.fr),it.lat)}${it.fr?`<div>${esc(it.fr)}</div>`:''}</div>`:''}</div><button class="btn" id="cont">Continuer</button></div>`;
 $('cont').onclick=next;$('cont').focus({preventScroll:true});
 if(ses.meta.chrono){$('cont').remove();const s0=ses;setTimeout(()=>{if(ses===s0&&!s0.done)next()},ok?450:1400);return}
 if(it.ar&&canSay(it.ar)&&!ex.listen&&ex.t!=='listen'&&(ex.t==='build'||ex.t==='fill'||ex.dir==='fr2ar'||ex.t==='conj'))speak(it.ar);
}
function rateCard(k,ok,strong){
 const c=st.cards[k];
 if(!c){if(ok)st.cards[k]={box:1,due:addDays(1)};return}
 if(!strong){if(!ok&&c.box>0)c.box=Math.max(0,c.box-1);return}
 c.box=ok?Math.min(c.box+1,5):0;c.due=ok?addDays([1,2,4,8,16,30][c.box]):today();
}
function next(){if(!ses||ses.done)return;ses.i++;if(ses.i>=ses.q.length)finish();else renderEx()}
addEventListener('keydown',e=>{if(e.key==='Enter'&&ses&&$('cont')&&!$('ses').hidden){e.preventDefault();$('cont').click()}});
function popMsg(t){const d=document.createElement('div');d.className='pop';d.textContent=t;document.body.append(d);tone('pop');setTimeout(()=>d.remove(),1300)}
function confetti(){
 const c=document.createElement('div');c.className='confetti';const cols=['#2442c4','#e9a21a','#b8441f','#0f7680','#ffffff'];
 c.innerHTML=[...Array(40)].map(()=>`<i style="left:${rnd(100)}%;background:${pick(cols)};animation-delay:${Math.random()*.6}s;animation-duration:${1.8+Math.random()*1.4}s"></i>`).join('');
 document.body.append(c);setTimeout(()=>c.remove(),3600);
}
function finish(){
 ses.done=true;setBar();
 const total=ses.right+ses.mist,acc=total?Math.round(ses.right/total*100):100,m=ses.meta;
 const stars=ses.mist===0?3:ses.mist<=2?2:1;
 let xp=m.chrono?ses.right*2:m.review?5+ses.right:10+stars*5+(ses.mist===0?5:0);
 addXp(xp);if(ses.mist===0&&!m.chrono)st.perfect++;
 let title=m.expr?`Expressions « ${m.expr.t} » : bien joué !`:m.daily?'Révision du jour terminée !':'Révision terminée !',rec=false;
 if(m.daily)st.revDay=today();
 if(m.chrono){rec=ses.right>(st.chrono||0);if(rec)st.chrono=ses.right;title=`${ses.right} bonne${ses.right>1?'s':''} réponse${ses.right>1?'s':''} en 60 secondes`}
 if(m.step){const key=m.u.id+':'+m.step.k;const was=st.steps[key]||0;st.steps[key]=Math.max(was,stars);title=m.step.k==='defi'?`Unité « ${m.u.t} » terminée !`:`Étape « ${m.step.t} » réussie !`}
 save();checkBadges();
 const dur=Math.max(1,Math.round((Date.now()-ses.t0)/60000));
 $('sesBody').innerHTML=`<div class="end">${MASCOT()}<h2>${esc(title)}</h2>${m.chrono?`<p class="rec">${rec?'Nouveau record !':`Record : ${st.chrono}`}</p>`:m.review?'':`<div class="bigstars">${[1,2,3].map(i=>IC.star.replace('<svg',`<svg class="${i<=stars?'on':''}"`)).join('')}</div>`}<div class="endk"><div><b>+${xp}</b><span>XP</span></div><div><b>${acc} %</b><span>de réussite</span></div><div><b>${m.chrono?ses.mist:dur}</b><span>${m.chrono?'erreurs':'min'}</span></div></div><p class="note">${m.chrono?(rec?'Bravo ! Rejouez demain pour battre ce score.':'Rejouez pour battre votre record.'):m.daily?'Maintenant, place à la séance du parcours !':ses.mist===0?'Sans aucune faute, bravo !':ses.mist<=2?'Presque parfait. Refaites l\'étape plus tard pour viser 3 étoiles.':'Les mots ratés reviendront dans vos révisions.'}</p></div>`;
 $('sesFoot').className='ses-foot';$('sesFoot').innerHTML=`<div><span></span><button class="btn wide" id="cont">Continuer</button></div>`;$('cont').onclick=closeSession;$('cont').focus();
 tone('end');if((!m.chrono&&stars===3)||m.step?.k==='defi'||rec)confetti();
}

// ─── rendus des exercices ───
R.read=(ex,b)=>{b.innerHTML=`<div class="read">${lessonHtml(ex.u)}</div>`};
function choicesHtml(ex,mode){const lat=ses&&ses.meta.step&&ses.meta.step.k==='lecon';return `<div class="choices neutral">${ex.ch.map((c,i)=>`<button class="choice" data-c="${i}">${mode==='fr'?esc(c.fr):arwH(c.ck!==undefined?cform(c.ar,c.ct,c.ck,c.cv||ex.v):csent(c.ar),lat?c.lat:'')}</button>`).join('')}</div>`}
function bindChoices(ex,b){
 b.querySelectorAll('[data-c]').forEach(btn=>btn.onclick=()=>{
  if(ses.answered)return;const i=+btn.dataset.c,ok=i===ex.a;
  b.querySelectorAll('[data-c]').forEach(x=>{x.disabled=true;if(+x.dataset.c===ex.a)x.classList.add('good')});b.querySelectorAll('.neutral').forEach(x=>x.classList.remove('neutral'));
  if(!ok)btn.classList.add('wrong');answer(ok,ex);
 });
}
R.pick=(ex,b)=>{
 const it=ex.item;
 b.innerHTML=ex.dir==='fr2ar'?`<div class="qt">Comment dit-on « ${esc(it.fr)} » ?</div>${choicesHtml(ex,'ar')}`
  :`<div class="qt">Que veut dire :</div><div class="prompt">${sayBtn(it.ar)}<div>${arw(it.ar,it.lat)}</div></div>${choicesHtml(ex,'fr')}`;
 bindChoices(ex,b);
 if(ex.dir==='ar2fr'&&canSay(it.ar))speak(it.ar);
};
R.rule=(ex,b)=>{b.innerHTML=`<div class="qt">${esc(ex.q)}</div>${choicesHtml(ex,'ar')}`;bindChoices(ex,b)};
R.conj=(ex,b)=>{
 if(ex.tense==='b'){b.innerHTML=`<div class="qt">Complétez avec le verbe « ${esc(ex.v.fr)} » :</div>${bCtx(ex.k,ex.v)}${choicesHtml(ex,'ar')}`;bindChoices(ex,b);return}
 b.innerHTML=`<div class="qt">Conjuguez « ${esc(ex.v.fr)} » <span class="ar" lang="ar" style="font-size:24px">(${esc(ex.v.p[3])})</span> ${TNAME[ex.tense]}</div><div class="prompt"><div>${arwH(cpron(ex.k),PL[ex.k])}<div>${PF[ex.k]}</div></div></div>${choicesHtml(ex,'ar')}`;
 bindChoices(ex,b);
};
R.fill=(ex,b)=>{
 const s=ex.s,words=s.wa.map((w,i)=>i===ex.k?`<span class="blank">${'\u00a0'.repeat(6)}</span>${esc(w.replace(strip(w),''))}`:esc(w)).join(' ');
 b.innerHTML=`<div class="qt">Complétez la phrase</div><div class="fillsent" lang="ar">${words}</div><p style="text-align:center">${esc(s.fr)}</p>${choicesHtml(ex,'ar')}`;
 bindChoices(ex,b);
};
R.build=(ex,b)=>{
 ex.placed=[];
 b.innerHTML=`${ex.listen?`<div class="qt">Écoutez et reconstruisez la phrase</div>${playBox(ex.s.ar)}`:`<div class="qt">Traduisez : « ${esc(ex.s.fr)} »</div>`}<div class="slot" id="bSlot" aria-label="Votre phrase"></div><div class="pool" id="bPool"></div>`;
 const draw=()=>{
  $('bSlot').innerHTML=ex.placed.map((t,j)=>`<button class="tile" data-p="${j}">${arw(ex.tiles[t][0],ex.tiles[t][1],'span')}</button>`).join('');
  $('bPool').innerHTML=ex.tiles.map((t,j)=>`<button class="tile ${ex.placed.includes(j)?'used':''}" data-t="${j}">${arw(t[0],t[1],'span')}</button>`).join('');
 };
 draw();
 $('bPool').onclick=e=>{const t=e.target.closest('[data-t]');if(!t||ses.answered||ex.placed.includes(+t.dataset.t))return;ex.placed.push(+t.dataset.t);draw()};
 $('bSlot').onclick=e=>{const t=e.target.closest('[data-p]');if(!t||ses.answered)return;ex.placed.splice(+t.dataset.p,1);draw()};
 if(ex.listen)playKey(ex.s.ar);
};
function checkBuild(ex){
 if(!ex.placed.length){toast('Touchez des mots pour construire la phrase.');return}
 answer(ex.placed.map(j=>ex.tiles[j][0]).join(' ')===ex.s.wa.join(' '),ex);
}

R.swap=(ex,b)=>{b.innerHTML=`<div class="qt">Remplacez ${cpron(ex.k)} par ${cpron(ex.k2)} : quelle est la bonne phrase ?</div><div class="prompt"><div class="ar" lang="ar">${csent(ex.s.ar)}</div></div><p class="wfr">« ${esc(ex.s.fr)} »</p>${choicesHtml(ex,'ar')}`;bindChoices(ex,b)};
R.intrus=(ex,b)=>{b.innerHTML=`<div class="qt">L'intrus : trois verbes sont conjugués avec ${cpron(ex.k)} ${TNAME[ex.tense]}. Lequel ne l'est pas ?</div>${choicesHtml(ex,'ar')}`;bindChoices(ex,b)};
R.reply=(ex,b)=>{b.innerHTML=`<div class="qt">On vous dit :</div><div class="said"><div class="ar" lang="ar">${esc(ex.r.said)}</div><div class="lat">${esc(ex.r.lat)}</div></div><div class="qt">Que répondez-vous ?</div>${choicesHtml(ex,'ar')}`;bindChoices(ex,b)};
R.memory=(ex,b)=>{
 const cards=shuf(ex.items.flatMap((x,i)=>[{i,ar:x.ar},{i,fr:x.fr}]));let open=[],found=0,tries=0;
 b.innerHTML=`<div class="qt">Jeu de mémoire</div><p class="wfr">Retournez deux cartes : un mot en darija et sa traduction.</p><div class="mem">${cards.map((c,j)=>`<button class="mc" data-m="${j}"><span class="mf">${c.ar?`<span class="ar" lang="ar">${esc(c.ar)}</span>`:esc(c.fr)}</span></button>`).join('')}</div>`;
 b.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{
  if(ses.answered||x.classList.contains('up')||open.length>=2)return;
  x.classList.add('up');open.push(x);
  if(open.length<2)return;tries++;const [a,c]=open.map(o=>cards[+o.dataset.m]);
  if(a.i===c.i){open.forEach(o=>o.classList.add('good'));open=[];found++;tone('pop');if(found===ex.items.length)setTimeout(()=>answer(true,ex),450)}
  else setTimeout(()=>{open.forEach(o=>o.classList.remove('up'));open=[]},1000);
 });
};
R.pairs=(ex,b)=>{
 const L=shuf(ex.items),Rr=shuf(ex.items);let sel=null,left=ex.items.length,miss=0;
 b.innerHTML=`<div class="qt">${ex.q||'Reliez les paires'}</div><div class="pairs"><div class="col">${L.map(x=>`<button class="choice neutral" data-l="${esc(x.ar)}">${x.html?arwH(x.html,x.lat):arw(x.ar,x.lat)}</button>`).join('')}</div><div class="col">${Rr.map(x=>`<button class="choice" data-r="${esc(x.ar)}">${x.frh||esc(x.fr)}</button>`).join('')}</div></div>`;
 b.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
  if(btn.classList.contains('gone')||ses.answered)return;
  const side=btn.dataset.l!==undefined?'l':'r';
  if(!sel||sel.side===side){if(sel)sel.btn.classList.remove('sel');sel={side,btn,k:btn.dataset[side]};btn.classList.add('sel');if(side==='l'&&canSay(sel.k))speak(sel.k);return}
  const ok=sel.k===btn.dataset[side];
  if(ok){[sel.btn,btn].forEach(x=>{x.classList.remove('sel');x.classList.add('good');x.classList.remove('neutral');setTimeout(()=>{x.classList.add('gone');x.disabled=true},900)});left--;tone('pop');
   if(left===0){const ok2=miss===0;setTimeout(()=>{if(!ok2){ses.answered=true;ses.mist+=0;ses.combo=0;const f=$('sesFoot');f.className='ses-foot ok';f.innerHTML=`<div><div class="fbt">Toutes les paires sont trouvées.</div><button class="btn" id="cont">Continuer</button></div>`;$('cont').onclick=next;$('cont').focus();setBar()}else answer(true,ex)},300)}}
  else{miss++;ses.mist++;ses.combo=0;tone('ko');[sel.btn,btn].forEach(x=>{x.classList.remove('sel');x.classList.add('shake','wrong');setTimeout(()=>x.classList.remove('shake','wrong'),450)});setBar()}
  sel=null;
 });
};

const IN_CLAUDE=!!window.claude?.use;

// ═════════ suivi ═════════
const JR=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
function renderSuivi(){
 const lv=level(st.xp);$('sLvl').textContent=lv.l;$('sLvlBar').style.width=(lv.cur/lv.need*100)+'%';$('sLvlTxt').textContent=`${st.xp} XP · encore ${lv.need-lv.cur} pour le niveau ${lv.l+1}`;
 const sk=streak(),b=best();$('sStreak').textContent=sk+(sk>1?' jours':' jour');$('sBest').textContent=b?`Record : ${b} jour${b>1?'s':''}`:'Atteignez l\'objectif du jour pour lancer une série';
 const t=mins(today()),g=st.goal;$('sToday').textContent=t+' min';$('sBar').style.width=Math.min(100,t/g*100)+'%';$('sBar').classList.toggle('full',t>=g);$('sLeft').textContent=t>=g?'Objectif atteint, bravo !':`Encore ${g-t} min pour l'objectif`;
 const g2=globalPct(),ci2=curIdx(),cl=ci2>=0?lvlOf(FL[ci2].ui):LEVELS.length-1,L=lvlStats(cl);$('sPath').textContent=Math.round(g2)+' %';$('sPathBar').style.width=g2+'%';$('sPathTxt').innerHTML=`vers « bien parler » (4 niveaux)<br>Niveau ${cl+1} · ${esc(LEVELS[cl].t)} : ${Math.round(L.dn/L.tot*100)} %`;
 const days=[...Array(7)].map((_,i)=>dayN(6-i)),vals=days.map(d=>mins(dkey(d))),top=Math.max(g*1.3,...vals);
 $('sChart').innerHTML=`<div class="goal" style="bottom:calc(${g/top} * (100% - 84px) + 22px)"><span>objectif ${g} min</span></div>`+days.map((d,i)=>`<div class="day ${i===6?'today':''}"><em>${vals[i]||''}</em><i class="${vals[i]>=g?'ok':''}" style="height:calc(${vals[i]/top} * (100% - 64px))"></i><small>${i===6?'auj.':JR[d.getDay()]}</small></div>`).join('');
 $('goalChips').innerHTML=[10,15,20,30,45].map(m=>`<button class="chip" data-goal="${m}" aria-pressed="${m===g}">${m} min</button>`).join('');
 $('optLat').checked=st.lat!==false;$('optSnd').checked=st.sound!==false;
}
$('goalChips').onclick=e=>{const b=e.target.closest('[data-goal]');if(b){st.goal=+b.dataset.goal;save();renderSuivi();renderHead()}};
document.addEventListener('click',e=>{
 if(st.lat!==false||e.target.closest('button'))return;const a=e.target.closest('.ar');if(!a)return;
 let l=a.nextElementSibling;if(!l||!l.classList.contains('lat'))l=a.parentElement&&a.parentElement.querySelector(':scope > .lat');
 if(l)l.classList.toggle('show');
});
$('optLat').onchange=e=>{st.lat=e.target.checked;document.body.classList.toggle('nolat',!st.lat);save()};
$('optSnd').onchange=e=>{st.sound=e.target.checked;save()};

// ─── compteur de temps ───
let lastAct=Date.now(),tick=Date.now(),unsaved=0;
for(const ev of ['pointerdown','keydown','scroll','touchstart'])addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true});
setInterval(()=>{
 const now=Date.now(),dt=Math.min(10,(now-tick)/1000);tick=now;
 if(document.visibilityState!=='visible'||now-lastAct>120000)return;
 const k=today(),before=st.time[k]||0;st.time[k]=before+dt;unsaved+=dt;
 if(before<st.goal*60&&st.time[k]>=st.goal*60){toast(`Objectif du jour atteint ! ${streak()} jour${streak()>1?'s':''} d'affilée.`);tone('end');checkBadges()}
 if(unsaved>=30){unsaved=0;save()}
 renderHead();if(ui.tab==='suivi')renderSuivi();
},1000);
addEventListener('visibilitychange',()=>{tick=Date.now();if(document.visibilityState==='hidden'){unsaved=0;save()}});

// ═════════ écoute : exercices avec de vrais enregistrements ═════════
function itemByAr(){const m=new Map();for(const x of allVocab().concat(allSents()))if(!m.has(x.ar))m.set(x.ar,x);return m}
function exListen(it,pool){
 if(it.w&&it.w.length>=2&&it.w.length<=6&&Math.random()<.5)return{...exBuild(it,pool.filter(p=>p.wa)),listen:true};
 if(Math.random()<.5){const e=exPick(it,'ar2fr',pool);return{...e,t:'listen',m:'fr'}}
 const e=exPick(it,'fr2ar',pool);return{...e,t:'listen',m:'ar'};
}
function addListen(q,items,n=2){
 for(let i=0;i<(n>2?3:2);i++){const e=exEcoute();if(e)q.splice(2+rnd(Math.max(1,q.length-2)),0,e)}
 const rec=shuf(items.filter(x=>AUD.keys.has(x.ar)||voixOf(x.ar))).slice(0,n);
 if(!rec.length)return q;
 const pool=items.concat(allVocab());
 for(const it of rec){const e=exListen(it,pool);q.splice(1+rnd(q.length),0,e)}
 return q;
}
// ─── écoute de vraies phrases (voix marocaines) ───
function ecItem(e){const wa=e[0].split(' '),wl=e[1].split(' ');return{ar:e[0],lat:e[1],fr:e[2],alt:e[3],wa,w:wa.length===wl.length?wa.map((a,i)=>[a,wl[i]]):null}}
function exEcoute(){
 if(typeof ECOUTE==='undefined'||!ECOUTE.length)return null;
 st.ecSeen=st.ecSeen||{};const c=x=>st.ecSeen[x[0]]||0;
 const pool=shuf(ECOUTE).sort((a,b)=>c(a)-c(b)),it=ecItem(pool[0]);st.ecSeen[it.ar]=c(pool[0])+1;
 const r=Math.random(),item={ar:it.ar,lat:it.lat,fr:it.fr};
 if(r<.3&&it.w&&it.w.length>=2&&it.w.length<=6){
  const o=ecItem(pick(ECOUTE.filter(x=>x[0]!==it.ar)));const ex=o.w?o.w.filter(w=>!it.wa.includes(w[0])).slice(0,1):[];
  return{t:'build',listen:true,real:1,s:{ar:it.ar,lat:it.lat,fr:it.fr,wa:it.wa,w:it.w},item,tiles:shuf([...it.w,...ex])};
 }
 if(r<.6)return{t:'write',real:1,loose:1,q:`Écoutez et écrivez ce que vous entendez :${playBox(it.ar)}`,auto:it.ar,item,alt:it.alt};
 const frW0=frW(it.fr),others=shuf(ECOUTE.filter(x=>x[0]!==it.ar&&![...frW(x[2])].some(w=>frW0.has(w)))).slice(0,3).map(x=>({ar:x[0],lat:x[1],fr:x[2]}));
 const ch=shuf([item,...others]);return{t:'listen',m:'fr',real:1,ch,a:ch.indexOf(item),item};
}
function listenSession(){
 const items=[...itemByAr().values()].filter(it=>AUD.keys.has(it.ar)||voixOf(it.ar));
 const q=shuf(items).slice(0,4).map(it=>exListen(it,items.concat(allVocab())));
 for(let i=0;i<6;i++){const e=exEcoute();if(e)q.push(e)}
 return order(q);
}
const playBox=k=>`<div class="listen"><button class="play" data-play="${esc(k)}" aria-label="Écouter">${IC.spk}</button><button class="slow" data-play="${esc(k)}" data-rate=".7" aria-label="Écouter lentement">Lentement</button></div>`;
R.listen=(ex,b)=>{
 const it=ex.item;
 b.innerHTML=`<div class="qt">${ex.m==='fr'?'Écoutez : que veut dire cette phrase ?':'Écoutez : qu\'avez-vous entendu ?'}</div>${playBox(it.ar)}${choicesHtml(ex,ex.m==='fr'?'fr':'ar')}`;
 bindChoices(ex,b);playKey(it.ar);
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(b)playKey(b.dataset.play,+(b.dataset.rate||1))});

// ═════════ studio d'enregistrement ═════════
let stu=null;
function studioItems(u){const seen=new Set();return vocabOf(u).concat(sentsOf(u)).filter(x=>!seen.has(x.ar)&&seen.add(x.ar))}
function openStudio(){
 const ci=curIdx();stu={ui:ci>=0?FL[ci].ui:0,i:0,state:'idle',stream:null,rec:null};
 const its=studioItems(U[stu.ui]);const f=its.findIndex(x=>!AUD.keys.has(x.ar));stu.i=f>=0?f:0;
 $('studio').hidden=false;document.body.classList.add('noscroll');renderStudio();
}
function closeStudio(){
 if(stu){try{stu.rec&&stu.rec.state!=='inactive'&&stu.rec.stop()}catch(e){}if(stu.stream)stu.stream.getTracks().forEach(t=>t.stop())}
 stu=null;$('studio').hidden=true;document.body.classList.remove('noscroll');renderAll();
}
$('stuX').onclick=closeStudio;
function renderStudio(){
 const u=U[stu.ui],its=studioItems(u),it=its[stu.i],has=AUD.keys.has(it.ar),done=its.filter(x=>AUD.keys.has(x.ar)).length;
 $('stuCount').textContent=`${AUD.keys.size} enregistrement${AUD.keys.size>1?'s':''}`;
 const rec=stu.state==='rec';
 $('stuBody').innerHTML=`
 <details class="tip" ${AUD.keys.size?'':'open'}><summary><strong>Pour la personne qui enregistre</strong></summary>
 <p class="ar" lang="ar" style="font-size:22px;line-height:1.8">عَافَاكْ، قْرَا كُلّْ كْلْمَة وْكُلّْ جُمْلَة بْالدَّارِجَة بْحَالْ مَا كَتْهْدَرْ عَادِي، مَاشِي بْالْفُصْحَى. بْرْكْ عْلَى « سَجّْلْ »، قْرَا، وْمْنْ بْعْدْ بْرْكْ عْلَى « حْبْسْ ». شُكْرًا!</p>
 <p>Merci de lire chaque mot et chaque phrase en darija, comme vous parlez normalement, pas en arabe classique. Si l'écriture vous semble un peu étrange, dites-le simplement comme on le dit vraiment. Appuyez sur « Enregistrer », lisez, puis sur « Arrêter ». Un endroit calme, c'est mieux.</p></details>
 <label class="note" for="stuUnit">Unité</label>
 <select id="stuUnit" class="sel">${U.map((x,i)=>{const t=studioItems(x),d=t.filter(y=>AUD.keys.has(y.ar)).length;return`<option value="${i}" ${i===stu.ui?'selected':''}>${i+1}. ${esc(x.t)} (${d}/${t.length})</option>`}).join('')}</select>
 <div class="stucard">
  <p class="note">${stu.i+1} sur ${its.length} · ${done} enregistré${done>1?'s':''} dans cette unité</p>
  <div class="ar stuar" lang="ar">${esc(it.ar)}</div><div class="lat">${esc(it.lat)}</div><div class="stufr">${esc(it.fr)}</div>
  <div class="sturow">
   <button class="recb ${rec?'on':''}" id="stuRec"><span class="dot"></span>${rec?'Arrêter':has?'Refaire':'Enregistrer'}</button>
   ${has&&!rec?`<button class="btn alt" data-play="${esc(it.ar)}">${IC.spk} Écouter</button>`:''}
  </div>
  <p class="note" id="stuMsg">${rec?'Enregistrement en cours… <b id="stuT">0</b> s':has?'Enregistré. Vous pouvez écouter, refaire ou passer au suivant.':''}</p>
  <div class="row" style="justify-content:space-between">
   <button class="btn alt" id="stuPrev" ${stu.i?'':'disabled'}>Précédent</button>
   <button class="btn" id="stuNext">${stu.i<its.length-1?'Suivant':'Unité suivante'}</button>
  </div>
  <div class="row" style="margin-top:12px;justify-content:center">
   <label class="linkb">Importer un fichier audio<input type="file" accept="audio/*" id="stuFile" hidden></label>
   ${has&&!rec?'<button class="linkb" id="stuDel">Supprimer</button>':''}
  </div>
 </div>
 <h3>Dans cette unité</h3>
 <div class="stulist">${its.map((x,i)=>`<button class="${i===stu.i?'cur':''}" data-si="${i}"><span class="ck ${AUD.keys.has(x.ar)?'on':''}">${AUD.keys.has(x.ar)?'✓':''}</span><span class="ar" lang="ar">${esc(x.ar)}</span><span class="note">${esc(x.fr)}</span></button>`).join('')}</div>
 <div class="card2" style="margin-top:22px"><h3 style="margin-top:0">Sauvegarde</h3>
 <p class="note">Les enregistrements sont gardés sur ce téléphone. Faites une sauvegarde de temps en temps (un fichier que vous pouvez garder ou envoyer), pour ne pas les perdre si vous changez de téléphone.</p>
 <div class="row"><button class="btn alt" id="stuExp" ${AUD.keys.size?'':'disabled'}>Sauvegarder dans un fichier</button><label class="btn alt">Restaurer une sauvegarde<input type="file" accept=".json,application/json" id="stuImp" hidden></label></div>
 <p class="note" id="stuBk"></p></div>`;
 $('stuUnit').onchange=e=>{stopRec();stu.ui=+e.target.value;stu.i=0;renderStudio()};
 $('stuRec').onclick=()=>stu.state==='rec'?stopRec():startRec(it.ar);
 $('stuPrev').onclick=()=>{stopRec();stu.i--;renderStudio()};
 $('stuNext').onclick=()=>{stopRec();if(stu.i<its.length-1)stu.i++;else{stu.ui=(stu.ui+1)%U.length;stu.i=0}renderStudio();$('stuBody').scrollTop=0};
 $('stuBody').querySelectorAll('[data-si]').forEach(b=>b.onclick=()=>{stopRec();stu.i=+b.dataset.si;renderStudio();$('stuBody').scrollTop=0});
 $('stuFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;await audPut(it.ar,f);AUD.keys.add(it.ar);toast('Fichier ajouté.');renderStudio()};
 const del=$('stuDel');if(del)del.onclick=async()=>{await audDel(it.ar);AUD.keys.delete(it.ar);renderStudio()};
 $('stuExp').onclick=exportAud;
 $('stuImp').onchange=e=>{const f=e.target.files[0];if(f)importAud(f)};
}
async function startRec(key){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){$('stuMsg').textContent="Ce navigateur ne permet pas d'enregistrer. Ouvrez l'appli installée sur le téléphone, ou importez un fichier audio.";return}
 try{stu.stream=stu.stream||await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}
 catch(e){$('stuMsg').textContent=IN_CLAUDE?"Le micro n'est pas disponible dans la version claude.ai. Utilisez l'appli installée sur votre téléphone.":"Le micro a été refusé. Autorisez le micro pour cette appli dans les réglages du téléphone, puis réessayez.";return}
 const mt=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));
 const r=new MediaRecorder(stu.stream,mt?{mimeType:mt}:undefined),ch=[];
 r.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
 r.onstop=async()=>{clearInterval(stu.tm);const blob=new Blob(ch,{type:r.mimeType||mt||'audio/webm'});if(blob.size>1500){await audPut(key,blob);AUD.keys.add(key)}if(!stu)return;stu.state='idle';renderStudio();if(AUD.keys.has(key))playKey(key)};
 r.start();stu.rec=r;stu.state='rec';stu.t0=Date.now();renderStudio();
 stu.tm=setInterval(()=>{const s=Math.round((Date.now()-stu.t0)/1000);const t=$('stuT');if(t)t.textContent=s;if(s>=20)stopRec()},250);
}
function stopRec(){if(stu&&stu.rec&&stu.rec.state==='recording'){stu.rec.stop()}}
const b2a=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]||'');f.readAsDataURL(b)});
async function exportAud(){
 const items=[];for(const k of AUD.keys){const b=await audGet(k);if(b)items.push({k,t:b.type,d:await b2a(b)})}
 const blob=new Blob([JSON.stringify({app:'darija',v:1,items})],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='darija-enregistrements.json';document.body.append(a);a.click();a.remove();
 $('stuBk').textContent=`Sauvegarde de ${items.length} enregistrement${items.length>1?'s':''} créée. Gardez ce fichier précieusement.`;
}
async function importAud(file){
 try{const j=JSON.parse(await file.text());if(j.app!=='darija'||!Array.isArray(j.items))throw 0;let n=0;
  for(const it of j.items){if(typeof it.k!=='string'||typeof it.d!=='string')continue;const bin=atob(it.d),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);await audPut(it.k,new Blob([u8],{type:String(it.t||'audio/mp4')}));AUD.keys.add(it.k);n++}
  toast(`${n} enregistrement${n>1?'s':''} restauré${n>1?'s':''}.`);renderStudio();
 }catch(e){toast("Ce fichier n'est pas une sauvegarde de l'appli.")}
}
function renderEcoute(){
 const n=AUD.keys.size;
 const nv=typeof VOIX!=='undefined'?Object.keys(VOIX).length:0;
 $('ecoute').innerHTML=`<h2>Écoute</h2><p class="note">${nv} mots et phrases enregistrés par de vrais Marocains, dont ${typeof ECOUTE!=='undefined'?ECOUTE.length:0} phrases de la vie de tous les jours. Ils apparaissent aussi dans vos leçons et vos révisions.${n?` Plus ${n} enregistrement${n>1?'s':''} à vous.`:''}</p>
 <div class="row"><button class="btn" id="lisGo">S'entraîner à l'écoute</button><button class="btn alt" id="stuOpen">Ouvrir le studio</button></div>`;
 $('stuOpen').onclick=openStudio;
 $('lisGo').onclick=()=>{const q=listenSession();if(q)startSession(q,{review:true})};
}

// ═════════ général ═════════
function tab(t){
 if(!['suivi','lecons'].includes(t))t='path';ui.tab=t;
 ['path','lecons','suivi'].forEach(x=>$('v-'+x).hidden=x!==t);
 document.querySelectorAll('[data-nav]').forEach(b=>b.setAttribute('aria-current',b.dataset.nav===t?'page':'false'));
 if(t==='suivi'){renderSuivi();renderEcoute()}
 if(t==='lecons')renderLecons();
 scrollTo(0,0);showSay();
}
document.querySelector('.bnav').onclick=e=>{const b=e.target.closest('[data-nav]');if(b)tab(b.dataset.nav)};
// envoi du pourcentage du parcours à l'appli « Mes objectifs », seulement quand elle affiche celle-ci
let pont=null;
function envoi(){if(pont&&pont.emit&&docRef)try{pont.emit({objectifs:{darija:globalPct()}})}catch(e){}}
function renderAll(){envoi();renderHead();renderPath();if(ui.tab==='suivi'){renderSuivi();renderEcoute()}if(ui.tab==='lecons')renderLecons();document.body.classList.toggle('nolat',st.lat===false);showSay()}
function start(d){
 if(d&&d.ui)ui={...ui,...d.ui};
 renderAll();tab(ui.tab);checkBadges();
 window.claude?.hot?.snapshot?.(()=>({ui}));
}
(async()=>{try{AUD.db=await idbOpen();const ks=await idbReq('readonly',o=>o.getAllKeys());(ks||[]).forEach(k=>AUD.keys.add(k));if(AUD.keys.size){showSay();if(ui.tab==='suivi')renderEcoute();renderPath()}}catch(e){}})();
window.__app={get st(){return st},get ses(){return ses},R};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});

// ═════════ capacités ═════════
(async()=>{
 if(!IN_CLAUDE){if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});return}
 claude.use('tts').then(t=>{if(t){tts=t;showSay()}}).catch(()=>{});
 claude.use('embed').then(e=>{pont=e;envoi()}).catch(()=>{});
 try{
  const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;
  const id=await u.id();if(!id)return;
  const ref=d.doc('data/users/'+id+'/progress'),snap=await ref.get();
  if(snap.exists){
   const r=snap.data(),mx=(a,b)=>{const m={...(a||{})};for(const k in b)m[k]=Math.max(m[k]||0,b[k]);return m};
   const steps=mx(r.steps,st.steps);if(r.done)for(const id2 in r.done)if(!steps[id2+':lecon']&&U.some(x=>x.id===id2))steps[id2+':lecon']=1;
   st={...DEF,...st,steps,time:mx(r.time,st.time),xpDay:mx(r.xpDay,st.xpDay),xp:Math.max(r.xp||0,st.xp),cards:{...(r.cards||{}),...st.cards},badges:{...(r.badges||{}),...st.badges},
    mine:r.mine&&r.mine.length>st.mine.length?[...r.mine]:st.mine,lat:st.lat!==false,latV2:1,goal:st.goal!==20?st.goal:(r.goal||20),sound:st.sound,
    bestCombo:Math.max(r.bestCombo||0,st.bestCombo),perfect:Math.max(r.perfect||0,st.perfect),profUses:Math.max(r.profUses||0,st.profUses)};
   try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
   if(!ses)renderAll();
  }
  docRef=ref;save();envoi();
 }catch(e){}
})();
}
