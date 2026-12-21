/* School Leadership Academy: Courses. Toolkit: Standards at a glance, self-assessment with results chart, 30-60-90 day plan,
   weekly planner and meeting kit, worked examples for every form, and Word downloads. Plain JS. Data: data/toolkit.js (window.WLS_TKD). */
window.WLS_TOOLKIT=function(X){
'use strict';
const {$,$$,esc,L,ic,save,go,say,openDlg,fieldHTML,formRules,readFields,pickR,pickC}=X;
const S=()=>X.S(), lang=()=>X.lang(), ar=()=>lang()==='ar';
const TKD=()=>window.WLS_TKD;
const pr=a=>a[ar()?1:0];                       /* [English, Arabic] pair */
const gg=(o,k)=>o[k+'_'+(ar()?'ar':'en')];     /* object with k_en and k_ar */
const tk=()=>{const s=S();s.tk=s.tk||{};s.tk.as=s.tk.as||{};s.tk.tpl=s.tk.tpl||{};return s.tk};
const DL=()=>ar()?'ar-KW-u-nu-latn':'en-GB';
const num=x=>String(x);
const main=()=>$('#main');
const focusTop=()=>{const m=main();m.focus({preventScroll:true});scrollTo(0,0)};
const printHead=title=>`<div class="printhead"><span><b>${esc(title)}</b></span><span>${esc(S().name||L('Name: ____________________'))}<br>${L('Printed {0}',new Date().toLocaleDateString(DL()))}</span><img src="img/wls.png" alt=""></div>`;
const crumbs=(t)=>`<nav class="crumbs noprint" style="margin-top:20px" aria-label="${L('Breadcrumb')}"><a href="#/home">${L('My learning')}</a> › <a href="#/tools">${L('Toolkit')}</a>${t?` › ${esc(t)}`:''}</nav>`;
const wirePrint=(el)=>$$('[data-tkprint]',el).forEach(b=>b.onclick=()=>{$$('textarea',el).forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'});window.print()});

/* ---------- Word download (Word opens this file; Arabic is set right to left) ---------- */
function wordFile(name,title,bodyHtml){
 const dir=ar()?'rtl':'ltr';
 const css=`body{font-family:${ar()?'Arial':'Calibri'},Arial,sans-serif;font-size:11pt;line-height:1.4}h1{font-size:18pt;margin:0 0 4pt}h2{font-size:13pt;margin:14pt 0 4pt}p{margin:0 0 6pt}table{border-collapse:collapse;width:100%;margin:4pt 0 10pt}td,th{border:1px solid #888;padding:4pt;vertical-align:top;text-align:${ar()?'right':'left'}}th{background:#EFEFEF}.l{font-weight:bold}.s{color:#555;font-size:9.5pt}`;
 const html=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40" lang="${lang()}" dir="${dir}"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css}</style></head><body dir="${dir}"><h1>${esc(title)}</h1><p class="s">${esc(S().name||'')} · ${new Date().toLocaleDateString(DL())} · World Learning Services</p>${bodyHtml}</body></html>`;
 const blob=new Blob(['\ufeff',html],{type:'application/msword'});const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name.replace(/[^\p{L}\p{N} ._-]/gu,'').trim().replace(/\s+/g,'_')+'.doc';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
}
function formBody(st,D){
 return st.fields.map((f,k)=>{
  let v=D[k];let shown='';
  if(f.type==='checkbox')shown=pickC(v,f.opts).map(j=>`<li>${esc(f.opts[j])}</li>`).join('');
  else if(f.type==='radiobutton'||f.type==='menu'){const j=pickR(v,f.opts);shown=j>=0?esc(f.opts[j]):''}
  else shown=esc(v||'').replace(/\n/g,'<br>');
  if(f.type==='checkbox')shown=shown?`<ul>${shown}</ul>`:'';
  return `<p><span class="l">${esc(f.name)}</span><br>${shown||'&nbsp;'}</p>`}).join('');
}
const formFilled=D=>!!D&&Object.values(D).some(v=>Array.isArray(v)?v.length:(v!==''&&v!=null&&String(v).trim()!==''&&typeof v!=='object'));

/* ---------- worked examples for the forms ---------- */
function buildExample(st,mid){
 const wrap=document.createElement('div');wrap.innerHTML=st.fields.map((f,k)=>fieldHTML(f,k,'')).join('');
 formRules(wrap,st.fields);
 const ex=(TKD().examples||{})[mid]||{};const L2=ar()?1:0;let dateN=0;
 const fire=x=>x.dispatchEvent(new Event('change',{bubbles:true}));
 st.fields.forEach((f,k)=>{
  const box=wrap.querySelector(`.fld[data-k="${k}"]`);if(!box)return;
  if(k===0){wrap.querySelector('#f0').value=L('Example school');return}
  if(k===1){wrap.querySelector('#f1').value=L('Example area');return}
  if(k===2){wrap.querySelector('#f2').value=L('Example stage');return}
  if(f.type==='text'||f.type==='textarea'){const e=ex[String(k)];wrap.querySelector('#f'+k).value=e?e[L2]:'';return}
  if(f.type==='date'){const d=new Date();d.setDate(d.getDate()+30*dateN++);wrap.querySelector('#f'+k).value=d.toISOString().slice(0,10);return}
  const labels=[...box.querySelectorAll('label.ch')].filter(l=>!l.hidden);
  if(box.querySelector('input:checked'))return;
  if(f.type==='checkbox'){const pick=labels.length>2?[0,2]:labels.slice(0,2).map((_,i)=>i);pick.forEach(i=>{const x=labels[i].querySelector('input');x.checked=true;fire(x)})}
  else if(labels[0]){const x=labels[0].querySelector('input');x.checked=true;fire(x)}
 });
 return readFields(wrap,st.fields);
}
function formButtons(){return `<button class="btn sm ghost" type="button" id="wordbtn">${ic('page')} ${L('Download as Word')}</button><button class="btn sm ghost" type="button" id="exbtn">${ic('star')} ${L('See an example')}</button><a class="btn sm ghost" id="qcbtn" href="#/tools/quick">${ic('star')} ${L('Quick card')}</a>`}
function wireForm(el,mid,i,st,D,rerender){
 const wb=$('#wordbtn',el),eb=$('#exbtn',el),qb=$('#qcbtn',el);if(qb)qb.href='#/tools/quick/'+mid;
 if(wb)wb.onclick=()=>{const cur=Object.assign({},D,readFields(el,st.fields));wordFile(`${mid}_${st.title}`,`${mid} · ${st.title}`,formBody(st,cur))};
 if(eb)eb.onclick=()=>{
  const exD=buildExample(st,mid);
  const rows=st.fields.map((f,k)=>{const v=exD[k];let shown='';
    if(f.type==='checkbox')shown=pickC(v,f.opts).map(j=>`<li>${esc(f.opts[j])}</li>`).join('');
    else if(f.type==='radiobutton'||f.type==='menu'){const j=pickR(v,f.opts);shown=j>=0?esc(f.opts[j]):''}
    else shown=esc(v||'');
    if(f.type==='checkbox')shown=shown?`<ul>${shown}</ul>`:'';
    return shown?`<div class="exrow"><div class="exq">${esc(f.name)}</div><div class="exa">${shown}</div></div>`:''}).join('');
  const d=openDlg(`<div class="dlg" style="max-width:760px"><div style="display:flex;justify-content:space-between;gap:12px"><h2 id="dlgt">${L('An example: {0}',esc(st.title))}</h2><button class="iconbtn" data-close aria-label="${L('Close')}">${ic('close')}</button></div>
   <p class="notice">${L('This is only an example, made up to show how to fill in the form. Your school will have its own numbers and words.')}</p>
   <div class="exbox">${rows}</div>
   <div class="toolrow"><button class="btn lime" id="useex">${L('Copy this example into my form')}</button><button class="btn ghost" data-close>${L('Close')}</button></div></div>`);
  $('#useex',d).onclick=()=>{if(formFilled(Object.assign({},D,readFields(el,st.fields)))&&!confirm(L('This replaces what you have written in this form. Continue?')))return;
   Object.keys(D).forEach(k=>delete D[k]);Object.assign(D,exD);save();d.close();rerender();say(L('Example copied. Change it to match your school.'))};
 };
}

/* ---------- Toolkit home ---------- */
const TOOLS=[
 ['glance','page',['Standards at a glance','المعايير في لمحة'],['One page for each Standard: what it means in plain words, questions to ask yourself, what good practice looks like and the evidence to keep.','صفحة لكل معيار: معناه بكلمات بسيطة، وأسئلة تسألها لنفسك، وشكل الممارسة الجيدة، والشواهد التي تحتفظ بها.']],
 ['assess','gauge',['Self-assessment with results chart','التقييم الذاتي مع مخطط النتائج'],['Rate yourself against the 56 Ministry statements, see your results on a chart and send your strengths and priorities to your Growth plan.','قيّم نفسك على بيانات الوزارة الست والخمسين، وشاهد نتائجك في مخطط، وانقل نقاط قوتك وأولوياتك إلى خطة النمو.']],
 ['plan90','task',['My first 90 days','أيامي التسعون الأولى'],['A step-by-step plan for a new principal: the first week, then three months of listening, planning and acting.','خطة خطوة بخطوة للمدير الجديد: الأسبوع الأول ثم ثلاثة أشهر من الاستماع والتخطيط والتنفيذ.']],
 ['week','chat',['Weekly plan and meeting kit','الخطة الأسبوعية وأدوات الاجتماعات'],['A weekly plan, a meeting agenda, minutes with actions, and a decision log. Fill in, print or download.','خطة أسبوعية، وجدول أعمال الاجتماع، ومحضر مع الإجراءات، وسجل القرارات. املأ أو اطبع أو نزّل.']],
 ['forms','form',['My forms','نماذجي'],['All the forms you have filled in, in one place. Download any of them, or all of them together, as a Word file.','كل النماذج التي ملأتها في مكان واحد. نزّل أيًّا منها أو جميعها معًا في ملف Word.']],
['map','gauge',['Standards-to-evidence map','خريطة المعايير والأدلة'],['For each area of the Standards: what a visitor should see, which documents prove it, and which course module and form help you collect it.','لكل مجال من المعايير: ما ينبغي أن يراه الزائر، والوثائق التي تثبته، والوحدة والنموذج اللذان يساعدانك على جمعه.']],
 ['evidence','check',['Evidence log','سجل الأدلة'],['A running record of the evidence you keep for each Standard through the year. Add a row each time, filter by Standard, print or download.','سجل متواصل للأدلة التي تحتفظ بها لكل معيار على مدار العام. أضف صفًا في كل مرة، وصفِّ حسب المعيار، واطبع أو نزّل.']],
 ['levels','star',['Level cards','بطاقات المستويات'],['See Novice, Developing, Proficient and Expert for each area, choose where you are, and get actions to move up one level.','اطلع على مستويات مبتدئ وفي طور النمو ومتمكن وخبير لكل مجال، واختر موقعك، واحصل على إجراءات للانتقال مستوى واحدًا.']],
 ['profile','page',['My school profile','ملف مدرستي'],['A one-page picture of your school: numbers, results, strengths, concerns and priorities.','صورة من صفحة واحدة لمدرستك: الأرقام والنتائج ونقاط القوة والمخاوف والأولويات.']],
 ['calendar','task',['Leadership calendar for the year','التقويم القيادي للعام'],['Plan the whole school year on one page: fixed dates, visits, priorities and meetings.','خطط للعام الدراسي كله في صفحة واحدة: المواعيد الثابتة والزيارات والأولويات والاجتماعات.']],
 ['walk','chat',['Learning walk form','نموذج الجولة التعليمية'],['A short, ungraded visit form to see learning in classrooms. No names; one strength and one question to share.','نموذج زيارة قصيرة غير مقيِّمة لمشاهدة التعلم في الصفوف. دون أسماء؛ نقطة قوة وسؤال واحد للمشاركة.']],
 ['coaching','chat',['Coaching conversation guide','دليل المحادثة الإرشادية'],['A one-page guide with four steps and questions to ask, plus a record sheet for the agreed next step.','دليل من صفحة واحدة بأربع خطوات وأسئلة، مع ورقة تسجيل للخطوة التالية المتفق عليها.']],
 ['results','gauge',['Learner results tracker','متتبع نتائج المتعلمين'],['Track the percentage of learners at the standard, by grade and subject and by term, and note the pattern.','تتبع نسبة المتعلمين الذين بلغوا المعيار حسب الصف والمادة والفصل، ودوّن النمط.']],
 ['incident','help',['Incident and emergency log','سجل الحوادث والطوارئ'],['Record incidents as facts, with no learner names, and check your emergency readiness and drills.','سجّل الحوادث كوقائع دون أسماء متعلمين، وتحقق من جاهزيتك للطوارئ وتمارينها.']],
 ['letters','page',['Template letters and notices','نماذج الرسائل والإشعارات'],['Six letters in Arabic and English: welcome, absence, invitation, notice, thank-you and priorities. Fill in the blanks, copy, print or download.','ست رسائل بالعربية والإنجليزية: ترحيب وغياب ودعوة وإشعار وشكر وأولويات. املأ الفراغات ثم انسخ أو اطبع أو نزّل.']],
 ['induction','check',['Staff induction checklist','قائمة التهيئة للموظف الجديد'],['Before the first day, the first day, the first week and the first month for every new colleague.','قبل اليوم الأول واليوم الأول والأسبوع الأول والشهر الأول لكل زميل جديد.']],
 ['quick','star',['Quick cards','البطاقات السريعة'],['A one-page card for each module: what you learn, questions to ask, evidence to keep, and the form and task.','بطاقة من صفحة واحدة لكل وحدة: ما تتعلمه والأسئلة التي تطرحها والأدلة التي تحتفظ بها والنموذج والمهمة.']],
 ['glossary','help',['Short glossary','قاموس مصطلحات مختصر'],['The key terms of the course in English and Arabic, as agreed with the Arabic reviewer. Search and print.','المصطلحات الرئيسة للدورة بالعربية والإنجليزية كما اعتمدها المراجع. ابحث واطبع.']],
 ['portfolio','form',['My portfolio','ملفي'],['Your self-assessment, forms, plans and evidence log in one print-ready file for your Master Mentor.','تقييمك الذاتي ونماذجك وخططك وسجل أدلتك في ملف واحد جاهز للطباعة للمرشد الخبير.']]
];
const MEET=['week','agenda','minutes','decisions'];
function toolsHome(){
 document.title=L('Toolkit')+' · '+L('Leadership Academy courses');
 main().innerHTML=`${crumbs()}<section class="tkhead"><div class="label">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3.2rem);margin:6px 0 10px">${L('Tools for your school')}</h1><p style="max-width:62ch;color:var(--ink2);font-size:1.05rem">${L('Tools you can use every week in your school. Everything stays on this device. Print it, or download it as a Word file.')}</p></section>
 <div class="tkgrid">${TOOLS.map(t=>`<a class="card tk" href="#/tools/${t[0]}"><span class="tkic">${ic(t[1])}</span><h2>${esc(pr(t[2]))}</h2><p>${esc(pr(t[3]))}</p><span class="tkgo">${L('Open')} ${ic('right')}</span></a>`).join('')}</div>`;
 focusTop();
}

/* ---------- Standards at a glance ---------- */
function glance(sel){
 const D=TKD();const code=sel&&D.standards.find(s=>s.code===sel)?sel:D.standards[0].code;
 document.title=L('Standards at a glance')+' · '+L('Leadership Academy courses');
 const lv=D.levels;
 const stdHtml=s=>`<article class="tkstd" id="tks_${s.code}" ${s.code===code?'':'hidden'}>
  <header><div class="label">${L('Standard {0}',s.n)}</div><h2 class="serif">${esc(gg(s,'')||(ar()?s.ar:s.en))}</h2><p>${esc(gg(s,'def'))}</p></header>
  <div class="lvstrip" aria-label="${L('The four levels')}">${lv.map((l,i)=>`<div class="lv lv${i+1}"><b>${i+1}. ${esc(ar()?l.ar:l.en)}</b><span>${esc(ar()?l.gist_ar:l.gist_en)}</span></div>`).join('')}</div>
  <div class="tw"><table class="tktable"><thead><tr><th scope="col">${L('Area')}</th><th scope="col">${L('In plain words')}</th><th scope="col">${L('Ask yourself')}</th><th scope="col">${L('Proficient looks like')}</th><th scope="col">${L('Evidence to keep')}</th></tr></thead><tbody>
  ${s.areas.map(a=>`<tr><th scope="row"><span class="ac">${a.code}</span> ${esc(ar()?a.ar:a.en)}</th><td>${esc(gg(a,'plain'))}</td><td><ul>${gg(a,'ask').map(q=>`<li>${esc(q)}</li>`).join('')}</ul></td><td>${esc(gg(a,'rub')[2])}</td><td><ul>${gg(a,'ev').map(q=>`<li>${esc(q)}</li>`).join('')}</ul></td></tr>`).join('')}</tbody></table></div></article>`;
 main().innerHTML=`${crumbs(L('Standards at a glance'))}${printHead(L('Standards at a glance'))}
 <section class="tkpage tkland"><div class="noprint"><div class="label">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3rem);margin:6px 0 8px">${L('Standards at a glance')}</h1>
 <p style="max-width:64ch;color:var(--ink2)">${L('One page for each of the five Standards. Print one page, or all five.')}</p>
 <div class="tabs" role="tablist" aria-label="${L('Choose a Standard')}">${D.standards.map(s=>`<button role="tab" class="tab" data-s="${s.code}" aria-selected="${s.code===code}">${L('Standard {0}',s.n)}</button>`).join('')}</div>
 <div class="toolrow"><button class="btn sm lime" data-tkprint>${ic('print')} ${L('Print all five pages')}</button></div></div>
 ${D.standards.map(stdHtml).join('')}</section>`;
 $$('.tab',main()).forEach(b=>b.onclick=()=>{go('#/tools/glance/'+b.dataset.s)});
 wirePrint(main());focusTop();
}

/* ---------- Self-assessment with results chart ---------- */
const SCALE_ORDER=['C','U','S','N','X'];
function band(mean){for(const b of TKD().bands)if(mean>=b.from&&mean<b.to)return b.level;return 4}
function assessScores(){
 const D=TKD(),A=tk().as;const res=D.standards.map(s=>{let sum=0,n=0,ans=0;s.items.forEach(it=>{const k=`${s.code}.${it.seq}`;const v=A[k];if(v==null)return;ans++;const sc=D.scale[v];if(sc&&sc.counts){sum+=sc.value;n++}});
  return {s,mean:n?sum/n:null,ans,total:s.items.length}});return res}
function radar(res){
 const cx=170,cy=165,R=120,N=res.length;const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+Math.cos(a)*R*v/4,cy+Math.sin(a)*R*v/4]};
 const ring=v=>res.map((_,i)=>pt(i,v).map(x=>x.toFixed(1)).join(',')).join(' ');
 const poly=res.map((r,i)=>pt(i,r.mean||0).map(x=>x.toFixed(1)).join(',')).join(' ');
 const lab=res.map((r,i)=>{const [x,y]=pt(i,4.75);return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" class="rl">${r.s.n}</text>`}).join('');
 const dots=res.map((r,i)=>{if(r.mean==null)return '';const [x,y]=pt(i,r.mean);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="rd"/>`}).join('');
 const axes=res.map((_,i)=>{const [x,y]=pt(i,4);return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="ra"/>`}).join('');
 const rl=[1,2,3,4].map(v=>{const [x,y]=pt(0,v);return `<text x="${cx+6}" y="${(y+4).toFixed(1)}" class="rt">${v}</text>`}).join('');
 return `<svg viewBox="0 0 340 330" class="radar" role="img" aria-label="${L('Radar chart of your average score for each Standard, out of 4')}">${[1,2,3,4].map(v=>`<polygon points="${ring(v)}" class="rr"/>`).join('')}${axes}<polygon points="${poly}" class="rp"/>${dots}${lab}${rl}</svg>`}
function pickGrowth(){
 const D=TKD(),A=tk().as;const all=[];
 D.standards.forEach(s=>s.items.forEach(it=>{const v=A[`${s.code}.${it.seq}`];if(v==null)return;const sc=D.scale[v];if(!sc||!sc.counts)return;all.push({s,it,v:sc.value})}));
 const take=(arr,n)=>{const out=[],seen=new Set();for(const x of arr){if(out.length>=n)break;if(seen.has(x.s.code))continue;seen.add(x.s.code);out.push(x)}for(const x of arr){if(out.length>=n)break;if(!out.includes(x))out.push(x)}return out};
 const strong=take([...all].sort((a,b)=>b.v-a.v),2),weak=take([...all].sort((a,b)=>a.v-b.v),3);
 return {strong,weak,count:all.length}}
async function toGrowthPlan(){
 const g=pickGrowth();if(g.count<8){await alertNeed();return}
 const M=await X.loadMod('F2');const idx=M.steps.findIndex(s=>s.t==='form');const st=M.steps[idx];const key='F2:'+idx;
 const Dd=S().data[key]=S().data[key]||{};
 if(formFilled(Dd)&&!confirm(L('This replaces the Standards and statements already chosen in your Growth plan. Continue?')))return;
 const stdIdx=n=>st.fields[3].opts.findIndex(o=>String(o).trim().startsWith(n+' '));
 const stIdx=(f,s,seq)=>st.fields[f].opts.findIndex(o=>String(o).trim().startsWith(`${s.n}.${seq} `));
 const setPair=(a,b,x)=>{const si=stdIdx(x.s.n),ti=stIdx(b,x.s,x.it.seq);if(si>=0&&ti>=0){Dd[a]=si;Dd[b]=ti}};
 setPair(3,4,g.strong[0]);if(g.strong[1])setPair(6,7,g.strong[1]);
 setPair(9,10,g.weak[0]);if(g.weak[1])setPair(15,16,g.weak[1]);if(g.weak[2])setPair(21,22,g.weak[2]);
 save();say(L('Saved to your Growth plan'));
 const d=openDlg(`<div class="dlg"><h2 id="dlgt">${L('Saved to your Growth plan')}</h2><p>${L('Your two strengths and three priorities are now in the Growth plan form. Open it to add a real example and your first action for each.')}</p><div class="toolrow"><a class="btn lime" href="#/m/F2/${idx}" data-close>${L('Open my Growth plan')}</a><button class="btn ghost" data-close>${L('Close')}</button></div></div>`);
}
function alertNeed(){return new Promise(r=>{X.alertMsg(L('Please answer at least eight statements first, so that your results mean something.'));r()})}
function assess(){
 const D=TKD(),A=tk().as;document.title=L('Self-assessment')+' · '+L('Leadership Academy courses');
 const sc=D.scale;
 const block=s=>`<fieldset class="asb"><legend><span class="label">${L('Standard {0}',s.n)}</span> ${esc(ar()?s.ar:s.en)}</legend>${s.items.map(it=>{const k=`${s.code}.${it.seq}`;return `<div class="asr" role="radiogroup" aria-labelledby="l_${k}"><p id="l_${k}" class="asq">${esc(ar()?it.ar:it.en)}</p><div class="aso">${sc.map((o,j)=>`<label class="ch"><input type="radio" name="a_${k}" value="${j}" ${A[k]===j?'checked':''}><span>${esc(ar()?o.ar:o.en)}</span></label>`).join('')}</div></div>`}).join('')}</fieldset>`;
 main().innerHTML=`${crumbs(L('Self-assessment'))}${printHead(L('Self-assessment'))}
 <section class="tkpage"><div class="label noprint">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3rem);margin:6px 0 8px">${L('Self-assessment with results chart')}</h1>
 <p class="noprint" style="max-width:66ch;color:var(--ink2)">${L('Rate yourself on each Ministry statement, honestly. Answer for what happens in your school now, not what you hope for. You can stop and come back: your answers are saved on this device.')}</p>
 <div class="notice noprint"><b>${L('How to rate:')}</b> ${sc.map(o=>`<b>${esc(ar()?o.ar:o.en)}</b>`).join(' · ')}. ${L('“I’m not sure” does not count in your score.')}</div>
 <div id="tkform" class="noprint">${D.standards.map(block).join('')}</div>
 <div class="toolrow noprint"><button class="btn lime" id="seeres">${ic('gauge')} ${L('See my results')}</button><button class="btn sm ghost" id="clr">${L('Start again')}</button><span class="saved" id="asv" role="status"></span></div>
 <div id="asres" aria-live="polite"></div></section>`;
 $('#tkform').addEventListener('change',e=>{const r=e.target;if(r.name&&r.name.startsWith('a_')){A[r.name.slice(2)]=+r.value;save();$('#asv').textContent=L('Saved');const d=$('#asres');if(d.innerHTML)results()}});
 $('#seeres').onclick=()=>{results();$('#asres').scrollIntoView({behavior:'smooth'})};
 $('#clr').onclick=()=>{if(confirm(L('Delete all your answers in this self-assessment?'))){tk().as={};save();assess()}};
 if(Object.keys(A).length)results();
 focusTop();
}
function results(){
 const D=TKD(),res=assessScores();const answered=res.reduce((a,r)=>a+r.ans,0);const box=$('#asres');
 if(answered<8){box.innerHTML=`<p class="notice">${L('Please answer at least eight statements first, so that your results mean something.')}</p>`;return}
 const g=pickGrowth();const lvn=i=>ar()?D.levels[i-1].ar:D.levels[i-1].en;
 const rows=res.map(r=>`<tr><th scope="row">${L('Standard {0}',r.s.n)}: ${esc(ar()?r.s.ar:r.s.en)}</th><td>${r.mean==null?'—':`<bdi dir="ltr">${r.mean.toFixed(1)} / 4</bdi>`}</td><td>${r.mean==null?'—':`<span class="lvb lv${band(r.mean)}">${esc(lvn(band(r.mean)))}</span>`}</td><td><bdi dir="ltr">${r.ans} / ${r.total}</bdi></td></tr>`).join('');
 const li=x=>`<li><b>${L('Standard {0}',x.s.n)}</b> · ${esc(ar()?x.it.ar:x.it.en)}</li>`;
 box.innerHTML=`<section class="card tkres"><h2 class="serif">${L('Your results')}</h2><div class="reswrap"><div>${radar(res)}<p class="muted" style="text-align:center;margin:0">${L('Average score for each Standard, out of 4')}</p></div>
  <div class="tw"><table class="tktable"><thead><tr><th scope="col">${L('The Standard')}</th><th scope="col">${L('Average')}</th><th scope="col">${L('Level')}</th><th scope="col">${L('Answered')}</th></tr></thead><tbody>${rows}</tbody></table></div></div>
  <div class="two2"><div><h3>${L('Your strengths')}</h3><ol>${g.strong.map(li).join('')}</ol></div><div><h3>${L('Your first priorities')}</h3><ol>${g.weak.map(li).join('')}</ol></div></div>
  <p class="muted">${L('Novice and Developing are normal places to start. Choose a small number of priorities and work on them well.')}</p>
  <div class="toolrow noprint"><button class="btn lime" id="togp">${ic('check')} ${L('Put these in my Growth plan')}</button><button class="btn sm ghost" data-tkprint>${ic('print')} ${L('Print my results')}</button><button class="btn sm ghost" id="aword">${ic('page')} ${L('Download as Word')}</button></div></section>`;
 $('#togp').onclick=toGrowthPlan;wirePrint(box);
 $('#aword').onclick=()=>wordFile(L('Self-assessment results'),L('Self-assessment results'),`<table><tr><th>${L('The Standard')}</th><th>${L('Average')}</th><th>${L('Level')}</th></tr>${res.map(r=>`<tr><td>${L('Standard {0}',r.s.n)}: ${esc(ar()?r.s.ar:r.s.en)}</td><td>${r.mean==null?'—':`<bdi dir="ltr">${r.mean.toFixed(1)} / 4</bdi>`}</td><td>${r.mean==null?'—':esc(lvn(band(r.mean)))}</td></tr>`).join('')}</table><h2>${L('Your strengths')}</h2><ol>${g.strong.map(li).join('')}</ol><h2>${L('Your first priorities')}</h2><ol>${g.weak.map(li).join('')}</ol>`);
}

/* ---------- Fillable templates: 90-day plan, weekly plan, agenda, minutes, decision log ---------- */
const getT=id=>TKD().templates.find(t=>t.id===id);
function tplBlockHtml(b,bi,V,id){
 const h=b.h?`<h2 class="tkh">${esc(pr(b.h))}</h2>`:'';
 const key=(x)=>`${bi}${x?':'+x:''}`;
 if(b.t==='line')return `<div class="fld"><label class="l" for="t${bi}">${esc(pr(b.label))}</label><input type="text" id="t${bi}" data-k="${key()}" value="${esc(V[key()]||'')}"></div>`;
 if(b.t==='text')return `<div class="fld">${h?`<label class="l" for="t${bi}">${esc(pr(b.h))}</label>`:''}<textarea id="t${bi}" data-k="${key()}" rows="${b.rows||3}">${esc(V[key()]||'')}</textarea></div>`;
 if(b.t==='check'){const ch=V[key()]||[];return `<fieldset class="fld">${h?`<legend class="l">${esc(pr(b.h))}</legend>`:''}${b.items.map((it,j)=>`<label class="ch"><input type="checkbox" data-c="${bi}" value="${j}" ${ch.includes(j)?'checked':''}> <span>${esc(pr(it))}</span></label>`).join('')}</fieldset>`}
 if(b.t==='table'){const rl=b.rowLabels;return `<div class="fld">${h?`<div class="l">${esc(pr(b.h))}</div>`:''}<div class="tw"><table class="tpl"><thead><tr>${b.cols.map(c=>`<th scope="col">${esc(pr(c))}</th>`).join('')}</tr></thead><tbody>${Array.from({length:b.rows},(_,r)=>`<tr>${b.cols.map((c,ci)=>{if(rl&&ci===0)return `<th scope="row">${esc(pr(rl[r]))}</th>`;const kk=key(r+':'+ci);return `<td><textarea rows="2" aria-label="${esc(pr(c))} ${r+1}" data-k="${kk}">${esc(V[kk]||'')}</textarea></td>`}).join('')}</tr>`).join('')}</tbody></table></div></div>`}
 return '';
}
function tplWordBody(t,V){
 return t.blocks.map((b,bi)=>{const k=x=>`${bi}${x?':'+x:''}`;const h=b.h?`<h2>${esc(pr(b.h))}</h2>`:'';
  if(b.t==='line')return `<p><span class="l">${esc(pr(b.label))}</span><br>${esc(V[k()]||'')||'&nbsp;'}</p>`;
  if(b.t==='text')return `${h}<p>${esc(V[k()]||'').replace(/\n/g,'<br>')||'&nbsp;<br>&nbsp;'}</p>`;
  if(b.t==='check'){const ch=V[k()]||[];return `${h}<ul style="list-style:none;padding:0">${b.items.map((it,j)=>`<li>${ch.includes(j)?'☑':'☐'} ${esc(pr(it))}</li>`).join('')}</ul>`}
  if(b.t==='table')return `${h}<table><tr>${b.cols.map(c=>`<th>${esc(pr(c))}</th>`).join('')}</tr>${Array.from({length:b.rows},(_,r)=>`<tr>${b.cols.map((c,ci)=>b.rowLabels&&ci===0?`<td><b>${esc(pr(b.rowLabels[r]))}</b></td>`:`<td>${esc(V[k(r+':'+ci)]||'').replace(/\n/g,'<br>')||'&nbsp;<br>&nbsp;'}</td>`).join('')}</tr>`).join('')}</table>`;return ''}).join('');
}
function template(id,backTo){
 const t=getT(id);if(!t)return toolsHome();const TP=tk().tpl;const V=TP[id]=TP[id]||{};
 const title=pr(t.title);document.title=title+' · '+L('Leadership Academy courses');
 const kit=MEET.includes(id);
 main().innerHTML=`${crumbs(title)}${printHead(title)}<section class="tkpage"><div class="label noprint">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3rem);margin:6px 0 8px">${esc(title)}</h1>
 ${kit?`<div class="tabs noprint" role="tablist" aria-label="${L('Meeting kit')}">${MEET.map(m=>`<a role="tab" class="tab" href="#/tools/${m}" aria-selected="${m===id}">${esc(pr(getT(m).title))}</a>`).join('')}</div>`:''}
 <p class="noprint" style="max-width:66ch;color:var(--ink2)">${esc(pr(t.intro))} ${L('Your answers are saved on this device.')}</p>
 <form class="form" id="tf" onsubmit="return false">${t.blocks.map((b,bi)=>tplBlockHtml(b,bi,V,id)).join('')}
 <div class="toolrow noprint"><button class="btn lime" type="button" data-tkprint>${ic('print')} ${L('Print')}</button><button class="btn sm ghost" type="button" id="tword">${ic('page')} ${L('Download as Word')}</button><button class="btn sm ghost" type="button" id="tclr">${L('Clear this form')}</button><span class="saved" id="tsv" role="status"></span></div></form></section>`;
 const f=$('#tf');
 const commit=e=>{const x=e.target;if(x.dataset.k!=null)V[x.dataset.k]=x.value;else if(x.dataset.c!=null){const bi=x.dataset.c;V[bi]=$$(`input[data-c="${bi}"]:checked`,f).map(i=>+i.value)}else return;save();$('#tsv').textContent=L('Saved')};
 f.addEventListener('input',commit);f.addEventListener('change',commit);
 wirePrint(main());
 $('#tword').onclick=()=>wordFile(title,title,tplWordBody(t,V));
 $('#tclr').onclick=()=>{if(confirm(L('Delete everything you wrote in this form?'))){delete TP[id];save();template(id)}};
 focusTop();
}

/* ---------- My forms: everything in one place ---------- */
function formsList(){
 const CAT=X.cat();const rows=[];
 CAT.courses.forEach(c=>c.modules.forEach(m=>m.steps.forEach((st,i)=>{if(st.t==='form')rows.push({c,m,i,st,key:m.id+':'+i})})));
 document.title=L('My forms')+' · '+L('Leadership Academy courses');
 const filled=r=>formFilled(S().data[r.key]);
 const tpls=TKD().templates.filter(t=>t.blocks.length&&Object.keys(tk().tpl[t.id]||{}).length);
 const n=rows.filter(filled).length;
 main().innerHTML=`${crumbs(L('My forms'))}<section class="tkpage"><div class="label">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3rem);margin:6px 0 8px">${L('My forms')}</h1>
 <p style="max-width:66ch;color:var(--ink2)">${L('{0} of {1} forms have answers on this device.',`<bdi dir="ltr">${n}</bdi>`,`<bdi dir="ltr">${rows.length}</bdi>`)} ${L('Download any form as a Word file, or all your filled-in forms together.')}</p>
 <div class="toolrow"><button class="btn lime" id="allword" ${n||tpls.length?'':'disabled'}>${ic('page')} ${L('Download all my filled-in forms as one Word file')}</button></div>
 ${tpls.length?`<h2 class="tkh">${L('My plans and meeting tools')}</h2><ul class="flist">${tpls.map(t=>`<li><span><b>${esc(pr(t.title))}</b></span><span class="acts"><a class="btn sm ghost" href="#/tools/${t.id}">${L('Open')}</a><button class="btn sm ghost" data-tw="${t.id}">${ic('page')} Word</button></span></li>`).join('')}</ul>`:''}
 ${CAT.courses.filter(c=>rows.some(r=>r.c===c)).map(c=>`<h2 class="tkh">${esc(c.short)} · ${esc(c.title)}</h2><ul class="flist">${rows.filter(r=>r.c===c).map(r=>`<li><span><b>${esc(r.st.title)}</b><small class="muted"> · ${esc(r.m.id)}</small></span><span class="acts">${filled(r)?`<span class="chip ok">${L('Filled in')}</span>`:`<span class="chip">${L('Not started')}</span>`}<a class="btn sm ghost" href="#/m/${r.m.id}/${r.i}">${L('Open')}</a><button class="btn sm ghost" data-fw="${r.key}" ${filled(r)?'':'disabled'}>${ic('page')} Word</button></span></li>`).join('')}</ul>`).join('')}</section>`;
 const byKey=Object.fromEntries(rows.map(r=>[r.key,r]));
 $$('[data-fw]',main()).forEach(b=>b.onclick=async()=>{const r=byKey[b.dataset.fw];const M=await X.loadMod(r.m.id);const st=M.steps[r.i];wordFile(`${r.m.id}_${st.title}`,`${r.m.id} · ${st.title}`,formBody(st,S().data[r.key]))});
 $$('[data-tw]',main()).forEach(b=>b.onclick=()=>{const t=getT(b.dataset.tw);wordFile(pr(t.title),pr(t.title),tplWordBody(t,tk().tpl[t.id]||{}))});
 $('#allword').onclick=async()=>{let body='';for(const r of rows.filter(filled)){const M=await X.loadMod(r.m.id);const st=M.steps[r.i];body+=`<h2 style="page-break-before:always">${esc(r.m.id)} · ${esc(st.title)}</h2>${formBody(st,S().data[r.key])}`}
  for(const t of tpls)body+=`<h2 style="page-break-before:always">${esc(pr(t.title))}</h2>${tplWordBody(t,tk().tpl[t.id])}`;
  wordFile(L('My forms'),L('My forms'),body)};
 focusTop();
}

/* ---------- Helpers for the new tools ---------- */
const areaList=()=>{const o=[];TKD().standards.forEach(s=>s.areas.forEach(a=>o.push({s,a})));return o};
const areaName=(a)=>ar()?a.ar:a.en;
const stdName=(s)=>ar()?s.ar:s.en;
function modInfo(id){const CAT=X.cat();for(const c of CAT.courses)for(const m of c.modules)if(m.id===id){const fi=m.steps.findIndex(st=>st.t==='form');return {c,m,fi}}return null}
const modLink=id=>{const r=modInfo(id);if(!r)return '';return `<a href="#/m/${esc(id)}/0">${esc(id)}</a>${r.fi>=0?` · <a href="#/m/${esc(id)}/${r.fi}">${esc(r.m.steps[r.fi].title)}</a>`:''}`};
const pageShell=(title,intro,body,opts={})=>{document.title=title+' · '+L('Leadership Academy courses');
 main().innerHTML=`${crumbs(title)}${printHead(title)}<section class="tkpage ${opts.land?'tkland':''}"><div class="label noprint">${L('Toolkit')}</div><h1 class="serif" style="font-size:clamp(2rem,5vw,3rem);margin:6px 0 8px">${esc(title)}</h1>${intro?`<p class="noprint" style="max-width:66ch;color:var(--ink2)">${intro}</p>`:''}${body}</section>`;wirePrint(main());focusTop()};
const stdOpts=(sel)=>TKD().standards.map(s=>`<option value="${s.code}" ${s.code===sel?'selected':''}>${L('Standard {0}',s.n)}: ${esc(stdName(s))}</option>`).join('');
const areaOpts=(sel)=>TKD().standards.map(s=>`<optgroup label="${esc(L('Standard {0}',s.n))}: ${esc(stdName(s))}">${s.areas.map(a=>`<option value="${a.code}" ${a.code===sel?'selected':''}>${a.code} ${esc(areaName(a))}</option>`).join('')}</optgroup>`).join('');

/* ---------- Standards-to-evidence map ---------- */
function evMap(){
 const D=TKD();const AM=D.areaModules||{};
 const rows=D.standards.map(s=>`<h2 class="tkh">${L('Standard {0}',s.n)}: ${esc(stdName(s))}</h2><div class="tw"><table class="tktable evmap"><thead><tr><th scope="col">${L('Area')}</th><th scope="col">${L('What a visitor should see')}</th><th scope="col">${L('Documents that prove it')}</th><th scope="col" class="noprint">${L('Where to practise and collect it')}</th></tr></thead><tbody>${s.areas.map(a=>`<tr><th scope="row"><bdi dir="ltr">${a.code}</bdi> ${esc(areaName(a))}</th><td>${esc(gg(a,'rub')[2])}</td><td><ul>${gg(a,'ev').map(e=>`<li>${esc(e)}</li>`).join('')}</ul></td><td class="noprint">${(AM[a.code]||[]).map(m=>`<div>${modLink(m)}</div>`).join('')}</td></tr>`).join('')}</tbody></table></div>`).join('');
 pageShell(L('Standards-to-evidence map'),L('For each area of the Standards: what a visitor would see in a proficient school, which documents prove it, and where in the course you practise it and find the form that collects it.'),`<div class="toolrow noprint"><button class="btn lime" data-tkprint>${ic('print')} ${L('Print')}</button><a class="btn sm ghost" href="#/tools/evidence">${L('Open my evidence log')}</a></div>${rows}`,{land:true});
}

/* ---------- Evidence log ---------- */
const EV=()=>{const t=tk();t.ev=t.ev||[];return t.ev};
function evidence(filter){
 const D=TKD(),E=EV();const f=filter||'';
 const code=a=>a?'S'+a.slice(0,1):'';
 const idx=E.map((r,i)=>i).filter(i=>!f||code(E[i].a||'')===f);
 const counts=D.standards.map(s=>`<li><b>${L('Standard {0}',s.n)}</b>: <bdi dir="ltr">${E.filter(r=>code(r.a||'')===s.code).length}</bdi></li>`).join('');
 const rowHtml=i=>{const r=E[i];return `<tr data-i="${i}"><td><input type="date" data-f="d" value="${esc(r.d||'')}" aria-label="${L('Date')}"></td><td><select data-f="a" aria-label="${L('Area')}"><option value="">—</option>${areaOpts(r.a)}</select></td><td><textarea rows="2" data-f="w" aria-label="${L('What the evidence is')}">${esc(r.w||'')}</textarea></td><td><input type="text" data-f="k" value="${esc(r.k||'')}" aria-label="${L('Where it is kept')}"></td><td><input type="text" data-f="n" value="${esc(r.n||'')}" aria-label="${L('Note')}"></td><td class="noprint"><button class="btn sm ghost" data-del="${i}" aria-label="${L('Remove this row')}">${ic('close')}</button></td></tr>`};
 pageShell(L('Evidence log'),L('Add a row each time you keep a piece of evidence: a minute, a visit note, a photo of a display, a survey result. Do not write names of learners. Your log is saved on this device.'),
 `<div class="toolrow noprint"><label for="evf" class="l" style="margin:0 8px">${L('Show')}</label><select id="evf"><option value="">${L('All Standards')}</option>${stdOpts(f)}</select><button class="btn lime" id="evadd">${L('Add a row')}</button><button class="btn sm ghost" data-tkprint>${ic('print')} ${L('Print')}</button><button class="btn sm ghost" id="evword">${ic('page')} ${L('Download as Word')}</button></div>
 <ul class="tkcount" style="display:flex;gap:18px;flex-wrap:wrap;list-style:none;padding:0">${counts}</ul>
 <div class="tw"><table class="tpl evlog"><thead><tr><th scope="col">${L('Date')}</th><th scope="col">${L('Area')}</th><th scope="col">${L('What the evidence is')}</th><th scope="col">${L('Where it is kept')}</th><th scope="col">${L('Note')}</th><th class="noprint"></th></tr></thead><tbody>${idx.map(rowHtml).join('')||`<tr><td colspan="6" class="muted">${L('No evidence yet. Choose “Add a row”.')}</td></tr>`}</tbody></table></div><p class="muted noprint" id="evsv" role="status"></p>`);
 const m=main();
 m.addEventListener('input',e=>{const x=e.target,tr=x.closest('tr[data-i]');if(!tr||!x.dataset.f)return;E[+tr.dataset.i][x.dataset.f]=x.value;save();$('#evsv').textContent=L('Saved')});
 $('#evf').onchange=e=>evidence(e.target.value);
 $('#evadd').onclick=()=>{E.push({d:new Date().toISOString().slice(0,10),a:f?f.slice(1)+'.1':'',w:'',k:'',n:''});save();evidence(f)};
 $$('[data-del]',m).forEach(b=>b.onclick=()=>{if(confirm(L('Remove this row?'))){E.splice(+b.dataset.del,1);save();evidence(f)}});
 $('#evword').onclick=()=>wordFile(L('Evidence log'),L('Evidence log'),evWordBody());
}
function evWordBody(){const E=EV();const A=Object.fromEntries(areaList().map(x=>[x.a.code,x.a]));
 return `<table><tr><th>${L('Date')}</th><th>${L('Area')}</th><th>${L('What the evidence is')}</th><th>${L('Where it is kept')}</th><th>${L('Note')}</th></tr>${E.length?E.map(r=>`<tr><td>${esc(r.d||'')}</td><td>${esc(r.a||'')} ${r.a&&A[r.a]?esc(areaName(A[r.a])):''}</td><td>${esc(r.w||'')}</td><td>${esc(r.k||'')}</td><td>${esc(r.n||'')}</td></tr>`).join(''):`<tr><td colspan="5">&nbsp;</td></tr>`}</table>`}

/* ---------- Level cards ---------- */
function levelCards(code){
 const D=TKD();const all=areaList();const cur=all.find(x=>x.a.code===code)||all[0];const a=cur.a;
 const lvn=i=>ar()?D.levels[i].ar:D.levels[i].en;const rub=gg(a,'rub');const act=gg(a,'act');
 const LV=(tk().lv=tk().lv||{});const mine=LV[a.code];
 const cards=rub.map((t,i)=>`<article class="card lvcard${mine===i?' mine':''}"><h3><span class="lvb lv${i+1}">${esc(lvn(i))}</span></h3><p>${esc(t)}</p><label class="ch noprint"><input type="radio" name="lvmine" value="${i}" ${mine===i?'checked':''}> <span>${L('This is where I am now')}</span></label></article>`).join('');
 const next=mine!=null&&mine<3?`<section class="card"><h2 class="serif">${L('To move up one level')}: ${esc(lvn(mine+1))}</h2><p><b>${L('What it looks like')}</b>: ${esc(rub[mine+1])}</p><h3>${L('Try one of these actions this term')}</h3><ol>${act.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="muted">${L('Keep the evidence:')} ${esc(gg(a,'ev').slice(0,3).join('; '))}.</p></section>`:mine===3?`<p class="notice">${L('You are at the Expert level for this area. Share what works with another principal, and keep your evidence up to date.')}</p>`:`<p class="notice noprint">${L('Choose the card that best describes your school, and you will see how to move up one level.')}</p>`;
 pageShell(L('Level cards'),L('Each area of the Standards has four levels. Read them, choose the one that fits your school today, and see what to do next.'),
 `<div class="toolrow noprint"><label for="lva" class="l" style="margin:0 8px">${L('Area')}</label><select id="lva">${areaOpts(a.code)}</select><button class="btn sm ghost" data-tkprint>${ic('print')} ${L('Print')}</button></div>
 <h2 class="tkh"><bdi dir="ltr">${a.code}</bdi> ${esc(areaName(a))}</h2><p>${esc(gg(a,'def'))}</p><div class="lvgrid">${cards}</div><div id="lvnext">${next}</div>`);
 $('#lva').onchange=e=>go('/tools/levels/'+e.target.value);
 $$('input[name=lvmine]',main()).forEach(r=>r.onchange=()=>{LV[a.code]=+r.value;save();levelCards(a.code)});
}

/* ---------- Template letters ---------- */
function letters(id){
 const D=TKD();const LT=D.letters||[];const t=LT.find(x=>x.id===id);
 if(!t){pageShell(L('Template letters and notices'),L('Choose a letter, fill in the blanks, and copy, print or download it. Each letter is written in simple, polite language. Change anything you wish.'),`<div class="tkgrid">${LT.map(x=>`<a class="card tk" href="#/tools/letters/${x.id}"><span class="tkic">${ic('page')}</span><h2>${esc(pr(x.title))}</h2><span class="tkgo">${L('Open')} ${ic('right')}</span></a>`).join('')}</div>`);return}
 const LTV=(tk().lt=tk().lt||{});const V=LTV[id]=LTV[id]||{};
 const idx=ar()?2:1;
 const fill=()=>(ar()?t.ar:t.en).replace(/\{\{(\w+)\}\}/g,(m,k)=>V[k]||'……………');
 pageShell(pr(t.title),L('Fill in the blanks. The letter updates as you type. Names of learners should not appear in a letter that goes to many families. Your words are saved on this device.'),
 `<div class="lettergrid"><form class="form noprint" id="lf" onsubmit="return false">${t.fields.map(f=>`<div class="fld"><label class="l" for="lf_${f[0]}">${esc(f[idx])}</label><input type="text" id="lf_${f[0]}" data-k="${f[0]}" value="${esc(V[f[0]]||'')}"></div>`).join('')}</form>
 <div><div class="letterbox" id="lbox" dir="${ar()?'rtl':'ltr'}" lang="${ar()?'ar':'en'}">${esc(fill()).replace(/\n/g,'<br>')}</div>
 <div class="toolrow noprint"><button class="btn lime" id="lcopy">${L('Copy the letter')}</button><button class="btn sm ghost" data-tkprint>${ic('print')} ${L('Print')}</button><button class="btn sm ghost" id="lword">${ic('page')} ${L('Download as Word')}</button><a class="btn sm ghost" href="#/tools/letters">${L('All letters')}</a></div>
 <p class="noprint muted">${L('Tip: change the language of this page to see the letter in the other language.')}</p></div></div>`);
 $('#lf').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;V[k]=e.target.value;save();$('#lbox').innerHTML=esc(fill()).replace(/\n/g,'<br>')});
 $('#lcopy').onclick=async()=>{try{await navigator.clipboard.writeText(fill());say(L('Copied.'))}catch(e){const r=document.createRange();r.selectNodeContents($('#lbox'));const s=getSelection();s.removeAllRanges();s.addRange(r);say(L('Press Ctrl+C to copy.'))}};
 $('#lword').onclick=()=>wordFile(pr(t.title),pr(t.title),`<p>${esc(fill()).replace(/\n/g,'<br>')}</p>`);
}

/* ---------- Glossary ---------- */
function glossary(){
 const G=TKD().glossary||[];
 pageShell(L('Short glossary'),L('The key terms of the course in English and Arabic. These are the terms agreed with the Arabic reviewer.'),
 `<div class="toolrow noprint"><label for="gq" class="l" style="margin:0 8px">${L('Search')}</label><input type="search" id="gq" style="min-width:220px"><button class="btn sm ghost" data-tkprint>${ic('print')} ${L('Print')}</button></div>
 <div class="tw"><table class="tktable" id="gt"><thead><tr><th scope="col" dir="ltr">English</th><th scope="col" dir="rtl">العربية</th></tr></thead><tbody>${G.map(g=>`<tr><td dir="ltr" lang="en">${esc(g[0])}</td><td dir="rtl" lang="ar">${esc(g[1])}</td></tr>`).join('')}</tbody></table></div>`);
 $('#gq').oninput=e=>{const q=e.target.value.trim().toLowerCase();$$('#gt tbody tr').forEach(tr=>tr.hidden=!!q&&!tr.textContent.toLowerCase().includes(q))};
}

/* ---------- Quick cards ---------- */
function areasOf(mid){const AM=TKD().areaModules||{};return areaList().filter(x=>(AM[x.a.code]||[]).includes(mid))}
function quick(mid){
 const CAT=X.cat();
 if(!mid||!modInfo(mid)){
  pageShell(L('Quick cards'),L('One page for each module. Choose a module, then print the card and keep it on your desk.'),CAT.courses.filter(c=>c.modules.length&&c.id!=='start').map(c=>`<h2 class="tkh">${esc(c.short)} · ${esc(c.title)}</h2><ul class="flist">${c.modules.map(m=>`<li><span><b>${esc(m.id)}</b> · ${esc(m.title)}</span><span class="acts"><a class="btn sm ghost" href="#/tools/quick/${esc(m.id)}">${L('Open')}</a></span></li>`).join('')}</ul>`).join(''));return}
 const r=modInfo(mid),m=r.m;const A=areasOf(mid);
 const lessons=m.steps.filter(s=>s.t==='page'&&/^(Lesson|الدرس)\s*\d/.test(s.title)).map(s=>s.title.replace(/^(Lesson|الدرس)\s*\d+\s*[:：]\s*/,''));
 const task=m.steps.find(s=>s.t==='task');const form=m.steps[r.fi];
 const a0=A[0];
 const ids=CAT.courses.flatMap(c=>c.modules.map(x=>x.id)).filter(i=>i!=='START');const k=ids.indexOf(mid);
 const body=`<article class="qcard card"><header><div class="label">${esc(r.c.short)} · ${esc(mid)}</div><h2 class="serif">${esc(m.title)}</h2></header>
 ${a0?`<p class="qdef">${esc(gg(a0.a,'plain'))}</p>`:''}
 <div class="two2"><div><h3>${L('What you learn')}</h3><ul>${lessons.map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul></div>
 <div><h3>${L('Ask yourself')}</h3><ul>${a0?gg(a0.a,'ask').slice(0,4).map(x=>`<li>${esc(x)}</li>`).join(''):'<li>—</li>'}</ul></div></div>
 <div class="two2"><div><h3>${L('Evidence to keep')}</h3><ul>${a0?gg(a0.a,'ev').slice(0,4).map(x=>`<li>${esc(x)}</li>`).join(''):'<li>—</li>'}</ul></div>
 <div><h3>${L('Try this first')}</h3><ul>${a0?gg(a0.a,'act').slice(0,2).map(x=>`<li>${esc(x)}</li>`).join(''):'<li>—</li>'}</ul></div></div>
 <div class="qfoot"><p><b>${L('Form')}</b>: ${form?esc(form.title):'—'}</p><p><b>${L('School task')}</b>: ${task?esc(task.title):'—'}</p>${A.length?`<p><b>${L('Standards areas')}</b>: ${A.map(x=>`<bdi dir="ltr">${x.a.code}</bdi> ${esc(areaName(x.a))}`).join(' · ')}</p>`:''}</div></article>`;
 pageShell(L('Quick card')+' · '+mid,'',`<div class="toolrow noprint"><button class="btn lime" data-tkprint>${ic('print')} ${L('Print this card')}</button><a class="btn sm ghost" href="#/tools/quick">${L('All cards')}</a>${k>0?`<a class="btn sm ghost" href="#/tools/quick/${ids[k-1]}">${ic('left')} ${esc(ids[k-1])}</a>`:''}${k<ids.length-1?`<a class="btn sm ghost" href="#/tools/quick/${ids[k+1]}">${esc(ids[k+1])} ${ic('right')}</a>`:''}<a class="btn sm ghost" href="#/m/${esc(mid)}/0">${L('Open the module')}</a></div>${body}`);
}

/* ---------- Portfolio ---------- */
async function portfolio(){
 const CAT=X.cat();const rows=[];
 CAT.courses.forEach(c=>c.modules.forEach(m=>m.steps.forEach((st,i)=>{if(st.t==='form')rows.push({c,m,i,key:m.id+':'+i})})));
 const filled=rows.filter(r=>formFilled(S().data[r.key]));const tpls=TKD().templates.filter(t=>Object.keys(tk().tpl[t.id]||{}).length);
 const res=assessScores();const answered=res.reduce((a,r)=>a+r.ans,0);const E=EV();
 pageShell(L('My portfolio'),L('Everything you have done in one file: your self-assessment, your filled-in forms, your plans and your evidence log. Print it, save it as PDF, or download it as Word, and give it to your Master Mentor.'),
 `<div class="toolrow noprint"><button class="btn lime" id="pfp">${ic('print')} ${L('Print or save as PDF')}</button><button class="btn sm ghost" id="pfw">${ic('page')} ${L('Download as Word')}</button></div>
 <ul class="tkcount" style="list-style:none;padding:0"><li>${L('Self-assessment')}: <bdi dir="ltr">${answered}/56</bdi></li><li>${L('Filled-in forms')}: <bdi dir="ltr">${filled.length}/${rows.length}</bdi></li><li>${L('Plans and tools')}: <bdi dir="ltr">${tpls.length}</bdi></li><li>${L('Evidence rows')}: <bdi dir="ltr">${E.length}</bdi></li></ul><div id="pfbody"><p class="muted">${L('Loading…')}</p></div>`);
 let html='',word='';
 const lvn=i=>ar()?TKD().levels[i-1].ar:TKD().levels[i-1].en;
 if(answered>=8){const tb=`<table><tr><th>${L('The Standard')}</th><th>${L('Average')}</th><th>${L('Level')}</th></tr>${res.map(r=>`<tr><td>${L('Standard {0}',r.s.n)}: ${esc(stdName(r.s))}</td><td>${r.mean==null?'—':`<bdi dir="ltr">${r.mean.toFixed(1)} / 4</bdi>`}</td><td>${r.mean==null?'—':esc(lvn(band(r.mean)))}</td></tr>`).join('')}</table>`;
  html+=`<section class="pfsec"><h2 class="tkh">${L('Self-assessment results')}</h2><div class="tw">${tb.replace('<table>','<table class="tktable">')}</div></section>`;word+=`<h2>${L('Self-assessment results')}</h2>${tb}`}
 for(const r of filled){const M=await X.loadMod(r.m.id);const st=M.steps[r.i];const b=formBody(st,S().data[r.key]);html+=`<section class="pfsec"><h2 class="tkh">${esc(r.m.id)} · ${esc(st.title)}</h2>${b}</section>`;word+=`<h2 style="page-break-before:always">${esc(r.m.id)} · ${esc(st.title)}</h2>${b}`}
 for(const t of tpls){const b=tplWordBody(t,tk().tpl[t.id]);html+=`<section class="pfsec"><h2 class="tkh">${esc(pr(t.title))}</h2>${b}</section>`;word+=`<h2 style="page-break-before:always">${esc(pr(t.title))}</h2>${b}`}
 if(E.length){const b=evWordBody();html+=`<section class="pfsec"><h2 class="tkh">${L('Evidence log')}</h2>${b}</section>`;word+=`<h2 style="page-break-before:always">${L('Evidence log')}</h2>${b}`}
 $('#pfbody').innerHTML=html||`<p class="notice">${L('Nothing to show yet. Fill in a form or the self-assessment first.')}</p>`;
 $('#pfp').onclick=()=>window.print();$('#pfw').onclick=()=>wordFile(L('My portfolio'),L('My portfolio'),word||'<p>&nbsp;</p>');
}

function page(p,q){
 if(!window.WLS_TKD){main().innerHTML=`<p style="padding:40px">${L('Sorry, the toolkit could not be loaded. Please reload the page.')}</p>`;return}
 if(!p)return toolsHome();
 if(p==='glance')return glance(q);
 if(p==='assess')return assess();
 if(p==='forms')return formsList();
 if(p==='map')return evMap();
 if(p==='evidence')return evidence();
 if(p==='levels')return levelCards(q);
 if(p==='letters')return letters(q);
 if(p==='glossary')return glossary();
 if(p==='quick')return quick(q);
 if(p==='portfolio')return portfolio();
 return template(p);
}
const fallbackRubric=mid=>{const R=(window.WLS_TKD&&window.WLS_TKD.rubrics||{})[mid];return R?(ar()?R.ar:R.en):null};
return {page,formButtons,wireForm,toolsHome,fallbackRubric};
};
