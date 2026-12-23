/* School Leadership Academy: Courses. Plain JS, no build step. Progress is kept in this browser (localStorage). */
(()=>{
'use strict';
const KEY='wls-courses-v1';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={
 check:'<path d="M20 6 9 17l-5-5"/>',play:'<path d="M7 4v16l13-8z"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',print:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
 video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3"/>',page:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
 quiz:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',form:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 task:'<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',star:'<path d="m12 2 3 7 7 .6-5.3 4.6L18.4 21 12 17.3 5.6 21l1.7-6.8L2 9.6 9 9z"/>',
 gauge:'<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'};
const ic=(n,cls='i')=>`<svg class="${cls}${n==='left'||n==='right'?' dirflip':''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const TYPEICON={video:'video',page:'page',start:'page',app:'phone',quiz:'quiz',check:'quiz',rating:'gauge',sa:'gauge',form:'form',task:'task',reflect:'chat'};

/* ---------- state ---------- */
let S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.steps=S.steps||{};S.data=S.data||{};S.set=S.set||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const done=(m,i)=>!!(S.steps[m+':'+i]&&S.steps[m+':'+i].d);
const mark=(m,i,extra)=>{S.steps[m+':'+i]=Object.assign(S.steps[m+':'+i]||{},{d:1,t:Date.now()},extra||{});save();refreshProgress()};
function applySettings(){const r=document.documentElement,s=S.set;r.dataset.theme=s.theme||'light';r.dataset.spacing=s.spacing||'normal';r.dataset.motion=s.motion||'';r.style.setProperty('--fs',s.fs||1)}
applySettings();

let CAT=null;const MODS={};
/* ---------- language: English / Arabic, switchable at any point ---------- */
let LANG=S.set.lang==='ar'?'ar':'en';
const L=(en,...a)=>{let t=(LANG==='ar'&&window.WLS_AR&&window.WLS_AR[en])||(window.WLS_EN&&window.WLS_EN[en])||en;a.forEach((x,k)=>{t=t.split('{'+k+'}').join(x)});return t};
const NUM=x=>String(x);
function applyLang(){const h=document.documentElement;h.lang=LANG;h.dir=LANG==='ar'?'rtl':'ltr'}
applyLang();
const DL=()=>LANG==='ar'?'ar-KW-u-nu-latn':'en-GB';
const ONLINE='https://academy.worldls.com.au/courses/';
/* Data: fetch the .json when served from a website; when opened from a folder (file://) the browser blocks fetch, so load the matching .js file instead. */
function loadData(path,setter){
 const viaScript=()=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=path.replace(/\.json$/,'.js');sc.onload=()=>{const v=setter();v?ok(v):no(new Error('empty'))};sc.onerror=no;document.head.append(sc)});
 if(location.protocol==='file:')return viaScript();
 return fetch(path).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(viaScript);
}
window.WLS_MOD=window.WLS_MOD||{};window.WLS_CATS=window.WLS_CATS||{};
/* Videos: if a video is not in this copy (for example the backup without videos), play it from the website. */
const SRC=src=>`<source src="${src}" type="video/mp4" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${ONLINE}'+this.getAttribute('src');this.parentNode.load()}">`;
const modById=id=>{for(const c of CAT.courses)for(const m of c.modules)if(m.id===id)return [c,m];return []};
const modPct=m=>{const n=m.steps.length;if(!n)return 0;let k=0;for(let i=0;i<n;i++)if(done(m.id,i))k++;return k/n};
const coursePct=c=>{const all=c.modules.filter(m=>m.steps.length);if(!all.length)return 0;let a=0,b=0;for(const m of all){b+=m.steps.length;for(let i=0;i<m.steps.length;i++)if(done(m.id,i))a++}return a/b};
const totals=()=>{let a=0,b=0,mods=0,md=0;for(const c of CAT.courses)for(const m of c.modules){if(!m.steps.length)continue;mods++;b+=m.steps.length;let k=0;for(let i=0;i<m.steps.length;i++)if(done(m.id,i)){a++;k++}if(k===m.steps.length)md++}return {pct:b?a/b:0,mods,md}};
const P=x=>Math.round(x*100)+'%';
function refreshProgress(){if(!CAT)return;const t=totals();const b=$('#topbar i');if(b)b.style.width=P(t.pct);const p=$('#toppct');if(p)p.textContent=P(t.pct);const bar=$('#topbar');if(bar){bar.setAttribute('aria-valuenow',Math.round(t.pct*100));bar.setAttribute('aria-valuetext',L('{0} complete, {1} of {2} modules',P(t.pct),t.md,t.mods))}}

/* ---------- shell ---------- */
function shell(){document.body.innerHTML=`<a class="skip" href="#main">${L('Skip to content')}</a>
<nav class="tomain" aria-label="${L('Leadership Academy website')}"><a href="https://academy.worldls.com.au/"><span class="arr" aria-hidden="true">←</span> ${L('Leadership Academy main page')}</a></nav>
<header class="top"><div class="in">
 <div class="brand"><a class="wlslogo" href="https://worldls.com.au/"><img src="img/wls.png" alt="World Learning Services"></a><a class="acname" href="https://academy.worldls.com.au/"><b>${L('Leadership Academy')}</b><small class="label">${L('Courses for Kuwait’s school leaders')}</small></a></div>
 <div class="prog" title="${L('Your overall progress')}"><span class="label lbl">${L('Progress')}</span><div class="bar" id="topbar" role="progressbar" aria-label="${L('Overall progress')}" aria-valuemin="0" aria-valuemax="100"><i style="width:0"></i></div><span class="pct" id="toppct">0%</span></div>
 <button class="langbtn" id="langbtn" lang="${LANG==='ar'?'en':'ar'}" aria-label="${LANG==='ar'?'Switch to English':'التحويل إلى العربية'}">${LANG==='ar'?'English':'عربي'}</button>
 <button class="iconbtn" id="helpbtn" aria-label="${L('How to use this App')}">${ic('help')}</button>
 <button class="iconbtn" id="setbtn" aria-label="${L('Settings: text size, colours and progress')}">${ic('gear')}</button>
</div></header>
<main id="main" tabindex="-1"></main>
<dialog id="dlg" aria-labelledby="dlgt"></dialog>
<div aria-live="polite" class="sr" id="live"></div>`;wireShell()}
const say=t=>{$('#live').textContent='';setTimeout(()=>$('#live').textContent=t,50)};

/* ---------- routing ---------- */
async function route(){
 if(!CAT){CAT=await loadData(LANG==='ar'?'data/catalog.ar.json':'data/catalog.json',()=>LANG==='ar'?window.WLS_CATS.ar:window.WLS_CAT)}
 const h=location.hash.replace(/^#\/?/,'').split('/');
 closeDrawer();
 if(!S.seen&&h[0]!=='m'){return welcome()}
 if(h[0]==='course')return coursePage(h[1]);
 if(h[0]==='m')return player(h[1],+(h[2]||0));
 if(h[0]==='tools'&&TK)return TK.page(h[1],h[2]);
 return home();
}
addEventListener('hashchange',route);
const go=h=>{location.hash=h};
function focusMain(){const m=$('#main');m.focus({preventScroll:true});scrollTo(0,0)}

/* ---------- welcome (first visit) ---------- */
function introVideo(){const v=CAT.intro;return `<div class="vidwrap"><video controls preload="metadata" playsinline poster="${v.poster}" aria-label="${esc(v.title)}">${SRC(v.src)}${v.vtt?`<track kind="captions" srclang="${LANG}" label="${LANG==='ar'?'العربية':'English'}" src="${v.vtt}" default>`:''}</video></div>`}
function welcome(){
 document.title=L('Welcome')+' · '+L('Leadership Academy courses');
 $('#main').innerHTML=`<section class="hero" aria-labelledby="wt"><div class="in"><div>
 <div class="label">${L('Start here')}</div><h1 id="wt">${L('From Standards to Practice')}</h1>
 <p>${L('Welcome. Before you begin, watch this six-minute introduction. It explains why Kuwait is developing its school leaders against the School Leadership Standards, and how these courses help you lead a better school.')}</p>
 <form class="dlg" style="padding:0;margin:0 0 20px" id="nameform"><label for="nm" style="display:block;font-weight:600;margin-bottom:8px">${L('Your name (optional, printed on your forms)')}</label><input id="nm" type="text" autocomplete="name" value="${esc(S.name||'')}" style="width:100%;max-width:420px;font:inherit;padding:12px 14px;border-radius:10px;border:0"></form>
 <div class="acts"><button class="btn lime" id="startbtn">${ic('right')} ${L('Start learning')}</button></div>
 <div class="meta"><span>${L('7 courses · 39 modules')}</span><span>${L('Works on phone and laptop')}</span><span>${L('Your progress is saved on this device')}</span></div>
 </div><div>${introVideo()}<div class="meta"><span>${L('From Standards to Practice · 6 min 15 s · English captions')}</span></div></div></div></section>`;
 $('#startbtn').onclick=()=>{S.name=$('#nm').value.trim();S.seen=1;save();const v=$('video');if(v&&v.currentTime>200)mark('START',0);go('#/home');route()};
 $('#nameform').onsubmit=e=>{e.preventDefault();$('#startbtn').click()};
 const v=$('video');v.addEventListener('ended',()=>mark('START',0));
 focusMain();
}

/* ---------- home ---------- */
function thumbStyle(m){return m.thumb?`style="background-image:url('${m.thumb}')"`:''}
function modCard(c,m){
 const p=modPct(m),n=m.steps.length;const st=!n?`<span class="status">${L('Coming soon')}</span>`:p>=1?`<span class="status ok">${ic('check')} ${L('Completed')}</span>`:p>0?`<span class="status ip">${L('In progress')} · ${P(p)}</span>`:`<span class="status">${L('Not started')}</span>`;
 const href=n?`#/m/${m.id}/${firstOpen(m)}`:'#/course/'+c.id;
 return `<a class="mod ${n?'':'soon'}" href="${href}" aria-label="${esc(m.id+' '+m.title)}. ${!n?L('Coming soon'):p>=1?L('Completed'):p>0?L('{0} complete',P(p)):L('Not started')}">
 <div class="thumb" ${thumbStyle(m)}>${p>=1?`<span class="done">${ic('check')}</span>`:''}<span class="tb"><i style="width:${P(p)}"></i></span></div>
 <div class="body"><h3>${esc(m.title)}</h3>${st}</div></a>`}
function firstOpen(m){for(let i=0;i<m.steps.length;i++)if(!done(m.id,i))return i;return 0}
function lastPlace(){const l=S.last;if(!l)return null;const [c,m]=modById(l.m)||[];return m?{c,m,i:l.i}:null}
function home(){
 document.title=L('My learning')+' · '+L('Leadership Academy courses');
 const t=totals(),lp=lastPlace();
 const badges=CAT.courses.filter(c=>c.badge).map(c=>{const on=coursePct(c)>=1;return `<span class="badge ${on?'on':''}"><span class="dot">${ic(on?'check':'star')}</span>${esc(c.badge)}${on?'':` <span class="sr">${L('(not yet earned)')}</span>`}</span>`}).join('');
 $('#main').innerHTML=`
 <section class="hero" aria-labelledby="ht"><div class="in"><div>
  <div class="label">${L('School Leadership Programme · Kuwait')}</div>
  <h1 id="ht">${L('From Standards to Practice')}</h1>
  <p>${L('Seven courses and thirty-nine modules built on Kuwait’s School Leadership Standards. Learn, reflect, apply it in your own school, and keep growing.')}</p>
  <div class="acts">${lp?`<a class="btn lime" href="#/m/${lp.m.id}/${lp.i}">${ic('play')} ${L('Continue: {0}',esc(lp.m.id))}</a>`:`<a class="btn lime" href="#/m/${CAT.courses[0].modules[0].id}/0">${ic('play')} ${L('Start here')}</a>`}<button class="btn cream" id="introbtn">${ic('video')} ${L('Watch the introduction')}</button>${TK?`<a class="btn cream" href="#/tools">${ic('task')} ${L('Toolkit')}</a>`:''}</div>
 </div><div>${introVideo()}</div></div></section>
 <section class="card offcard" aria-label="${L('Use without internet')}" id="offhome"></section>
 ${TK?`<section class="card tkband" aria-label="${L('Toolkit')}"><div><div class="label">${L('Toolkit')}</div><h2>${L('Tools for your school')}</h2><p>${L('Standards at a glance, a self-assessment with a results chart, your first 90 days, a weekly plan and meeting kit, and all your forms in one place.')}</p></div><a class="btn lime" href="#/tools">${L('Open the toolkit')} ${ic('right')}</a></section>`:''}
 <section class="summary" aria-label="${L('Your progress')}">
  <div class="card sumcard"><div class="label">${L('Your progress')}</div><h2>${L('{0} of {1} modules completed',t.md,t.mods)}</h2>
   <div class="bigbar" role="progressbar" aria-label="${L('All courses')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t.pct*100)}"><i style="width:${P(t.pct)}"></i></div><div style="font-size:.95rem;color:var(--ink2)">${L('{0} of all the steps in the programme',P(t.pct))}</div>
   <div class="minis">${CAT.courses.filter(c=>c.modules.some(m=>m.steps.length)).map(c=>`<div class="mini"><a href="#/course/${c.id}">${esc(c.short)}</a> · ${P(coursePct(c))}<div class="bar"><i style="width:${P(coursePct(c))}"></i></div></div>`).join('')}</div></div>
  <div class="card sumcard"><div class="label">${L('Badges')}</div><h2>${L('One for each course')}</h2><p style="margin:0;color:var(--ink2)">${L('Complete every step of a course to earn its badge.')}</p><div class="badges">${badges}</div></div>
 </section>
 ${CAT.courses.map(c=>`<section class="course" aria-labelledby="c_${c.id}"><div class="chead"><div><div class="label">${esc(c.label)}</div><h2 id="c_${c.id}"><a href="#/course/${c.id}" style="color:inherit;text-decoration:none">${esc(c.title)}</a></h2></div>
  <div class="cp"><div class="bar" aria-hidden="true"><i style="width:${P(coursePct(c))}"></i></div><span>${P(coursePct(c))} · ${L(c.modules.length>1?'{0} modules':'{0} module',c.modules.length)}</span></div></div>
  <div class="grid">${c.modules.map(m=>modCard(c,m)).join('')}</div></section>`).join('')}
 <footer class="foot"><span><a href="../">${L('Leadership Academy home')}</a> · <a href="../app/">${L('Standards App')}</a></span><span>${L('World Learning Services · in Kuwait with Averroes')}</span><span>${L('Built on the Ministry of Education’s School Leadership Standards (2024), the Guidebook for Public Schools and the Job Description Cards')}</span></footer>`;
 offlinePanel($('#offhome'),true);
 $('#introbtn').onclick=()=>{const v=$('.hero video');v.scrollIntoView({behavior:'smooth',block:'center'});v.focus();v.play().catch(()=>{})};
 $('.hero video').addEventListener('ended',()=>mark('START',0));
 refreshProgress();focusMain();
}

/* ---------- course page ---------- */
function coursePage(id){
 const c=CAT.courses.find(x=>x.id===id);if(!c)return home();
 document.title=c.title+' · '+L('Leadership Academy courses');
 $('#main').innerHTML=`<nav class="crumbs" style="margin-top:20px" aria-label="${L('Breadcrumb')}"><a href="#/home">${L('My learning')}</a> › ${esc(c.short)}</nav>
 <section class="cpage"><div><div class="label">${esc(c.label)}</div><h1 class="serif" style="font-size:clamp(2.4rem,4.6vw,3.8rem);margin:10px 0 14px">${esc(c.title)}</h1><p style="font-size:1.1rem;color:var(--ink2);max-width:40em">${esc(c.desc||'')}</p>
 <div style="display:flex;align-items:center;gap:12px;max-width:420px"><div class="bar"><i style="width:${P(coursePct(c))}"></i></div><b>${P(coursePct(c))}</b></div></div>
 <img src="${c.thumb}" alt=""></section>
 <div class="grid">${c.modules.map(m=>modCard(c,m)).join('')}</div>
 ${c.modules.every(m=>!m.steps.length)?`<p class="notice" style="margin-top:20px">${L('The modules of this course are being prepared. They will appear here when they are ready.')}</p>`:''}`;
 refreshProgress();focusMain();
}

/* ---------- module player ---------- */
const MODC={};async function loadMod(id){const k=id+(LANG==='ar'?'.ar':'');if(!MODC[k])MODC[k]=await loadData('data/m/'+k+'.json',()=>window.WLS_MOD[k]);MODS[id]=MODC[k];return MODC[k]}
function closeDrawer(){$('.side')?.classList.remove('open');$('.scrim')?.remove()}
async function player(id,i){
 const [c,mi]=modById(id);if(!mi)return home();
 const M=await loadMod(id);i=Math.max(0,Math.min(i,M.steps.length-1));const st=M.steps[i];
 S.last={m:id,i};save();
 document.title=`${st.title} · ${id} · ${L('Leadership Academy courses')}`;
 let grp='';const list=M.steps.map((s,k)=>{let g='';if(s.grp&&s.grp!==grp){grp=s.grp;g=`<li class="grp" aria-hidden="true">${esc(grp)}</li>`}
  return g+`<li><a href="#/m/${id}/${k}" ${k===i?'aria-current="step"':''}><span class="st ${done(id,k)?'ok':''}">${done(id,k)?ic('check'):''}</span><span>${esc(s.title)}<span class="sr">${done(id,k)?L(', done'):''}</span></span></a></li>`}).join('');
 const mp=modPct(mi);
 $('#main').innerHTML=`<div class="player">
 <nav class="side card" aria-label="${L('Steps in this module')}" id="side"><div style="display:flex;justify-content:space-between;align-items:center"><div class="label" style="margin-inline-start:6px">${esc(c.short)} · ${esc(id)}</div><button class="iconbtn drawerbtn" id="closeside" aria-label="${L('Close the list of steps')}">${ic('close')}</button></div>
  <h2>${esc(mi.title)}</h2><div class="mbar"><div class="bar"><i style="width:${P(mp)}"></i></div><span>${P(mp)}</span></div><ol class="steps">${list}</ol></nav>
 <div class="stage"><div class="crumbs" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><button class="btn sm ghost drawerbtn" id="openside" aria-controls="side">${ic('menu')} ${L('Steps')} · ${M.steps.filter((s,k)=>done(id,k)).length}/${M.steps.length}</button><a href="#/home">${L('My learning')}</a> › <a href="#/course/${c.id}">${esc(c.short)}</a> › ${esc(id)}</div>
 <article class="card stepcard" aria-labelledby="sth">
  <div class="printhead"><span><b>${esc(id)} ${esc(mi.title)}</b><br>${esc(st.title)}</span><span>${esc(S.name||L('Name: ____________________'))}<br>${L('Printed {0}',new Date().toLocaleDateString(DL()))}</span><img src="img/wls.png" alt=""></div>
  <div class="label">${esc(st.grp||'')}${st.grp?' · ':''}${L('Step {0} of {1}',i+1,M.steps.length)}</div><h1 id="sth">${esc(st.title)}</h1>
  <div id="stepbody"></div></article>
 <nav class="navbar" aria-label="${L('Step navigation')}">${i>0?`<a class="btn ghost" href="#/m/${id}/${i-1}">${ic('left')}<span>${L('Previous')}<small>${esc(M.steps[i-1].title)}</small></span></a>`:'<span></span>'}
 ${i<M.steps.length-1?`<a class="btn nx" href="#/m/${id}/${i+1}" id="nextbtn"><span>${L('Next')}<small>${esc(M.steps[i+1].title)}</small></span>${ic('right')}</a>`:nextModuleBtn(c,mi)}</nav></div></div>`;
 $('#openside').onclick=()=>{$('#side').classList.add('open');const s=document.createElement('div');s.className='scrim';s.onclick=closeDrawer;document.body.append(s);$('#closeside').focus()};
 $('#closeside').onclick=()=>{closeDrawer();$('#openside').focus()};
 renderStep(id,i,st,$('#stepbody'));
 refreshProgress();focusMain();
}
function nextModuleBtn(c,m){const all=CAT.courses.flatMap(x=>x.modules.filter(y=>y.steps.length));const k=all.findIndex(x=>x.id===m.id);const n=all[k+1];return n?`<a class="btn lime" href="#/m/${n.id}/0"><span>${L('Next module')}<small>${esc(n.id+' '+n.title)}</small></span>${ic('right')}</a>`:`<a class="btn lime" href="#/home">${L('Back to My learning')}</a>`}
const printBtn=(label)=>`<button class="btn sm ghost" data-print>${ic('print')} ${label||L('Print')}</button>`;
function wirePrint(el){$$('[data-print]',el).forEach(b=>b.onclick=()=>{$$('textarea',el).forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'});window.print()})}
function cleanHTML(h){return String(h||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+="[^"]*"/gi,'').replace(/<table/g,'<div class="tw"><table').replace(/<\/table>/g,'</table></div>')}

function renderStep(mid,i,st,el){
 const T=st.t;
 if(T==='video'){
  el.innerHTML=`<div class="vidwrap" style="max-width:960px"><video controls preload="metadata" playsinline ${st.poster?`poster="${st.poster}"`:''}>${SRC(st.src)}${st.vtt?`<track kind="captions" srclang="${LANG}" label="${LANG==='ar'?'العربية':'English'}" src="${st.vtt}" default>`:''}</video></div>
  <p class="notice" style="max-width:960px;margin-top:16px">${st.note?esc(st.note):L('The text of this video is in the next step, so you can read it at your own pace.')}</p>${st.tx?`<details class="vtx" style="max-width:960px"><summary>${L('Read the video text')}</summary><div class="prose">${st.tx}</div></details>`:''}
  <div class="toolrow">${done(mid,i)?`<span class="status ok">${ic('check')} ${L('Watched')}</span>`:`<button class="btn sm ghost" id="mw">${ic('check')} ${L('Mark as watched')}</button>`}</div>`;
  const v=$('video',el);v.addEventListener('timeupdate',()=>{if(!done(mid,i)&&v.duration&&v.currentTime/v.duration>.9){mark(mid,i);say(L('Video marked as watched'))}});
  $('#mw',el)&&($('#mw',el).onclick=()=>{mark(mid,i);renderStep(mid,i,st,el);say(L('Marked as watched'))});return}
 if(T==='page'||T==='start'||T==='app'){
  el.innerHTML=`<div class="prose">${cleanHTML(st.html)}</div><div class="toolrow noprint">${printBtn(L('Print this page'))}</div>`;wirePrint(el);
  $$('a[href^="http"]',el).forEach(a=>{a.target='_blank';a.rel='noopener';if(!a.querySelector('.sr'))a.insertAdjacentHTML('beforeend',`<span class="sr"> ${L('(opens in a new tab)')}</span>`)});
  $$('a[data-step]',el).forEach(a=>a.href=`#/m/${mid}/${a.dataset.step}`);
  if(!done(mid,i))mark(mid,i);return}
 if(T==='file'){el.innerHTML=`<div class="prose">${cleanHTML(st.html)}</div><div class="filecard">${ic('page')}<div style="flex:1"><b>${esc(st.fname)}</b><span style="color:var(--ink2);font-size:.95rem">${L('Word document. Open it on your laptop to print or fill in.')}</span></div><a class="btn sm" href="${st.href}" download id="dl">${L('Download')}</a></div>`;$('#dl',el).onclick=()=>{if(!done(mid,i))mark(mid,i)};return}
 if(T==='quiz'||T==='check')return renderQuiz(mid,i,st,el);
 if(T==='rating'||T==='sa')return renderRating(mid,i,st,el);
 if(T==='form')return renderForm(mid,i,st,el);
 if(T==='task')return renderTask(mid,i,st,el);
 if(T==='reflect')return renderReflect(mid,i,st,el);
 el.innerHTML=`<p>${L('This step is not available.')}</p>`;
}

function renderQuiz(mid,i,st,el){
 const key=mid+':'+i;const D=S.data[key]=S.data[key]||{a:{}};const final=st.t==='check',pass=st.pass||0.8;
 /* A Check built on question pools draws one question from each pool for every attempt, as Moodle does */
 if(st.pools&&!(D.pick&&D.pick.length===st.pools.length)){D.pick=st.pools.map(p=>Math.floor(Math.random()*p.length));save()}
 const qs=st.pools?st.pools.map((p,k)=>p[D.pick[k]]||p[0]):st.qs;
 el.innerHTML=`<div class="prose" style="margin-bottom:18px">${cleanHTML(st.intro||'')}</div>
 <form id="qf" class="noprint-not">${qs.map((q,k)=>`<fieldset class="q" id="q${k}"><legend>${k+1}. ${esc(q.q)}</legend><div class="opts">${q.o.map((o,j)=>`<label class="opt" id="o${k}_${j}"><input type="radio" name="q${k}" value="${j}" ${D.a[k]==j?'checked':''} ${!final&&D.a[k]==q.c?'disabled':''}><span>${esc(o)}</span></label>`).join('')}</div><div class="fbx" id="fb${k}" aria-live="polite"></div></fieldset>`).join('')}
 ${final?`<div class="toolrow"><button class="btn lime" type="submit">${ic('check')} ${L('Submit my answers')}</button><button class="btn ghost" type="button" id="retry">${L('Try again')}</button></div><div id="res"></div>`:''}</form>`;
 const show=(k)=>{const q=qs[k],a=D.a[k];if(a==null)return;const ok=a==q.c;$$(`#q${k} .opt`,el).forEach((o,j)=>{o.classList.toggle('right',j==q.c&&ok);o.classList.toggle('wrong',j==a&&!ok)});
  const f=$('#fb'+k,el);f.innerHTML=`<div class="fb ${ok?'right':'wrong'}"><b>${ok?L('Right.'):L('Not quite.')}</b>${!ok&&!final?` <span>${L('You can choose another answer.')}</span>`:''} ${esc(q.fb?(q.fb[a]||''):ok?(q.fr||''):(q.fw||''))}${q.e?`<div style="margin-top:6px">${esc(q.e)}</div>`:''}</div>`};
 const finish=()=>{const n=qs.length,got=qs.filter((q,k)=>D.a[k]!=null).length;if(got===n){if(st.after&&!$('#qafter',el))$('#qf',el).insertAdjacentHTML('beforeend',`<div class="prose" id="qafter" style="margin-top:18px">${cleanHTML(st.after)}</div>`);if(!done(mid,i)){mark(mid,i);say(L('All questions answered. Step complete.'))}}};
 if(!final){finish();qs.forEach((q,k)=>{show(k);$$(`input[name=q${k}]`,el).forEach(r=>r.onchange=()=>{D.a[k]=+r.value;save();if(D.a[k]==q.c)$$(`input[name=q${k}]`,el).forEach(x=>x.disabled=true);show(k);finish()})})}
 else{
  /* The Check: one question at a time, two attempts, review with feedback at the end (as the module videos describe). */
  D.att=D.att||0;D.cur=D.cur||0;const N=qs.length,need=Math.ceil(pass*N);
  const fs=$$('fieldset.q',el);
  const page=()=>{const rev=D.sub!=null;fs.forEach((f,k)=>{f.hidden=!rev&&k!==D.cur});$('#qnav',el).hidden=rev;
   if(!rev){$('#qpos',el).textContent=L('Question {0} of {1}',D.cur+1,N);$('#qprev',el).disabled=D.cur===0;const last=D.cur===N-1;$('#qnext',el).hidden=last;$('#qsub',el).hidden=!last;
    $('#qbar i',el).style.width=P(qs.filter((q,k)=>D.a[k]!=null).length/N)}};
  $('#qf .toolrow',el).remove();
  $('#qf',el).insertAdjacentHTML('afterbegin',`<div class="qtop" id="qnav"><span class="label" id="qpos"></span><div class="bar" id="qbar" aria-hidden="true"><i style="width:0"></i></div><span class="label">${L('Attempt {0} of 2',Math.min(D.att+1,2))}</span></div>`);
  $('#qf',el).insertAdjacentHTML('beforeend',`<div class="toolrow" id="qbtns"><button class="btn ghost" type="button" id="qprev">${ic('left')} ${L('Previous question')}</button><button class="btn" type="button" id="qnext">${L('Next question')} ${ic('right')}</button><button class="btn lime" type="submit" id="qsub">${ic('check')} ${L('Submit my answers')}</button></div><div id="res"></div>`);
  const res=()=>{if(D.sub==null){$('#qbtns',el).hidden=false;return}$('#qbtns',el).hidden=true;const sc=qs.filter((q,k)=>D.a[k]==q.c).length,ok=sc>=need;
   const used=D.att>=2&&!ok;
   $('#res',el).innerHTML=`<div class="score" role="status"><b>${sc} / ${N}</b><span>${ok?L('Passed. Well done.'):used?L('You need {0} to pass, and you have used your two attempts. Go back over the lessons and the feedback below, and talk to your Master Mentor. When you are ready, start the Check again.',need):L('You need {0} to pass. Look at the feedback below, then use your second attempt.',need)}</span></div>
   ${ok?'':`<div class="toolrow"><button class="btn ghost" type="button" id="retry">${used?L('Start the Check again'):L('Use my second attempt')}</button></div>`}<h2 class="serif" style="font-size:1.6rem;margin:22px 0 6px">${L('Review your answers')}</h2>`;
   $$('input[type=radio]',el).forEach(x=>x.disabled=true);qs.forEach((q,k)=>show(k));
   const r=$('#retry',el);if(r)r.onclick=()=>{if(used)D.att=0;D.a={};D.sub=null;D.cur=0;delete D.pick;save();renderQuiz(mid,i,st,el);focusMain()};
   if(ok&&!done(mid,i))mark(mid,i,{score:sc+'/'+N})};
  $$('input[type=radio]',el).forEach(r=>r.onchange=()=>{D.a[+r.name.slice(1)]=+r.value;save();page()});
  $('#qprev',el).onclick=()=>{D.cur=Math.max(0,D.cur-1);save();page();$('#q'+D.cur+' input',el)?.focus()};
  $('#qnext',el).onclick=()=>{if(D.a[D.cur]==null){say(L('Choose an answer first'));return}D.cur=Math.min(N-1,D.cur+1);save();page();$('#q'+D.cur+' input',el)?.focus()};
  $('#qf',el).onsubmit=e=>{e.preventDefault();const miss=qs.findIndex((q,k)=>D.a[k]==null);if(miss>=0){D.cur=miss;page();say(L('Please answer question {0}',miss+1));return}D.sub=Date.now();D.att=(D.att||0)+1;save();page();res();$('#res',el).scrollIntoView({block:'start'})};
  page();res();
 }
}

function renderRating(mid,i,st,el){
 const key=mid+':'+i;const D=S.data[key]=S.data[key]||{};const sa=st.t==='sa';
 el.innerHTML=`<div class="prose" style="margin-bottom:18px">${cleanHTML(st.intro||'')}</div>
 <form class="form" id="rf">${st.items.map((it,k)=>it.kind==='text'?`<div class="fld"><label class="l" for="r${k}">${esc(it.q)}</label><textarea id="r${k}">${esc(D[k]||'')}</textarea></div>`:
 `<fieldset class="fld"><legend class="l">${sa?`<span class="label" style="display:block;margin-bottom:4px">${esc(it.code||'')}</span>`:''}${esc(it.q)}</legend><div class="scale">${it.o.map((o,j)=>`<label><input type="radio" name="r${k}" value="${j}" ${D[k]==j?'checked':''}> ${esc(o)}</label>`).join('')}</div></fieldset>`).join('')}
 <div class="toolrow"><button class="btn lime" type="submit">${ic('check')} ${L('Save my answers')}</button>${printBtn()}</div><div id="rres"></div></form>`;wirePrint(el);
 const growth=()=>{if(st.cmp==null||!D.saved)return '';const B=S.data[mid+':'+st.cmp]||{};const before=MODS[mid].steps[st.cmp];if(!B.saved)return `<p class="notice" style="margin-top:16px">${L('Answer the confidence check at the start of the module to see how much you have grown.')}</p>`;
  const rows=before.items.map((it,k)=>{if(it.kind==='text')return '';let j=st.items.findIndex(x=>x.q===it.q);if(j<0)j=st.items.filter(x=>x.kind!=='text').length===before.items.filter(x=>x.kind!=='text').length?k:-1;if(j<0||D[j]==null||B[k]==null)return '';const b0=+it.o[B[k]],a0=+st.items[j].o[D[j]];if(isNaN(b0)||isNaN(a0))return '';
   return `<div class="row"><span>${esc(it.q)}</span><div class="bars" aria-label="${L('Before {0} of 5, now {1} of 5',b0,a0)}"><span style="width:${b0*20}%"></span><span class="a" style="width:${a0*20}%"></span></div></div>`}).join('');
  return rows?`<div class="growth"><h3>${L('How much you have grown')}</h3><div class="key"><span><i></i>${L('Before the module')}</span><span><i class="a"></i>${L('Now')}</span></div>${rows}</div>`:''};
 const pathway=()=>{if(!st.path||!D.saved)return '';const k=D[1];const sid=['S1','S2','S3','S4','S5'][k];const fm=CAT.courses.find(c=>c.id==='F');const nx=fm.modules.find(m=>m.steps.length&&modPct(m)<1);const sc=CAT.courses.find(c=>c.id===sid);
  return `<div class="growth"><h3>${L('Your suggested pathway')}</h3><ol><li>${nx?`${L('Foundations:')} <a href="#/m/${nx.id}/0">${esc(nx.id+' '+nx.title)}</a>`:L('Foundations: completed')}</li>${sc?`<li>${L('Then')} <a href="#/course/${sc.id}">${esc(sc.short+': '+sc.title)}</a></li>`:''}<li>${L('Then the other Standards, in any order.')}</li></ol><p style="margin:0;color:var(--ink2)">${L('Talk this through with your Master Mentor at your first meeting.')}</p></div>`};
 const result=()=>{if(!sa){if(D.saved)$('#rres',el).innerHTML=growth()+pathway();return}if(!D.saved)return;const pts=[3,2,1,0];let s=0,n=0;st.items.forEach((it,k)=>{if(it.kind==='text')return;n++;s+=D[k]!=null?(pts[D[k]]||0):0});const mx=n*3,pc=Math.round(s/mx*100);
  $('#rres',el).innerHTML=`<div class="score" role="status"><b>${s} / ${mx}</b><span>${pc}% · ${pc>=80?L('A strength'):pc>=60?L('Developing'):L('A priority to look at first')}</span></div><div class="prose">${cleanHTML(st.after||'')}</div>`};
 $('#rf',el).onsubmit=e=>{e.preventDefault();let miss=0;st.items.forEach((it,k)=>{if(it.kind==='text'){D[k]=$('#r'+k,el).value;return}const r=$(`input[name=r${k}]:checked`,el);if(r)D[k]=+r.value;else if(it.req!==false)miss++});
  if(miss){say(L('{0} still to answer',miss));return}D.saved=Date.now();save();mark(mid,i);result();say(L('Saved'))};result();
}

function fieldHTML(f,k,v){const id='f'+k;const hint=f.hint?`<span class="hint">${esc(f.hint)}</span>`:'';
 if(f.type==='textarea')return `<div class="fld" data-k="${k}"><label class="l" for="${id}">${esc(f.name)}${hint}</label><textarea id="${id}">${esc(v||'')}</textarea></div>`;
 if(f.type==='date')return `<div class="fld" data-k="${k}"><label class="l" for="${id}">${esc(f.name)}${hint}</label><input type="date" id="${id}" value="${esc(v||'')}"></div>`;
 const note=f.dep?`<p class="depnote" hidden>${esc(f.dep.empty||'')}</p>`:'';
 if(f.type==='radiobutton'||f.type==='menu')return `<fieldset class="fld" data-k="${k}"><legend class="l">${esc(f.name)}${hint}</legend>${note}${f.opts.map((o,j)=>`<label class="ch" data-i="${j}"><input type="radio" name="${id}" value="${esc(o)}" ${pickR(v,f.opts)===j?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`;
 if(f.type==='checkbox')return `<fieldset class="fld" data-k="${k}"><legend class="l">${esc(f.name)}${hint}</legend>${note}${f.opts.map((o,j)=>`<label class="ch" data-i="${j}"><input type="checkbox" name="${id}" value="${esc(o)}" ${pickC(v,f.opts).includes(j)?'checked':''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`;
 return `<div class="fld" data-k="${k}"><label class="l" for="${id}">${esc(f.name)}${hint}</label><input type="text" id="${id}" value="${esc(v||'')}"></div>`}
/* Rules that make one answer depend on another (as in the Moodle forms): show only the options that fit what was chosen above. */
function formRules(el,fields){
 const box=k=>$(`.fld[data-k="${k}"]`,el);const checked=k=>$$(`.fld[data-k="${k}"] input:checked`,el);
 const apply=()=>{fields.forEach((f,k)=>{if(!f.dep)return;let ok;
   if(f.dep.kind==='map'){const set=new Set();checked(f.dep.src).forEach(x=>(f.dep.map[+x.closest('label').dataset.i]||[]).forEach(r=>set.add(r)));ok=j=>set.has(j)}
   else if(f.dep.kind==='ticked'){const vals=new Set();f.dep.src.forEach(s=>s!=null&&checked(s).forEach(x=>vals.add(x.value)));ok=j=>vals.has(f.opts[j])}
   else if(f.dep.kind==='prefix'){const c=checked(f.dep.src)[0];const n=c?c.value.trim().charAt(0):'';ok=j=>!!n&&f.opts[j].startsWith(n+'.')}
   let any=false;$$('label.ch',box(k)).forEach(l=>{const y=ok(+l.dataset.i);l.hidden=!y;if(y)any=true;else{const i=$('input',l);if(i.checked)i.checked=false}});
   const nt=$('.depnote',box(k));if(nt)nt.hidden=any})};
 fields.forEach((f,k)=>{if(!f.auto)return;$$(`.fld[data-k="${f.auto.src}"] input`,el).forEach(r=>r.addEventListener('change',()=>{const i=+r.closest('label').dataset.i;const t=f.auto.map?f.auto.map[i]:i;const tgt=$(`.fld[data-k="${k}"] label.ch[data-i="${t}"] input`,el);if(tgt){tgt.checked=true}}))});
 $$('input',el).forEach(x=>x.addEventListener('change',apply));apply();return apply}
/* Choices are saved by their position, so answers stay correct when the language changes (older saves stored the wording). */
const pickR=(v,opts)=>typeof v==='number'?v:(v?opts.indexOf(v):-1);
const pickC=(v,opts)=>(v||[]).map(x=>typeof x==='number'?x:opts.indexOf(x)).filter(x=>x>=0);
function readFields(el,fields){const o={};fields.forEach((f,k)=>{const id='f'+k;if(f.type==='checkbox')o[k]=$$(`input[name=${id}]:checked`,el).map(x=>+x.closest('label').dataset.i);else if(f.type==='radiobutton'||f.type==='menu'){const c=$(`input[name=${id}]:checked`,el);o[k]=c?+c.closest('label').dataset.i:''}else o[k]=$('#'+id,el).value});return o}
function renderForm(mid,i,st,el){
 const key=mid+':'+i;const D=S.data[key]=S.data[key]||{};
 el.innerHTML=`<div class="prose" style="margin-bottom:14px">${cleanHTML(st.intro||'')}</div>
 <p class="notice noprint">${L('Fill in the form here and press <b>Save</b>. Your answers stay on this device. Use <b>Print</b> to print it or save it as a PDF for your mentor. You can also print it blank and fill it in by hand.')}</p>
 <form class="form" id="ff" style="margin-top:20px">${st.fields.map((f,k)=>fieldHTML(f,k,D[k])).join('')}
 <div class="toolrow"><button class="btn lime" type="submit">${ic('check')} ${L('Save')}</button>${printBtn(L('Print my form'))}<button class="btn sm ghost" type="button" id="blank">${ic('print')} ${L('Print a blank copy')}</button>${TK?TK.formButtons():''}<span class="saved" id="sv" role="status"></span></div></form>`;wirePrint(el);
 const reapply=formRules(el,st.fields);
 if(TK)TK.wireForm(el,mid,i,st,D,()=>renderForm(mid,i,st,el));
 $('#ff',el).onsubmit=e=>{e.preventDefault();Object.assign(D,readFields(el,st.fields));save();const filled=Object.values(D).filter(v=>Array.isArray(v)?v.length:String(v).trim()).length;if(filled)mark(mid,i);$('#sv',el).textContent=L('Saved {0}',new Date().toLocaleTimeString(DL(), {hour:'2-digit',minute:'2-digit'}))};
 $('#blank',el).onclick=()=>{const f=$('#ff',el).cloneNode(true);$$('label.ch',f).forEach(l=>l.hidden=false);$$('.depnote',f).forEach(n=>n.hidden=true);$$('input[type=radio],input[type=checkbox]',f).forEach(x=>x.checked=false);$$('input[type=text],input[type=date]',f).forEach(x=>x.value='');$$('textarea',f).forEach(x=>{x.textContent='';x.style.height='9em'});const keep=$('#ff',el);keep.replaceWith(f);window.print();f.replaceWith(keep)};
}
function renderTask(mid,i,st,el){
 const RB=(st.rubric&&st.rubric.length)?st.rubric:(TK&&TK.fallbackRubric?TK.fallbackRubric(mid):null);
 const key=mid+':'+i;const D=S.data[key]=S.data[key]||{};
 el.innerHTML=`<div class="prose">${cleanHTML(st.intro||'')}</div>
 ${RB&&RB.length?`<h2 class="serif" style="font-size:1.8rem;margin:26px 0 8px">${L('How your mentor will assess it')}</h2><div class="tw"><table class="rubric"><thead><tr><th scope="col">${L('Criterion')}</th>${RB[0].levels.map((l,k)=>`<th scope="col">${L('Level {0}',k+1)}</th>`).join('')}</tr></thead><tbody>${RB.map(r=>`<tr><th scope="row" style="background:var(--bg3);color:var(--ink)">${esc(r.c)}</th>${r.levels.map(l=>`<td>${esc(l)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}
 <form class="form noprint" id="tf" style="margin-top:22px"><div class="fld"><label class="l" for="tn">${L('My answer')}</label><textarea id="tn">${esc(D.n||'')}</textarea></div>
 <label class="ch"><input type="checkbox" id="tdone" ${done(mid,i)?'checked':''}> <span><b>${L('I have completed this task in my school and shared it with my mentor.')}</b></span></label>
 <div class="toolrow"><button class="btn lime" type="submit">${ic('check')} ${L('Save')}</button>${printBtn(L('Print the task and rubric'))}</div><p class="notice">${L('Your answer stays on this device. Print the task and rubric to take to your meeting with your Master Mentor. In the full programme, you upload your evidence in Moodle and your mentor signs it off there.')}</p></form>`;wirePrint(el);
 $('#tf',el).onsubmit=e=>{e.preventDefault();D.n=$('#tn',el).value;save();if($('#tdone',el).checked){mark(mid,i);say(L('Task marked as done'))}else{delete S.steps[key];save();refreshProgress();say(L('Saved'))}};
}
function renderReflect(mid,i,st,el){
 const key=mid+':'+i;const D=S.data[key]=S.data[key]||{};
 el.innerHTML=`<div class="prose">${cleanHTML(st.intro||'')}</div><form class="form" id="xf" style="margin-top:18px"><div class="fld"><label class="l" for="xr">${L('My reflection')}</label><textarea id="xr" style="min-height:170px">${esc(D.r||'')}</textarea></div>
 <div class="toolrow"><button class="btn lime" type="submit">${ic('check')} ${L('Save')}</button>${printBtn()}<span class="saved" id="xs" role="status"></span></div><p class="notice noprint">${L('Your reflection stays private on this device. To share it with other principals, post it in your mentor group or in this module’s forum in Moodle.')}</p></form>`;wirePrint(el);
 $('#xf',el).onsubmit=e=>{e.preventDefault();D.r=$('#xr',el).value;save();if(D.r.trim())mark(mid,i);$('#xs',el).textContent=L('Saved')};
}


/* ---------- offline use ---------- */
const WEB=location.protocol==='https:'||location.protocol==='http:';
let instEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEvt=e;$$('[data-install]').forEach(b=>b.hidden=false)});
if(WEB&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
const OFF={busy:false,done:0,total:0,bytes:0,all:0};
async function mediaList(){const M=await loadData('data/media.json',()=>window.WLS_MEDIA);return M.filter(m=>!m.l||m.l===LANG)}
async function offlineStatus(){if(!WEB||!('caches' in window))return {web:false};const L=await mediaList();const c=await caches.open('wls-media-v2');const keys=new Set((await c.keys()).map(r=>new URL(r.url).pathname));
 const base=new URL('.',location.href).pathname;let have=0,hb=0,all=0;for(const m of L){all+=m.b;if(keys.has(base+m.u)){have++;hb+=m.b}}return {web:true,have,n:L.length,hb,all}}
const MB=b=>L('{0} MB',Math.round(b/1048576));
async function downloadOffline(onp){if(OFF.busy)return;OFF.busy=true;try{
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 const L=await mediaList();const c=await caches.open('wls-media-v2');const base=new URL('.',location.href).pathname;const keys=new Set((await c.keys()).map(r=>new URL(r.url).pathname));
 const todo=L.filter(m=>!keys.has(base+m.u));OFF.total=L.length;OFF.done=L.length-todo.length;OFF.all=L.reduce((a,m)=>a+m.b,0);OFF.bytes=L.filter(m=>keys.has(base+m.u)).reduce((a,m)=>a+m.b,0);onp&&onp();
 let i=0,fail=0;await Promise.all([0,1,2].map(async()=>{while(i<todo.length){const m=todo[i++];try{const r=await fetch(m.u,{cache:'no-store'});if(!r.ok)throw 0;await c.put(m.u,r);OFF.done++;OFF.bytes+=m.b}catch(e){fail++}onp&&onp()}}));
 return fail}finally{OFF.busy=false}}
async function removeOffline(){await caches.delete('wls-media-v2')}
function offlinePanel(el,compact){
 const draw=async()=>{if(!WEB){el.innerHTML=`<p style="margin:0;color:var(--ink2)">${L('You are using the copy saved in a folder. To use it on a phone without internet, open <b>academy.worldls.com.au/courses</b> on the phone and download it from there.')}</p>`;return}
  const st=await offlineStatus();const ready=st.have===st.n;
  if(compact&&ready){el.closest('.offcard')?.remove();return}
  el.innerHTML=`<div class="offrow"><div style="flex:1;min-width:220px"><b>${ready?L('Ready to use without internet'):OFF.busy?L('Saving on this device…'):L('Use it without internet')}</b>
   <div style="color:var(--ink2);font-size:.95rem;margin-top:4px">${ready?L('All {0} videos and files are saved on this device ({1}).',st.n,MB(st.all)):OFF.busy?L('{0} of {1} files · {2} of {3}. Keep this page open.',OFF.done,OFF.total,MB(OFF.bytes),MB(OFF.all)):L('Save all the videos on this device ({0}), so the App works with no connection.',MB(st.all))+' '+(st.have?L('{0} of {1} files are already saved.',st.have,st.n):L('Use Wi-Fi.'))}</div>
   ${OFF.busy||(!ready&&st.have)?`<div class="bar" style="margin-top:10px" role="progressbar" aria-label="${L('Saving for offline use')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round((OFF.busy?OFF.bytes/OFF.all:st.hb/st.all)*100)}"><i style="width:${P(OFF.busy?OFF.bytes/OFF.all:st.hb/st.all)}"></i></div>`:''}</div>
   <div class="toolrow" style="margin:0">${!ready&&!OFF.busy?`<button class="btn sm lime" data-dl>${st.have?L('Finish downloading'):L('Download for offline use')}</button>`:''}<button class="btn sm ghost" data-install ${instEvt?'':'hidden'}>${L('Install the App')}</button>${ready&&!compact?`<button class="btn sm ghost" data-rm>${L('Remove saved videos')}</button>`:''}</div></div>`;
  $$('[data-install]',el).forEach(b=>b.onclick=async()=>{if(!instEvt)return;instEvt.prompt();await instEvt.userChoice;instEvt=null;b.hidden=true});
  const d=$('[data-dl]',el);if(d)d.onclick=async()=>{say(L('Saving the videos on this device'));const f=await downloadOffline(()=>{if(!el.isConnected)return;clearTimeout(el._t);el._t=setTimeout(draw,150)});draw();say(f?L('{0} files could not be saved. Press Finish downloading to try again.',f):L('Ready to use without internet'))};
  const r=$('[data-rm]',el);if(r)r.onclick=async()=>{if(confirm(L('Remove the saved videos from this device? You can download them again later.'))){await removeOffline();draw()}}};
 draw();
}

/* ---------- dialogs ---------- */
function openDlg(html){const d=$('#dlg');d.innerHTML=html;d.showModal();$$('[data-close]',d).forEach(b=>b.onclick=()=>d.close());return d}
function wireShell(){
$('#langbtn').onclick=switchLang;
$('#setbtn').onclick=()=>{const s=S.set;const r=(n,v,l)=>`<label><input type="radio" name="${n}" value="${v}" ${(s[n]||'')==v?'checked':''}> ${l}</label>`;
 const d=openDlg(`<form class="dlg" method="dialog"><div style="display:flex;justify-content:space-between"><h2 id="dlgt">${L('Settings')}</h2><button class="iconbtn" data-close aria-label="${L('Close')}">${ic('close')}</button></div>
 <fieldset style="border:0;padding:0;margin:0 0 6px"><legend class="row">${L('Language')}</legend><div class="opts2"><label><input type="radio" name="lang" value="en" ${LANG==='en'?'checked':''}> English</label><label lang="ar"><input type="radio" name="lang" value="ar" ${LANG==='ar'?'checked':''}> العربية</label></div></fieldset>
 <label class="row" for="snm">${L('Your name, for printed forms')}</label><input id="snm" type="text" value="${esc(S.name||'')}" style="width:100%;font:inherit;padding:10px 12px;border:2px solid var(--line);border-radius:10px;background:var(--bg2);color:var(--ink);margin:6px 0 18px">
 <fieldset style="border:0;padding:0;margin:0"><legend class="row">${L('Text size')}</legend><div class="opts2">${r('fs','',L('Standard'))}${r('fs','1.15',L('Large'))}${r('fs','1.3',L('Larger'))}${r('fs','1.5',L('Largest'))}</div></fieldset>
 <fieldset style="border:0;padding:0;margin:0"><legend class="row">${L('Colours')}</legend><div class="opts2">${r('theme','',L('Light'))}${r('theme','dark',L('Dark'))}${r('theme','contrast',L('High contrast'))}</div></fieldset>
 <fieldset style="border:0;padding:0;margin:0"><legend class="row">${L('Reading')}</legend><div class="opts2">${r('spacing','',L('Normal spacing'))}${r('spacing','wide',L('Wider spacing'))}</div></fieldset>
 <fieldset style="border:0;padding:0;margin:0"><legend class="row">${L('Movement')}</legend><div class="opts2">${r('motion','',L('Normal'))}${r('motion','reduce',L('Reduce movement'))}</div></fieldset>
 <hr style="border:0;border-top:1px solid var(--line);margin:8px 0 18px"><div class="row">${L('Without internet')}</div><div id="offset" style="margin:6px 0 18px"></div>
 <hr style="border:0;border-top:1px solid var(--line);margin:8px 0 18px"><div class="row">${L('Your progress')}</div><p style="margin:4px 0 12px;color:var(--ink2);font-size:.95rem">${L('Progress is saved in this browser. To continue on another phone or laptop, save a progress file here and open it there.')}</p>
 <div class="toolrow" style="margin:0"><button type="button" class="btn sm" id="exp">${L('Save a progress file')}</button><label class="btn sm ghost" for="imp">${L('Open a progress file')}</label><input type="file" id="imp" accept=".json,application/json" class="sr"><button type="button" class="btn sm ghost" id="rst">${L('Start again')}</button></div>
 <div class="toolrow"><button class="btn lime" data-close>${L('Done')}</button></div></form>`);
 offlinePanel($('#offset',d),false);
 $$('input[type=radio]',d).forEach(x=>x.onchange=()=>{if(x.name==='lang'){d.close();if(x.value!==LANG)switchLang();return}S.set[x.name]=x.value;if(x.name==='fs')S.set.fs=x.value||1;save();applySettings()});
 $('#snm',d).onchange=e=>{S.name=e.target.value.trim();save()};
 $('#exp',d).onclick=()=>{const b=new Blob([JSON.stringify(S)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='leadership-academy-progress.json';a.click();say(L('Progress file saved'))};
 $('#imp',d).onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());if(!o.steps)throw 0;S=o;S.data=S.data||{};S.set=S.set||{};save();applySettings();d.close();route();say(L('Progress loaded'))}catch(x){alertMsg(L('That file is not a progress file from this App.'))}};
 $('#rst',d).onclick=()=>{if(confirm(L('Delete all your progress and answers on this device? This cannot be undone.'))){const set=S.set;S={steps:{},data:{},set};save();d.close();route()}};
};
$('#helpbtn').onclick=()=>openDlg(`<div class="dlg"><div style="display:flex;justify-content:space-between"><h2 id="dlgt">${L('How this App works')}</h2><button class="iconbtn" data-close aria-label="${L('Close')}">${ic('close')}</button></div>
 <div class="prose" style="font-size:1rem">${L('HELP_BODY')}</div><button class="btn lime" data-close>${L('Got it')}</button></div>`);
}
function alertMsg(t){openDlg(`<div class="dlg"><h2 id="dlgt">${L('Sorry')}</h2><p>${esc(t)}</p><button class="btn" data-close>${L('OK')}</button></div>`)}
/* Switch language and stay on the same page and step */
const vidKey=v=>((v.currentSrc||v.src).split('/').pop()||'').replace(/\.mp4.*$/,'').replace(/_r2$/,'');
function keepPlace(){const v=$('#main video');if(!v||!v.currentTime)return ()=>{};
 const o={k:vidKey(v),t:v.currentTime,d:v.duration,play:!v.paused&&!v.ended,rate:v.playbackRate,vol:v.volume,mute:v.muted,cc:v.textTracks[0]?v.textTracks[0].mode:null,ar:LANG==='ar'};
 return ()=>{const n=$('#main video');if(!n)return;const f=()=>{if(vidKey(n)!==o.k)return;n.playbackRate=o.rate;n.volume=o.vol;n.muted=o.mute;if(o.cc&&n.textTracks[0])n.textTracks[0].mode=o.cc;
  if(window.WLS_AT)n.currentTime=WLS_AT(window.WLS_SYNC[o.k],o.ar,o.t,o.d,n.duration);if(o.play)n.play().catch(()=>{})};
  if(n.readyState>0)f();else{n.addEventListener('loadedmetadata',f,{once:true});n.load()}}}
function switchLang(){const back=keepPlace();LANG=LANG==='ar'?'en':'ar';S.set.lang=LANG;save();applyLang();CAT=null;shell();route().then(()=>{back()}).then(()=>say(LANG==='ar'?'تم التحويل إلى العربية':'Switched to English'))}
const TK=window.WLS_TOOLKIT?window.WLS_TOOLKIT({$,$$,esc,L,ic,save,go,say,openDlg,alertMsg,fieldHTML,formRules,readFields,pickR,pickC,S:()=>S,lang:()=>LANG,cat:()=>CAT,loadMod}):null;
shell();

route().catch(e=>{$('#main').innerHTML=`<p style="padding:40px">${L('Sorry, the courses could not be loaded. Please check your connection and reload the page.')}</p>`;console.error(e)});
})();
