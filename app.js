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
 spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/></svg>'
};
// mascotte : un verre de thé à la menthe
const MASCOT=(mood='happy')=>`<svg class="mascot" viewBox="0 0 120 140" aria-hidden="true"><path d="M60 6c-8 6-4 12 0 16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/><path d="M28 34h64l-8 88a10 10 0 0 1-10 9H46a10 10 0 0 1-10-9z" fill="#d9f2ff" fill-opacity=".9"/><path d="M33 58h54l-6 63a8 8 0 0 1-8 7H47a8 8 0 0 1-8-7z" fill="#e9a21a"/><path d="M28 34h64l-2 14H30z" fill="#e9a21a" opacity=".9"/><path d="M30 40c10 6 50 6 60 0" fill="none" stroke="#b07810" stroke-width="3"/><path d="M78 22c8-8 18-6 20 2-8 4-14 4-20-2z" fill="#3aa05a"/><path d="M70 26c2-10 12-14 18-8-4 7-10 10-18 8z" fill="#2f8a4b"/><circle cx="50" cy="82" r="5" fill="#141a33"/><circle cx="72" cy="82" r="5" fill="#141a33"/><circle cx="52" cy="80" r="1.6" fill="#fff"/><circle cx="74" cy="80" r="1.6" fill="#fff"/>${mood==='happy'?'<path d="M50 96c6 8 16 8 22 0" fill="none" stroke="#141a33" stroke-width="4" stroke-linecap="round"/>':'<path d="M51 100c6-5 14-5 20 0" fill="none" stroke="#141a33" stroke-width="4" stroke-linecap="round"/>'}<circle cx="42" cy="92" r="5" fill="#ff8a7a" opacity=".6"/><circle cx="80" cy="92" r="5" fill="#ff8a7a" opacity=".6"/></svg>`;

// ═════════ état ═════════
const KEY='darija-v1';
const DEF={steps:{},xp:0,xpDay:{},cards:{},mine:[],lat:true,time:{},goal:20,badges:{},sound:true,bestCombo:0,perfect:0,profUses:0};
let st={...DEF};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st={...DEF,...s}}catch(e){}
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
 if(!b){if(tts)speak(k,true);return}
 if(curAudio){curAudio.pause();URL.revokeObjectURL(curAudio.src)}
 const a=new Audio(URL.createObjectURL(b));a.playbackRate=rate;a.preservesPitch=true;curAudio=a;try{await a.play()}catch(e){}
}
const canSay=ar=>!!tts||AUD.keys.has(ar);

// ═════════ voix et sons ═════════
let tts=null;
const sayBtn=ar=>`<button class="say" data-say="${esc(ar)}" aria-label="Écouter" ${canSay(ar)?'':'hidden'}>${IC.spk}</button>`;
const arw=(a,l,tag='div')=>`<${tag} class="ar" lang="ar">${esc(a)}</${tag}>${l?`<div class="lat">${esc(l)}</div>`:''}`;
function speak(t,noRec){
 if(!noRec&&AUD.keys.has(t)){playKey(t);return}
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
 ['prof','Curieux','Poser 5 questions au Prof',()=>st.profUses>=5,'#0f7680']
];
const medal=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 4h10l6 18H26zM34 4h10l-6 18h-10z" fill="${c}" opacity=".55"/><circle cx="32" cy="40" r="20" fill="${c}"/><circle cx="32" cy="40" r="14" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><path d="M32 30l3 6.2 6.8.8-5 4.7 1.3 6.8L32 45.2l-6.1 3.3 1.3-6.8-5-4.7 6.8-.8z" fill="#fff"/></svg>`;
function checkBadges(){
 const got=[];for(const b of BADGES)if(!st.badges[b[0]]&&b[3]()){st.badges[b[0]]=today();got.push(b[1])}
 if(got.length){save();setTimeout(()=>{toast('Nouveau badge : '+got.join(', '));tone('pop')},600)}
 return got;
}

// ═════════ en-tête ═════════
function renderHead(){
 const t=mins(today()),pc=Math.min(1,t/st.goal);
 $('hStreak').textContent=streak();$('hXp').textContent=st.xp;$('hMin').textContent=t;
 $('hRing').setAttribute('stroke-dashoffset',String(94.2*(1-pc)));
}
$('hStreakB').onclick=$('hXpB').onclick=$('hMinB').onclick=()=>tab('suivi');

// ═════════ parcours ═════════
const starsHtml=n=>`<div class="stars">${[1,2,3].map(i=>`<span class="${i<=n?'':'off'}">${IC.star}</span>`).join('')}</div>`;
function renderPath(){
 const ci=curIdx();let h='';
 if(ci>=0){const f=FL[ci],u=U[f.ui];
  h+=`<div class="hero">${MASCOT()}<div><p>Unité ${f.ui+1} · ${esc(SECTIONS[u.s].t)}</p><b class="t">${esc(u.t)} — ${STEPS[f.k].t}</b><button class="btn sun" data-go="${ci}">${Object.keys(st.steps).length?'Continuer':'Commencer'}</button></div></div>`}
 else h+=`<div class="hero">${MASCOT()}<div><b class="t">Parcours terminé, mabrouk !</b><p>Refaites les étapes pour gagner des étoiles, et révisez chaque jour.</p></div></div>`;
 let s=-1;
 U.forEach((u,uidx)=>{
  if(u.s!==s){s=u.s;const us=U.map((x,i)=>i).filter(i=>U[i].s===s),tot=us.length*4,dn=FL.filter((f,i)=>us.includes(f.ui)&&isDone(i)).length;
   h+=`<div class="sect" style="background:${SECTIONS[s].c}"><b>Section ${s+1} · ${esc(SECTIONS[s].t)}</b><span>${dn} / ${tot} étapes</span></div>`}
  h+=`<div class="unit"><small>Unité ${uidx+1}</small><b>${esc(u.t)}</b>${st.steps[u.id+':lecon']?`<button class="rev" data-read="${uidx}">Revoir la leçon</button>`:''}</div><div class="nodes">`;
  STEPS.forEach((stp,k)=>{
   const i=uidx*4+k,done=isDone(i),cur=i===ci,un=unlocked(i),x=Math.round(Math.sin(i*0.85)*72);
   const cls=cur?'cur':done?'done':un?'done':'lock';
   h+=`<div class="nw" style="--x:${x}px">${cur?`<span class="bubble">${Object.keys(st.steps).length?'À vous !':'Commencer'}</span>`:''}<button class="node ${cls}" style="--c:${SECTIONS[u.s].c}" data-go="${i}" aria-label="${esc(u.t)} : ${stp.t}${done?' (terminé)':un?'':' (verrouillé)'}">${IC[un||done?stp.ic:'lock']}</button><span class="nlab">${stp.t}</span>${done?starsHtml(st.steps[FL[i].key]):''}</div>`;
  });
  h+='</div>';
 });
 $('path').innerHTML=h;
}
$('path').addEventListener('click',e=>{
 const r=e.target.closest('[data-read]');if(r){openRead(+r.dataset.read);return}
 const b=e.target.closest('[data-go]');if(!b)return;const i=+b.dataset.go;
 if(!unlocked(i)){toast('Terminez d\'abord l\'étape précédente.');return}
 startStep(i);
});
function scrollToCur(){const n=$('path').querySelector('.node.cur');if(n)n.scrollIntoView({block:'center'})}

// ═════════ leçon (affichage) ═════════
function conjRows(v,t,pat){
 const f=forms(v,t||'r');
 return P.map((p,k)=>`<tr><td><span class="ar" lang="ar" style="font-size:20px">${p}</span> <span class="note">${PF[k]}</span></td>${pat?`<td class="c-ar"><span class="ar" lang="ar" style="font-size:20px">${esc(pat[k])}</span></td>`:''}<td class="c-ar"><div class="cell">${sayBtn(f[k][0])}<div>${arw(f[k][0],f[k][1])}</div></div></td></tr>`).join('');
}
function table(b){
 const body=b.conj?conjRows(VB[b.conj],b.t,b.pat):b.rows.map(r=>`<tr>${r.map(c=>Array.isArray(c)?`<td class="c-ar"><div class="cell">${sayBtn(c[0])}<div>${arw(c[0],c[1])}</div></div></td>`:`<td>${esc(c)}</td>`).join('')}</tr>`).join('');
 return `<div class="scroll"><table class="${b.conj?'conj':''}"><thead><tr>${b.h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>`;
}
function lessonHtml(u){
 let h=`<p class="note">Unité ${U.indexOf(u)+1} · ${esc(SECTIONS[u.s].t)}</p><h2>${esc(u.t)}</h2><p class="intro">${u.intro}</p>`;
 for(const b of u.b){
  if(b.tip)h+=`<div class="tip">${b.tip}</div>`;
  if(b.h3)h+=`<h3>${b.h3}</h3>`;
  if(b.p)h+=`<p>${b.p}</p>`;
  if(b.h)h+=table(b);
  if(b.ex)h+=`<h3>Exemples</h3><div class="ex">${b.ex.map(e=>`<div class="exi"><div>${arw(e[0],e[1])}</div>${sayBtn(e[0])}<div>${esc(e[2])}</div></div>`).join('')}</div>`;
 }
 return h;
}

// ═════════ fabrique d'exercices ═════════
function distract(item,pool,n=3){
 const seen=new Set([item.ar,item.fr]),out=[];
 for(const src of [pool,allVocab()])for(const p of shuf(src)){if(out.length>=n)break;if(seen.has(p.ar)||seen.has(p.fr))continue;seen.add(p.ar);seen.add(p.fr);out.push(p)}
 return out;
}
function exPick(item,dir,pool){const ch=shuf([item,...distract(item,pool)]);return{t:'pick',dir,item,ch,a:ch.indexOf(item)}}
function exRule(r){const ch=r[1].map(a=>({ar:a}));return{t:'rule',q:r[0],ch,a:r[2],item:ch[r[2]]}}
const TNAME={p:'au passé',r:'au présent',f:'au futur',b:'sans كَـ (après بْغِيتْ, خَاصّْنِي…)'};
function exConj(u){
 const v=VB[pick(u.verbs)],t=pick(u.tense||['r']);let k=rnd(8);if(t==='p'&&k===2)k=1;
 const F=forms(v,t),ans={ar:F[k][0],lat:F[k][1]},pool=[];
 F.forEach(f=>pool.push({ar:f[0],lat:f[1]}));
 ['p','r','f'].filter(x=>x!==t).forEach(x=>{const f=forms(v,x)[k];pool.push({ar:f[0],lat:f[1]})});
 const seen=new Set([ans.ar]),o=[];for(const p of shuf(pool))if(!seen.has(p.ar)&&o.length<3){seen.add(p.ar);o.push(p)}
 const ch=shuf([ans,...o]);
 return{t:'conj',v,tense:t,k,ch,a:ch.indexOf(ans),item:ans};
}
function exFill(s,pool){
 const idx=s.wa.map((w,i)=>i).filter(i=>strip(s.wa[i]).length>=2);if(!idx.length)return null;
 const k=pick(idx),corr=strip(s.wa[k]),cand=new Set();
 for(const o of shuf(pool))for(const w of o.wa){const c=strip(w);if(c!==corr&&c.length>=2)cand.add(c)}
 for(const v of shuf(allVocab()))if(!v.ar.includes(' ')&&v.ar!==corr)cand.add(v.ar);
 const ch=shuf([corr,...[...cand].slice(0,3)]).map(a=>({ar:a}));
 return{t:'fill',s,k,ch,a:ch.findIndex(c=>c.ar===corr),item:{ar:s.ar,lat:s.lat,fr:s.fr}};
}
function exBuild(s,pool){
 let extra=s.x?s.x.slice(0,1):[];
 if(!extra.length&&Math.random()<.5){const o=shuf(pool.filter(p=>p!==s&&p.w));for(const p of o){const w=pick(p.w);if(!s.wa.includes(w[0])){extra=[w];break}}}
 return{t:'build',s,item:{ar:s.ar,lat:s.lat,fr:s.fr},tiles:shuf([...s.w,...extra])};
}
function buildSession(ui,k){
 const u=U[ui],V=vocabOf(u),Sx=sentsOf(u),prevV=U.slice(0,ui).flatMap(vocabOf),poolV=V.concat(prevV),pool=Sx.concat(allSents());
 const bld=Sx.filter(s=>s.w&&s.w.length>=2&&s.w.length<=6);
 const q=[];const add=x=>{if(x)q.push(x)};
 if(k==='lecon'){
  q.push({t:'read',u});u.q.forEach(r=>q.push(exRule(r)));
  shuf(V).slice(0,2).forEach(it=>q.push(exPick(it,'fr2ar',poolV)));
 }else if(k==='mots'){
  const it=shuf(V).slice(0,7);
  if(it.length>=4)q.push({t:'pairs',items:it.slice(0,5)});
  it.forEach((x,i)=>q.push(exPick(x,i%2?'ar2fr':'fr2ar',poolV)));
  shuf(prevV).slice(0,Math.max(0,8-q.length)).forEach(x=>q.push(exPick(x,'fr2ar',prevV)));
 }else if(k==='phrases'){
  shuf(bld).slice(0,3).forEach(s=>q.push(exBuild(s,pool)));
  shuf(Sx).slice(0,2).forEach(s=>add(exFill(s,pool)));
  if(Sx.length)q.push(exPick(pick(Sx),'ar2fr',pool));
  if(u.verbs){q.push(exConj(u));q.push(exConj(u))}
  shuf(V).slice(0,Math.max(0,8-q.length)).forEach(x=>q.push(exPick(x,'ar2fr',poolV)));
 }else{
  shuf(V).slice(0,3).forEach((x,i)=>q.push(exPick(x,i%2?'ar2fr':'fr2ar',poolV)));
  shuf(bld).slice(0,2).forEach(s=>q.push(exBuild(s,pool)));
  if(Sx.length)add(exFill(pick(Sx),pool));
  if(u.verbs)q.push(exConj(u));
  q.push(exRule(pick(u.q)));
  shuf(prevV).slice(0,2).forEach(x=>q.push(exPick(x,'fr2ar',prevV)));
  if(V.length>=4)q.push({t:'pairs',items:shuf(V).slice(0,4)});
  return addListen(shuf(q),V.concat(Sx),2);
 }
 return k==='lecon'?q:addListen(q,k==='mots'?V:Sx.concat(V),2);
}
function reviewSession(){
 const us=learnedUnits();if(!us.length)return null;
 const V=us.flatMap(vocabOf),Sx=us.flatMap(sentsOf),t=today();
 const due=shuf(V).sort((a,b)=>((st.cards[a.ar]?.due||0)>t)-((st.cards[b.ar]?.due||0)>t));
 const q=[];
 due.slice(0,6).forEach((x,i)=>q.push(exPick(x,i%2?'ar2fr':'fr2ar',V)));
 shuf(Sx.filter(s=>s.w&&s.w.length>=2&&s.w.length<=6)).slice(0,2).forEach(s=>q.push(exBuild(s,Sx)));
 if(Sx.length){const f=exFill(pick(Sx),Sx);if(f)q.push(f)}
 if(V.length>=4)q.push({t:'pairs',items:shuf(V).slice(0,5)});
 const vu=us.filter(u=>u.verbs);if(vu.length)q.push(exConj(pick(vu)));
 return addListen(shuf(q),V.concat(Sx),3);
}

// ═════════ séance ═════════
let ses=null;
function startStep(i){const f=FL[i];startSession(buildSession(f.ui,STEPS[f.k].k),{i,step:STEPS[f.k],u:U[f.ui]})}
function openRead(ui){startSession([{t:'read',u:U[ui],only:true}],{readOnly:true,u:U[ui]})}
function startSession(q,meta){
 ses={q,i:0,mist:0,combo:0,right:0,meta,t0:Date.now()};
 $('ses').hidden=false;document.body.classList.add('noscroll');renderEx();
}
function closeSession(){if(curAudio)curAudio.pause();$('ses').hidden=true;document.body.classList.remove('noscroll');ses=null;renderAll();if(ui.tab==='path')scrollToCur()}
$('sesX').onclick=()=>{
 if(!ses||ses.done||ses.meta.readOnly||ses.i===0){closeSession();return}
 const f=$('sesFoot');f.className='ses-foot';f.innerHTML=`<div><span class="fbt" style="font-size:17px">Quitter ? Cette étape ne sera pas enregistrée.</span><div class="confirm"><button class="btn alt" id="stay">Continuer l'étape</button><button class="btn" id="quit">Quitter</button></div></div>`;
 $('stay').onclick=()=>{f.innerHTML='';renderFootFor(ses.q[ses.i])};$('quit').onclick=closeSession;
};
function setBar(){$('sesBar').style.width=(ses.done?100:ses.i/ses.q.length*100)+'%';$('sesCombo').innerHTML=ses.combo>=3?`${IC.flame}${ses.combo}`:''}
function renderEx(){
 const ex=ses.q[ses.i];ses.answered=false;setBar();
 const b=$('sesBody');b.scrollTop=0;$('sesFoot').className='ses-foot';$('sesFoot').innerHTML='';
 R[ex.t](ex,b);renderFootFor(ex);showSay();
}
function renderFootFor(ex){
 const f=$('sesFoot');
 if(ex.t==='read')f.innerHTML=`<div><span></span><button class="btn wide" id="go">${ex.only?'Fermer':'J\'ai lu, je passe aux questions'}</button></div>`,$('go').onclick=()=>ex.only?closeSession():next();
 else if(ex.t==='build')f.innerHTML=`<div><span class="note">Touchez les mots dans l'ordre (de droite à gauche).</span><button class="btn" id="chk">Vérifier</button></div>`,$('chk').onclick=()=>checkBuild(ex);
 else f.innerHTML='';
}
const PRAISE=[['مْزْيَانْ!','mzyan !'],['بْرَافُو!','bravo !'],['هَايْلْ!','hayel !'],['تْبَارْكْ اللهْ!','tbarkellah !'],['زْوِينْ!','zwin !']];
function answer(ok,ex){
 if(ses.answered)return;ses.answered=true;
 if(ok){ses.combo++;ses.right++;st.bestCombo=Math.max(st.bestCombo,ses.combo);tone('ok');if(ses.combo===5||ses.combo===10||ses.combo===20)popMsg(`${ses.combo} d'affilée !`)}
 else{ses.mist++;ses.combo=0;tone('ko');if(!ex.retry&&ex.t!=='pairs')ses.q.push({...ex,retry:true,ch:ex.ch?shuf(ex.ch):ex.ch,tiles:ex.tiles?shuf(ex.tiles):ex.tiles})}
 if(ex.ch&&ex.a!==undefined){const fix=ses.q[ses.q.length-1];if(!ok&&fix.retry&&fix.ch)fix.a=fix.ch.indexOf(ex.ch[ex.a])}
 if(ex.item&&ex.item.fr)rateCard(ex.item.ar,ok,!!ses.meta.review);
 setBar();
 const it=ex.item||{},f=$('sesFoot');f.className='ses-foot '+(ok?'ok':'ko');
 const pr=pick(PRAISE);
 f.innerHTML=`<div><div>${ok?`<div class="fbt">${esc(pr[1])} <span class="ar" lang="ar" style="font-size:22px">${pr[0]}</span></div>`:`<div class="fbt">La bonne réponse :</div>`}${(!ok||ex.t==='build'||ex.t==='fill'||ex.t==='listen')&&it.ar?`<div class="fbans">${arw(it.ar,it.lat)}${it.fr?`<div>${esc(it.fr)}</div>`:''}</div>`:''}</div><button class="btn" id="cont">Continuer</button></div>`;
 $('cont').onclick=next;$('cont').focus();
 if(it.ar&&canSay(it.ar)&&!ex.listen&&ex.t!=='listen'&&(ex.t==='build'||ex.t==='fill'||ex.dir==='fr2ar'||ex.t==='conj'))speak(it.ar);
}
function rateCard(k,ok,strong){
 const c=st.cards[k];
 if(!c){if(ok)st.cards[k]={box:1,due:addDays(1)};return}
 if(!strong){if(!ok&&c.box>0)c.box=Math.max(0,c.box-1);return}
 c.box=ok?Math.min(c.box+1,5):0;c.due=ok?addDays([1,2,4,8,16,30][c.box]):today();
}
function next(){ses.i++;if(ses.i>=ses.q.length)finish();else renderEx()}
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
 let xp=m.review?5+ses.right:10+stars*5+(ses.mist===0?5:0);
 addXp(xp);if(ses.mist===0)st.perfect++;
 let title='Révision terminée !';
 if(m.step){const key=m.u.id+':'+m.step.k;const was=st.steps[key]||0;st.steps[key]=Math.max(was,stars);title=m.step.k==='defi'?`Unité « ${m.u.t} » terminée !`:`Étape « ${m.step.t} » réussie !`}
 save();checkBadges();
 const dur=Math.max(1,Math.round((Date.now()-ses.t0)/60000));
 $('sesBody').innerHTML=`<div class="end">${MASCOT()}<h2>${esc(title)}</h2>${m.review?'':`<div class="bigstars">${[1,2,3].map(i=>IC.star.replace('<svg',`<svg class="${i<=stars?'on':''}"`)).join('')}</div>`}<div class="endk"><div><b>+${xp}</b><span>XP</span></div><div><b>${acc} %</b><span>de réussite</span></div><div><b>${dur}</b><span>min</span></div></div><p class="note">${ses.mist===0?'Sans aucune faute, bravo !':ses.mist<=2?'Presque parfait. Refaites l\'étape plus tard pour viser 3 étoiles.':'Les mots ratés reviendront dans vos révisions.'}</p></div>`;
 $('sesFoot').className='ses-foot';$('sesFoot').innerHTML=`<div><span></span><button class="btn wide" id="cont">Continuer</button></div>`;$('cont').onclick=closeSession;$('cont').focus();
 tone('end');if(stars===3||m.step?.k==='defi')confetti();
}

// ─── rendus des exercices ───
const R={};
R.read=(ex,b)=>{b.innerHTML=`<div class="read">${lessonHtml(ex.u)}</div>`};
function choicesHtml(ex,mode){return `<div class="choices">${ex.ch.map((c,i)=>`<button class="choice" data-c="${i}">${mode==='fr'?esc(c.fr):arw(c.ar,c.lat)}</button>`).join('')}</div>`}
function bindChoices(ex,b){
 b.querySelectorAll('[data-c]').forEach(btn=>btn.onclick=()=>{
  if(ses.answered)return;const i=+btn.dataset.c,ok=i===ex.a;
  b.querySelectorAll('[data-c]').forEach(x=>{x.disabled=true;if(+x.dataset.c===ex.a)x.classList.add('good')});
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
 b.innerHTML=`<div class="qt">Conjuguez « ${esc(ex.v.fr)} » <span class="ar" lang="ar" style="font-size:24px">(${esc(ex.v.p[3])})</span> ${TNAME[ex.tense]}</div><div class="prompt"><div>${arw(P[ex.k],PL[ex.k])}<div>${PF[ex.k]}</div></div></div>${choicesHtml(ex,'ar')}`;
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
R.pairs=(ex,b)=>{
 const L=shuf(ex.items),Rr=shuf(ex.items);let sel=null,left=ex.items.length,miss=0;
 b.innerHTML=`<div class="qt">Reliez les paires</div><div class="pairs"><div class="col">${L.map(x=>`<button class="choice" data-l="${esc(x.ar)}">${arw(x.ar,x.lat)}</button>`).join('')}</div><div class="col">${Rr.map(x=>`<button class="choice" data-r="${esc(x.ar)}">${esc(x.fr)}</button>`).join('')}</div></div>`;
 b.querySelectorAll('.choice').forEach(btn=>btn.onclick=()=>{
  if(btn.classList.contains('gone')||ses.answered)return;
  const side=btn.dataset.l!==undefined?'l':'r';
  if(!sel||sel.side===side){if(sel)sel.btn.classList.remove('sel');sel={side,btn,k:btn.dataset[side]};btn.classList.add('sel');if(side==='l'&&canSay(sel.k))speak(sel.k);return}
  const ok=sel.k===btn.dataset[side];
  if(ok){[sel.btn,btn].forEach(x=>{x.classList.remove('sel');x.classList.add('good');setTimeout(()=>{x.classList.add('gone');x.disabled=true},250)});left--;tone('pop');
   if(left===0){const ok2=miss===0;setTimeout(()=>{if(!ok2){ses.answered=true;ses.mist+=0;ses.combo=0;const f=$('sesFoot');f.className='ses-foot ok';f.innerHTML=`<div><div class="fbt">Toutes les paires sont trouvées.</div><button class="btn" id="cont">Continuer</button></div>`;$('cont').onclick=next;$('cont').focus();setBar()}else answer(true,ex)},300)}}
  else{miss++;ses.mist++;ses.combo=0;tone('ko');[sel.btn,btn].forEach(x=>{x.classList.remove('sel');x.classList.add('shake','wrong');setTimeout(()=>x.classList.remove('shake','wrong'),450)});setBar()}
  sel=null;
 });
};

// ═════════ révision ═════════
function renderRevHero(){
 const us=learnedUnits(),V=us.flatMap(vocabOf),t=today(),due=V.filter(v=>!st.cards[v.ar]||st.cards[v.ar].due<=t).length;
 $('revHero').innerHTML=us.length?`${MASCOT()}<div><p>Révision rapide · environ 10 exercices</p><b class="t">${due} mot${due>1?'s':''} à revoir aujourd'hui</b><button class="btn sun" id="revGo">Réviser</button></div>`
  :`${MASCOT('calm')}<div><b class="t">Rien à réviser pour l'instant</b><p>Terminez la première leçon du parcours : ses mots arriveront ici.</p></div>`;
 const g=$('revGo');if(g)g.onclick=()=>{const q=reviewSession();if(q)startSession(q,{review:true})};
}
function allCards(){
 const c=[];learnedUnits().forEach(u=>{vocabOf(u).forEach(v=>c.push({k:v.ar,...v}));sentsOf(u).forEach(s=>c.push({k:s.ar,ar:s.ar,lat:s.lat,fr:s.fr}))});
 st.mine.forEach(m=>c.push({k:m.ar,...m}));
 const seen=new Set();return c.filter(x=>!seen.has(x.k)&&seen.add(x.k));
}
let cq=[],cur=null;
function buildQueue(){
 const all=allCards(),t=today(),due=all.filter(c=>!st.cards[c.k]||st.cards[c.k].due<=t);
 $('cDue').textContent=due.length;$('cKnown').textContent=all.filter(c=>st.cards[c.k]&&st.cards[c.k].box>=3).length;$('cTot').textContent=all.length;
 cq=shuf(due);showCard();
}
function showCard(){
 cur=cq.shift()||null;$('cShow').hidden=!cur;$('cGood').hidden=true;$('cBad').hidden=true;
 if(!cur){$('flash').innerHTML='<div><div class="back">Rien à revoir pour l\'instant.</div><p>Revenez demain, ou avancez dans le parcours.</p></div>';return}
 $('flash').innerHTML=$('optDir').checked?`<div><div class="back">${esc(cur.fr)}</div></div>`:`<div>${arw(cur.ar,cur.lat)}</div>`;
}
$('cShow').onclick=()=>{if(!cur)return;$('flash').innerHTML=`<div>${arw(cur.ar,cur.lat)}<div class="back">${esc(cur.fr)}</div><div style="margin-top:10px">${sayBtn(cur.ar)}</div></div>`;$('cShow').hidden=true;$('cGood').hidden=false;$('cBad').hidden=false;showSay()};
function rate(ok){rateCard(cur.k,ok,true);if(!st.cards[cur.k])st.cards[cur.k]={box:0,due:today()};save();if(!ok)cq.splice(Math.min(3,cq.length),0,cur);$('cDue').textContent=cq.length;showCard();checkBadges()}
$('cGood').onclick=()=>rate(true);$('cBad').onclick=()=>rate(false);$('optDir').onchange=showCard;

// ═════════ conjugaison ═════════
function verbChips(){
 let g='',h='';
 for(const v of V){if(v.g!==g){g=v.g;h+=`<div style="width:100%;font-weight:600;margin-top:6px">${g}</div>`}h+=`<button class="chip" data-v="${v.id}" aria-pressed="${v.id===ui.verb}"><span class="ar" lang="ar">${esc(v.p[3])}</span><span>${v.fr}</span></button>`}
 $('verbChips').innerHTML=h;
}
function renderConj(){
 const v=VB[ui.verb],ng=$('optNeg').checked;
 const T=['p','r','f'].map(t=>forms(v,t).map(f=>ng?neg(f[0],f[1]):f));
 let h=`<div class="scroll ${ng?'neg-on':''}"><table class="conj"><thead><tr><th>Personne</th><th>Passé</th><th>Présent</th><th>Futur</th></tr></thead><tbody>`;
 h+=P.map((p,k)=>`<tr><td><span class="ar" lang="ar" style="font-size:20px">${p}</span><div class="lat">${PL[k]}</div><div class="note">${PF[k]}</div></td>${T.map(c=>`<td class="c-ar"><div class="cell">${sayBtn(c[k][0])}<div>${arw(c[k][0],c[k][1])}</div></div></td>`).join('')}</tr>`).join('');
 h+='</tbody></table></div>';
 if(v.i&&!ng)h+=`<h3>Impératif</h3><div class="ex">${['à un homme','à une femme','à plusieurs'].map((x,k)=>`<div class="exi"><div>${arw(v.i[k],v.il[k])}</div>${sayBtn(v.i[k])}<div>${x}</div></div>`).join('')}</div>`;
 if(ui.verb==='msha'&&!ng)h+=`<div class="tip"><strong>À noter :</strong> l'impératif de « aller » vient d'un autre verbe : سِيرْ (vas-y).</div>`;
 if(ui.verb==='bgha')h+=`<div class="tip"><strong>À noter :</strong> pour « je veux » maintenant, on dit le passé : بْغِيتْ. Le présent كَنْبْغِي veut plutôt dire « j'aime ».</div>`;
 $('conjTable').innerHTML=h;showSay();
}
$('verbChips').onclick=e=>{const b=e.target.closest('[data-v]');if(b){ui.verb=b.dataset.v;verbChips();renderConj()}};
$('optNeg').onchange=renderConj;
let dr=null,drScore=[0,0];
function newDrill(){
 const ex=exConj({verbs:V.map(v=>v.id),tense:['p','r','f']});dr=ex;
 $('drill').innerHTML=`<div class="qt">${arw(P[ex.k],'','span')} · ${TNAME[ex.tense]} · <b>${esc(ex.v.fr)}</b> <span class="ar" lang="ar" style="font-size:22px">(${esc(ex.v.p[3])})</span></div><div class="choices">${ex.ch.map((c,i)=>`<button class="choice" data-d="${i}">${arw(c.ar,c.lat)}</button>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn" id="dNext">Suivant</button><span class="note">Score : ${drScore[0]} / ${drScore[1]}</span></div>`;
}
$('drill').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;if(b.id==='dNext'){newDrill();return}
 if(b.dataset.d===undefined||dr.done)return;const ok=+b.dataset.d===dr.a;dr.done=true;drScore[1]++;if(ok)drScore[0]++;
 $('drill').querySelectorAll('[data-d]').forEach(x=>{x.disabled=true;if(+x.dataset.d===dr.a)x.classList.add('good')});if(!ok)b.classList.add('wrong');
 tone(ok?'ok':'ko');if(canSay(dr.item.ar))speak(dr.item.ar);
};

// ═════════ prof ═════════
let sample=null,mode='tr',busy=null;
const IN_CLAUDE=!!window.claude?.use;
const PH={tr:"Ex. : Je voudrais deux kilos de tomates, s'il vous plaît.",fix:'Ex. : أَنَا بْغِيتْ كَنْمْشِي لْلسُّوقْ',ask:'Ex. : Quelle est la différence entre بْغِيتْ et كَنْبْغِي ?'};
$('profModes').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;[...$('profModes').children].forEach(x=>x.setAttribute('aria-pressed',x===b));$('profIn').placeholder=PH[mode]};
const RULES=`Tu es un professeur de darija marocain (parler courant de Rabat-Casablanca) pour un adulte francophone débutant. Il lit l'arabe avec les harakat mais ne sait pas encore construire des phrases. Écris TOUJOURS le darija (jamais l'arabe standard) en lettres arabes avec harakat selon cette convention : soukoun (ـْ) sur les consonnes sans voyelle, y compris en début de mot (ex. كْتَبْ، نْتَا) ; fatha pour la voyelle brève e (ex. كَنَكْتَبْ) ; voyelles longues écrites avec ا و ي ; présent en كَـ ; futur en غَا ; négation مَا … شْ. Donne aussi la transcription latine courante (chiffres 3 = ع, 7 = ح, gh, kh, sh). Explications en français simple, courtes, en citant la règle de grammaire.`;
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
$('profGo').onclick=async()=>{
 const txt=$('profIn').value.trim();if(!txt||!sample)return;
 if(busy)busy.abort();busy=new AbortController();
 const res=$('profRes');res.innerHTML='';$('profState').textContent='Le prof réfléchit…';$('profGo').disabled=true;
 try{
  if(mode==='ask'){
   const p=el('div','plain');res.append(p);
   const r=await sample(`${RULES}\nRéponds à cette question d'élève, avec 2 à 4 exemples (darija avec harakat, transcription, traduction). Pas de markdown : texte simple avec des retours à la ligne.\n\nQuestion : ${txt}`,{signal:busy.signal,cache:false,onText:({text})=>{p.textContent=text}});
   p.textContent=r.text;
  }else{
   const ask=mode==='tr'?`Traduis en darija cette phrase française : « ${txt} »`:`Voici une phrase écrite par l'élève en darija (lettres arabes ou latines) : « ${txt} ». Corrige-la. Dans "correction", dis en français ce qui était juste et ce qui ne l'était pas, et pourquoi. Si elle était déjà correcte, dis-le.`;
   const j=await sample.json(`${RULES}\n${ask}\nRéponds uniquement en JSON : {"darija":"phrase complète en lettres arabes avec harakat","latin":"transcription","francais":"traduction française","mots":[{"ar":"mot darija avec harakat","fr":"sens du mot ou rôle grammatical, très court"}],"explication":"2 à 4 phrases en français sur la construction (temps, personne, ordre des mots)","correction":"seulement pour une correction, sinon chaîne vide"}`,{signal:busy.signal});
   showProf(j);
  }
  st.profUses++;save();checkBadges();$('profState').textContent='';
 }catch(err){
  if(err&&err.code==='not_granted'){$('profOff').hidden=false;$('profState').textContent=''}
  else if(err&&err.name!=='AbortError')$('profState').textContent=err&&err.code==='rate_limited'?'Trop de demandes, réessayez dans un moment.':'La réponse n\'a pas pu arriver. Réessayez.';
 }finally{$('profGo').disabled=false}
};
function showProf(j){
 const res=$('profRes');res.innerHTML='';if(!j||!j.darija){res.textContent='Réponse incomplète, réessayez.';return}
 if(j.correction){const t=el('div','tip');t.append(el('strong',null,'Correction : '),document.createTextNode(String(j.correction)));res.append(t)}
 const box=el('div','exi'),l=el('div'),a=el('div','ar',String(j.darija));a.lang='ar';l.append(a,el('div','lat',String(j.latin||'')));box.append(l);
 const sb=el('button','say');sb.innerHTML=IC.spk;sb.setAttribute('aria-label','Écouter');sb.dataset.say=String(j.darija);sb.hidden=!tts;box.append(sb);
 box.append(el('div',null,String(j.francais||'')));res.append(box);
 if(Array.isArray(j.mots)&&j.mots.length){res.append(el('h3',null,'Mot à mot'));const w=el('div','words');j.mots.forEach(m=>{const d=el('div','word'),x=el('div','ar',String(m.ar||''));x.lang='ar';d.append(x,el('div','fr',String(m.fr||'')));w.append(d)});res.append(w)}
 if(j.explication)res.append(el('p',null,String(j.explication)));
 const add=el('button','btn alt','Garder dans mes phrases');
 add.onclick=()=>{if(!st.mine.some(m=>m.ar===j.darija)){st.mine.unshift({ar:String(j.darija),lat:String(j.latin||''),fr:String(j.francais||'')});st.mine=st.mine.slice(0,300);save();renderMine()}add.textContent='Gardée';add.disabled=true};
 res.append(add);
}
function renderMine(){
 const m=$('mine');m.innerHTML='';
 if(!st.mine.length){m.append(el('p','note','Aucune phrase pour l\'instant. Demandez une traduction au prof, puis « Garder dans mes phrases ».'));return}
 st.mine.forEach((x,i)=>{const d=el('div','exi'),l=el('div'),a=el('div','ar',x.ar);a.lang='ar';l.append(a,el('div','lat',x.lat));d.append(l);const r=el('button','x2','Retirer');r.onclick=()=>{st.mine.splice(i,1);save();renderMine()};d.append(r,el('div',null,x.fr));m.append(d)});
}

// ═════════ suivi ═════════
const JR=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
function renderSuivi(){
 const lv=level(st.xp);$('sLvl').textContent=lv.l;$('sLvlBar').style.width=(lv.cur/lv.need*100)+'%';$('sLvlTxt').textContent=`${st.xp} XP · encore ${lv.need-lv.cur} pour le niveau ${lv.l+1}`;
 const sk=streak(),b=best();$('sStreak').textContent=sk+(sk>1?' jours':' jour');$('sBest').textContent=b?`Record : ${b} jour${b>1?'s':''}`:'Atteignez l\'objectif du jour pour lancer une série';
 const t=mins(today()),g=st.goal;$('sToday').textContent=t+' min';$('sBar').style.width=Math.min(100,t/g*100)+'%';$('sBar').classList.toggle('full',t>=g);$('sLeft').textContent=t>=g?'Objectif atteint, bravo !':`Encore ${g-t} min pour l'objectif`;
 const dn=FL.filter((f,i)=>isDone(i)).length;$('sPath').textContent=Math.round(dn/FL.length*100)+' %';$('sPathBar').style.width=(dn/FL.length*100)+'%';$('sPathTxt').textContent=`${dn} étapes sur ${FL.length} · ${U.filter(u=>st.steps[u.id+':defi']).length} unités finies`;
 const days=[...Array(7)].map((_,i)=>dayN(6-i)),vals=days.map(d=>mins(dkey(d))),top=Math.max(g*1.3,...vals);
 $('sChart').innerHTML=`<div class="goal" style="bottom:calc(${g/top} * (100% - 84px) + 22px)"><span>objectif ${g} min</span></div>`+days.map((d,i)=>`<div class="day ${i===6?'today':''}"><em>${vals[i]||''}</em><i class="${vals[i]>=g?'ok':''}" style="height:calc(${vals[i]/top} * (100% - 64px))"></i><small>${i===6?'auj.':JR[d.getDay()]}</small></div>`).join('');
 $('goalChips').innerHTML=[10,15,20,30,45].map(m=>`<button class="chip" data-goal="${m}" aria-pressed="${m===g}">${m} min</button>`).join('');
 const n=BADGES.filter(x=>st.badges[x[0]]).length;$('bCount').textContent=`${n} sur ${BADGES.length} obtenus`;
 $('badges').innerHTML=BADGES.map(x=>`<div class="badge ${st.badges[x[0]]?'':'off'}">${medal(x[4])}<b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`).join('');
 $('optLat').checked=st.lat!==false;$('optSnd').checked=st.sound!==false;
}
$('goalChips').onclick=e=>{const b=e.target.closest('[data-goal]');if(b){st.goal=+b.dataset.goal;save();renderSuivi();renderHead()}};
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
},5000);
addEventListener('visibilitychange',()=>{tick=Date.now();if(document.visibilityState==='hidden'){unsaved=0;save()}});

// ═════════ écoute : exercices avec de vrais enregistrements ═════════
function itemByAr(){const m=new Map();for(const x of allVocab().concat(allSents()))if(!m.has(x.ar))m.set(x.ar,x);return m}
function exListen(it,pool){
 if(it.w&&it.w.length>=2&&it.w.length<=6&&Math.random()<.5)return{...exBuild(it,pool.filter(p=>p.wa)),listen:true};
 if(Math.random()<.5){const e=exPick(it,'ar2fr',pool);return{...e,t:'listen',m:'fr'}}
 const e=exPick(it,'fr2ar',pool);return{...e,t:'listen',m:'ar'};
}
function addListen(q,items,n=2){
 const rec=shuf(items.filter(x=>AUD.keys.has(x.ar))).slice(0,n);
 if(!rec.length)return q;
 const pool=items.concat(allVocab());
 for(const it of rec){const e=exListen(it,pool);q.splice(1+rnd(q.length),0,e)}
 return q;
}
function listenSession(){
 const m=itemByAr(),items=[...AUD.keys].map(k=>m.get(k)).filter(Boolean);
 if(items.length<4)return null;
 return shuf(items).slice(0,10).map(it=>exListen(it,items.concat(allVocab())));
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
 $('ecoute').innerHTML=`<h2>Écoute</h2><p class="note">${n?`${n} mot${n>1?'s':''} et phrase${n>1?'s':''} enregistré${n>1?'s':''} avec une vraie voix. Les exercices d'écoute apparaissent aussi dans le parcours, pour ce qui est enregistré.`:"Faites enregistrer les mots et les phrases par quelqu'un qui parle darija : vous pourrez ensuite vous entraîner à les comprendre à l'oreille, en répondant par écrit."}</p>
 <div class="row"><button class="btn" id="lisGo" ${n>=4?'':'disabled'}>S'entraîner à l'écoute</button><button class="btn alt" id="stuOpen">Ouvrir le studio</button></div>${n&&n<4?'<p class="note">Encore quelques enregistrements (4 minimum) pour lancer l\'entraînement.</p>':''}`;
 $('stuOpen').onclick=openStudio;
 $('lisGo').onclick=()=>{const q=listenSession();if(q)startSession(q,{review:true})};
}

// ═════════ général ═════════
function tab(t){
 ui.tab=t;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));
 ['path','rev','conj','prof','suivi'].forEach(x=>$('v-'+x).hidden=x!==t);
 if(t==='rev'){renderRevHero();renderEcoute();buildQueue()}
 if(t==='suivi')renderSuivi();
 if(t==='path')requestAnimationFrame(scrollToCur);
 showSay();
}
document.querySelector('.tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b)tab(b.dataset.tab)};
// envoi du pourcentage du parcours à l'appli « Mes objectifs », seulement quand elle affiche celle-ci
let pont=null;
function envoi(){if(pont&&pont.emit&&docRef)try{pont.emit({objectifs:{darija:FL.filter((f,i)=>isDone(i)).length/FL.length*100}})}catch(e){}}
function renderAll(){envoi();renderHead();renderPath();if(ui.tab==='rev'){renderRevHero();renderEcoute();buildQueue()}if(ui.tab==='suivi')renderSuivi();document.body.classList.toggle('nolat',st.lat===false);showSay()}
function start(d){
 if(d&&d.ui)ui={...ui,...d.ui};
 renderAll();verbChips();renderConj();newDrill();renderMine();tab(ui.tab);checkBadges();
 window.claude?.hot?.snapshot?.(()=>({ui}));
}
(async()=>{try{AUD.db=await idbOpen();const ks=await idbReq('readonly',o=>o.getAllKeys());(ks||[]).forEach(k=>AUD.keys.add(k));if(AUD.keys.size){showSay();if(ui.tab==='rev')renderEcoute()}}catch(e){}})();
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});

// ═════════ capacités ═════════
(async()=>{
 if(!IN_CLAUDE){$('profOff').hidden=false;$('profGo').disabled=true;if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});return}
 claude.use('tts').then(t=>{if(t){tts=t;showSay()}}).catch(()=>{});
 claude.use('embed').then(e=>{pont=e;envoi()}).catch(()=>{});
 claude.use('sample').then(s=>{sample=s;if(!s){$('profOff').hidden=false;$('profGo').disabled=true}}).catch(()=>{});
 try{
  const [d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;
  const id=await u.id();if(!id)return;
  const ref=d.doc('data/users/'+id+'/progress'),snap=await ref.get();
  if(snap.exists){
   const r=snap.data(),mx=(a,b)=>{const m={...(a||{})};for(const k in b)m[k]=Math.max(m[k]||0,b[k]);return m};
   const steps=mx(r.steps,st.steps);if(r.done)for(const id2 in r.done)if(!steps[id2+':lecon']&&U.some(x=>x.id===id2))steps[id2+':lecon']=1;
   st={...DEF,...st,steps,time:mx(r.time,st.time),xpDay:mx(r.xpDay,st.xpDay),xp:Math.max(r.xp||0,st.xp),cards:{...(r.cards||{}),...st.cards},badges:{...(r.badges||{}),...st.badges},
    mine:r.mine&&r.mine.length>st.mine.length?[...r.mine]:st.mine,lat:r.lat!==false&&st.lat!==false,goal:st.goal!==20?st.goal:(r.goal||20),sound:st.sound,
    bestCombo:Math.max(r.bestCombo||0,st.bestCombo),perfect:Math.max(r.perfect||0,st.perfect),profUses:Math.max(r.profUses||0,st.profUses)};
   try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
   if(!ses)renderAll();
  }
  docRef=ref;save();envoi();
 }catch(e){}
})();
}
