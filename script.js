(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr=v=>Array.isArray(v)?v:[];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
let DATA={},io;
// data.json 복사본 (더블클릭 file:// 실행용). data.json을 고치면 이 값도 같이 갱신 필요.
const FALLBACK={"site":{"brand":"MARST","tagline":"Ideas don't stay ideas.","subTagline":"They become reality."},"statistics":{"title":"아이디어가 결과물이 되는 수치","unit":"%","isExample":true,"data":[{"label":"예시 1","value":6},{"label":"예시 2","value":11},{"label":"예시 3","value":17},{"label":"예시 4","value":23},{"label":"예시 5","value":30},{"label":"예시 6","value":38}]},"landscape":{"quadrants":[{"id":"ieum","pos":"tl","title":"IEUM","tag":"낮은 난이도 + 높은 퀄리티","description":"아이디어를 실제 결과물로 연결하는 효율적인 개발을 지향합니다.","highlight":true},{"id":"adv","pos":"tr","title":"ADVANCED DEVELOPMENT","tag":"높은 난이도 + 높은 퀄리티","description":"높은 기술적 난이도와 전문성이 필요한 개발 방식입니다."},{"id":"simple","pos":"bl","title":"SIMPLE AI ASSISTANCE","tag":"낮은 난이도 + 낮은 퀄리티","description":"단순한 AI 활용만으로는 완성도 높은 결과물이 보장되지 않습니다."},{"id":"other","pos":"br","title":"OTHER DEVELOPMENT APPROACHES","tag":"높은 난이도 + 낮은 퀄리티","description":"투입한 난이도와 시간이 반드시 높은 결과물로 연결되는 것은 아닙니다."}]},"why":[{"no":"01","title":"IDEA TO PRODUCT","text":"아이디어를 실제 작동하는 서비스로 발전시킵니다."},{"no":"02","title":"FULL-STACK THINKING","text":"프론트엔드만이 아니라 백엔드와 데이터베이스까지 함께 고려합니다."},{"no":"03","title":"BUILD AND TEST","text":"직접 만들고 테스트하며 문제를 해결합니다."},{"no":"04","title":"PRACTICAL DEVELOPMENT","text":"실제로 사용할 수 있는 프로그램과 서비스를 지향합니다."},{"no":"05","title":"CONTINUOUS EXPERIMENT","text":"새로운 기술과 아이디어를 지속적으로 실험합니다."}],"ieum":{"slogan":"Connecting Ideas to Results.","intro":["아이디어는 혼자 생각하는 것에서 끝날 수 있습니다.","하지만 함께 만들고 발전시키면 실제 결과물이 될 수 있습니다.","IEUM은 아이디어와 결과물을 연결하는 것을 목표로 합니다."]},"projects":[{"id":"ieum-talk","name":"IEUM Talk","category":"Desktop","group":"IEUM","description":"","purpose":"","stack":["Vite","Electron","Firebase","JavaScript"],"status":"정보 준비 중","links":[]},{"id":"ieum-ram","name":"IEUM RAM Manager","category":"Desktop","group":"IEUM","description":"","purpose":"","stack":["Electron","JavaScript","Windows System Management"],"status":"정보 준비 중","links":[]},{"id":"ieum-hiking","name":"IEUM Hiking","category":"Mobile","group":"IEUM","description":"","purpose":"","stack":["Vite","Capacitor","JavaScript"],"status":"정보 준비 중","links":[]},{"id":"ieum-store","name":"IEUM App Store","category":"Web / Desktop","group":"IEUM","description":"","purpose":"","stack":["Web","Desktop Application"],"status":"정보 준비 중","links":[]},{"id":"ieum-quick","name":"IEUM QuickLaunch","category":"Desktop","group":"IEUM","description":"","purpose":"","stack":["Python","Tkinter"],"status":"정보 준비 중","links":[]},{"id":"mawstudio","name":"MarstAIWebStudio","category":"","group":"","description":"","purpose":"","stack":[],"status":"정보 준비 중","links":[]},{"id":"jammin","name":"Jammin Coin","category":"","group":"","description":"","purpose":"","stack":[],"status":"정보 준비 중","links":[]}],"members":[{"id":"marst","name":"MARST","role":"총괄 기획자 겸 동아리장","intro":"","projects":[]},{"id":"nex","name":"NEX","role":"Marst의 핵심 파트너","intro":"","projects":[]},{"id":"duo","name":"DUO","role":"Marst의 도움자로 합류했던 구성원","intro":"","projects":[]}],"chronology":{"version":"1.0.0","events":[{"id":"e01","date":"2022~2023년","title":"KoreaSung 만들어짐","description":"","category":"origin","people":[],"status":"pending"},{"id":"e02","date":"2023~2024년","title":"Massier36 만들어짐","description":"","category":"origin","people":[],"status":"pending"},{"id":"e03","date":"2024년경","title":"코딩 시작","description":"","category":"coding","people":[],"status":"pending"},{"id":"e04","date":"2025년 초","title":"데이터베이스 개발","description":"","category":"coding","people":[],"status":"pending"},{"id":"e05","date":"2025년 중반","title":"본격적인 코딩 시작","description":"","category":"coding","people":[],"status":"pending"},{"id":"e06","date":"2025년 말~2026년 초","title":"Marst 만들어짐","description":"","category":"origin","people":["Marst"],"status":"pending"},{"id":"e07","date":"2026년 초","title":"Unity 시작","description":"","category":"coding","people":[],"status":"pending"},{"id":"e08","date":"2026년 초","title":"MarstAIWebStudio 회사 창설","description":"","category":"company","people":["Marst"],"status":"pending"},{"id":"e09","date":"2026년 중반","title":"DuoMarst 창설","description":"","category":"company","people":["Duo","Marst"],"status":"pending"},{"id":"e10","date":"2026년 중","title":"Duo가 Marst의 도움자로 합류","description":"","category":"group","people":["Duo","Marst"],"status":"pending"},{"id":"e11","date":"2026년 7월경","title":"IEUM 창설","description":"","category":"group","people":["Marst"],"status":"pending"},{"id":"e12","date":"2026년 7월","title":"NEX가 Marst의 핵심 파트너로 합류","description":"","category":"group","people":["NEX","Marst"],"status":"pending"}]},"contact":{"github":"","email":"","website":"","ieum":""}};

/* ---------- reveal ---------- */
function observe(root=document){
  if(!io)io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  $$('.rv:not(.in),.q:not(.in),.map:not(.in)',root).forEach(el=>io.observe(el));
}

/* ---------- HERO ---------- */
function hero(){
  const g=window.gsap;
  if(!g||!window.ScrollTrigger||RM){document.body.classList.add('static');return}
  g.registerPlugin(ScrollTrigger);
  const m=innerWidth<720,k=m?.62:1,o='#obj';
  g.set(o,{xPercent:-50,yPercent:-50,opacity:0,scale:.6});
  g.set('.dr',{xPercent:-50,yPercent:-50,opacity:0});
  g.set('#hlogo',{opacity:0,scale:.9});
  g.set('.c',{opacity:0,y:12});g.set('.gs',{xPercent:-50,opacity:0,scaleX:.2});
  const tl=g.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',start:'top top',end:m?'+=360%':'+=640%',pin:'.pin',scrub:.6,invalidateOnRefresh:true}});
  const cap=(i,t)=>tl.to(`.c:nth-child(${i})`,{opacity:1,y:0,duration:.4},t).to(`.c:nth-child(${i})`,{opacity:0,y:-12,duration:.4},t+1.4);
  // SCENE 01 IDEA
  tl.to(o,{opacity:1,scale:1,duration:1},0).to('.hint',{opacity:0,duration:.4},0);
  cap(1,.6);
  tl.to(o,{x:-120*k,rotation:90,rotationY:30,scale:1.25,duration:1.2},.8).to(o,{x:0,rotation:0,rotationY:0,scale:1,duration:1},2);
  // SCENE 02 CODE
  tl.to(o,{width:380*k,height:230*k,borderRadius:14,duration:1.2},3.1)
    .to('.ed',{opacity:1,duration:.6},3.5).to('.ed i',{scaleX:1,stagger:.12,duration:.3},3.7);
  cap(2,3.3);
  // SCENE 03 REPOSITORY
  tl.to('.ed',{opacity:0,duration:.5},5.3).to(o,{width:320*k,height:240*k,duration:1},5.3)
    .to('.repo',{opacity:1,duration:.5},5.7).to('.repo .dw',{strokeDashoffset:0,stagger:.1,duration:.6},5.8);
  cap(3,5.5);
  // SCENE 04 PRODUCT
  tl.to('.repo',{opacity:0,duration:.5},7.5).to(o,{width:420*k,height:270*k,duration:1},7.5)
    .to('.dash',{opacity:1,duration:.5},7.9).from('.dash b',{scale:.6,opacity:0,stagger:.1,duration:.4},8);
  cap(4,7.7);
  // SCENE 05 TRANSFORMATION: fall, splash, gather
  tl.to('.dash',{opacity:0,duration:.4},9.6)
    .to(o,{y:'32vh',width:90*k,height:90*k,borderRadius:45*k,ease:'power2.in',duration:1},9.6).to('.gs',{opacity:.7,scaleX:1,ease:'power2.in',duration:1},9.6)
    .to(o,{scaleY:.5,duration:.2},10.5).to(o,{opacity:0,duration:.1},10.7)
    .fromTo('.dr',{x:0,y:'32vh',opacity:0,scale:.5},{opacity:1,scale:1,x:i=>(i-4.5)*(m?24:48),y:i=>`-${6+Math.sin(i*1.7+1)*8+8}vh`,ease:'power2.out',stagger:.03,duration:1},10.7)
    .to('.dr',{x:0,y:0,scale:.6,ease:'power2.inOut',duration:.9},11.9)
    // SCENE 06 MARST
    .to('.dr',{opacity:0,duration:.3},12.8).to('.gs',{opacity:0,duration:.5},11.9).to('#hlogo',{opacity:1,scale:1,duration:.9},12.7)
    .to('#hlogo h2',{filter:'drop-shadow(0 0 28px rgba(167,139,250,.65))',duration:.9},13.2)
    .to('#hlogo',{opacity:0,y:'-=60',duration:.8},15).to({},{duration:.4},15.8);
}

/* ---------- STATS ---------- */
function stats(s){
  const box=$('#chart'),pts=arr(s?.data).filter(p=>Number.isFinite(+p.value));
  if(s?.title)$('#statTitle').textContent=s.title;
  if(!pts.length){box.innerHTML='<p class="empty">데이터 준비 중</p>';return}
  const W=800,H=360,m={l:52,r:26,t:20,b:46},n=pts.length,u=s.unit||'';
  const mx=Math.max(20,Math.ceil(Math.max(...pts.map(p=>+p.value))/20)*20);
  const P=pts.map((p,i)=>({x:m.l+i*(W-m.l-m.r)/Math.max(n-1,1),y:m.t+(H-m.t-m.b)*(1-p.value/mx),p}));
  let d=`M${P[0].x},${P[0].y}`;
  for(let i=0;i<n-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;
    d+=`C${b.x+(c.x-a.x)/6},${b.y+(c.y-a.y)/6} ${c.x-(e.x-b.x)/6},${c.y-(e.y-b.y)/6} ${c.x},${c.y}`}
  let grid='';for(let i=0;i<=4;i++){const v=mx/4*i,y=m.t+(H-m.t-m.b)*(1-i/4);
    grid+=`<line class="gl" x1="${m.l}" x2="${W-m.r}" y1="${y}" y2="${y}"/><text x="${m.l-10}" y="${y+4}" text-anchor="end">${v}${esc(u)}</text>`}
  const xl=P.map(q=>`<text x="${q.x}" y="${H-18}" text-anchor="middle">${esc(q.p.label||'')}</text>`).join('');
  const dots=P.map((q,i)=>`<circle class="hit" cx="${q.x}" cy="${q.y}" r="18" tabindex="0" data-i="${i}" aria-label="${esc(q.p.label)} ${q.p.value}${esc(u)}"/><circle class="pt" cx="${q.x}" cy="${q.y}" r="6" style="transition-delay:${.4+i*.3}s"/>`).join('');
  box.innerHTML=(s.isExample?'<span class="badge">EXAMPLE DATA · 예시 데이터 (실제 통계 아님)</span>':'')+
   `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="시간에 따른 아이디어 구현 비율 꺾은선 그래프"><defs><linearGradient id="lg"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#7DD3FC"/></linearGradient></defs>
   ${grid}${xl}<text x="${m.l}" y="12" fill="#A1A1AA">결과물로 구현된 비율 ↑</text><text x="${W-m.r}" y="${H-2}" text-anchor="end">시간 →</text>
   <path class="ln" pathLength="1" d="${d}"/>${dots}</svg><div class="tip" role="tooltip"></div>`;
  const tip=$('.tip',box),svg=$('svg',box);
  const show=c=>{const q=P[+c.dataset.i],r=svg.getBoundingClientRect(),b=box.getBoundingClientRect(),k=r.width/W;
    tip.textContent=`${q.p.label}: ${q.p.value}${u}`;tip.style.left=(r.left-b.left+q.x*k)+'px';tip.style.top=(r.top-b.top+q.y*k)+'px';tip.classList.add('on')};
  $$('.hit',box).forEach(c=>{c.addEventListener('mouseenter',()=>show(c));c.addEventListener('focus',()=>show(c));
    c.addEventListener('touchstart',()=>show(c),{passive:true});c.addEventListener('mouseleave',()=>tip.classList.remove('on'));c.addEventListener('blur',()=>tip.classList.remove('on'))});
  document.addEventListener('touchstart',e=>{if(!box.contains(e.target))tip.classList.remove('on')},{passive:true});
}

/* ---------- LANDSCAPE ---------- */
function landscape(l){
  const order=['tl','tr','bl','br'],qs=arr(l?.quadrants);
  const html=order.map((pos,i)=>{const q=qs.find(x=>x.pos===pos);if(!q)return'<div></div>';
    return`<article class="q${q.highlight?' hl':''}"  tabindex="0" role="button" data-pos="${pos}" style="transition-delay:${q.highlight?'2.3s':(.9+i*.25)+'s'}"><small>${esc(q.tag)}</small><h3>${esc(q.title)}</h3><p>${esc(q.description)}</p></article>`}).join('');
  $('#map').innerHTML='<span class="ax l">낮은 난이도</span><span class="ax r">높은 난이도</span><span class="ax t">높은 퀄리티</span><span class="ax bt">낮은 퀄리티</span>'+html;
}

/* ---------- WHY ---------- */
function why(list){
  $('#whyList').innerHTML=arr(list).map(w=>`<div class="wi"><div class="n">${esc(w.no)}</div><div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div></div>`).join('');
  const wo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});
  $$('.wi').forEach(el=>wo.observe(el));
}

/* ---------- PROJECTS ---------- */
const AC=['#A78BFA','#7DD3FC','#C4B5FD','#67E8F9','#93C5FD','#D8B4FE','#A5F3FC'];
function prev(i){
  const a=[AC[i%AC.length],'#7DD3FC'],s=i*37;let r='';
  for(let j=0;j<5;j++){const x=20+((s*(j+3))%240),y=14+((s*(j+5))%90),w=20+((s+j*23)%60);
    r+=j%2?`<circle cx="${x}" cy="${y}" r="${w/3}" fill="none" stroke="${a[j%2]}" stroke-width="2" opacity=".7"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${w/2}" rx="4" fill="${a[(j+i)%2]}" opacity=".35"/>`}
  return`<svg viewBox="0 0 300 130" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${r}</svg>`;
}
function projects(list){
  const ps=arr(list);
  $('#projList').innerHTML=ps.length?ps.map((p,i)=>`<button class="card rv" data-id="${esc(p.id)}" style="--ac:${AC[i%AC.length]};transition-delay:${(i%3)*.12}s">${prev(i)}<div class="in2"><small>${esc(p.category||'CATEGORY TBD')}</small><h3>${esc(p.name)}</h3><p>${esc(p.description||'상세 설명은 준비 중입니다.')}</p><div class="tags">${arr(p.stack).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="meta"><b>${esc(p.status||'준비 중')}</b><span>상세 보기 →</span></div></div></button>`).join(''):'<p class="empty">프로젝트 준비 중</p>';
}
const modal=$('#modal');
function openProject(id){
  const p=arr(DATA.projects).find(x=>x.id===id);if(!p)return;
  const links=arr(p.links).filter(l=>l&&l.url);
  $('#mBody').innerHTML=`<small style="color:var(--b);letter-spacing:.2em">${esc(p.category||'CATEGORY TBD')}</small><h3 id="mTitle">${esc(p.name)}</h3>
  <h4>프로젝트 소개</h4><p>${esc(p.description||'준비 중입니다.')}</p><h4>개발 목적</h4><p>${esc(p.purpose||'준비 중입니다.')}</p>
  <h4>기술 스택</h4>${arr(p.stack).length?`<div class="tags">${p.stack.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'<p>준비 중입니다.</p>'}
  <h4>개발 상태</h4><p>${esc(p.status||'준비 중')}</p><h4>관련 링크</h4>${links.length?`<ul>${links.map(l=>`<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label||l.url)}</a></li>`).join('')}</ul>`:'<p>등록된 링크가 없습니다.</p>'}`;
  modal.showModal();
}

/* ---------- IEUM ---------- */
function ieum(d,members,projs){
  if(d?.slogan)$('#ieumSlogan').textContent=d.slogan;
  $('#ieumIntro').innerHTML=arr(d?.intro).map(t=>`<p>${esc(t)}</p>`).join('');
  $('#members').innerHTML=arr(members).map(m=>`<article class="mem rv"><div class="av" aria-hidden="true">${esc((m.name||'?')[0])}</div><h3>${esc(m.name)}</h3><div class="role">${esc(m.role)}</div><p>${esc(m.intro||'소개는 준비 중입니다.')}</p><p style="margin-top:8px;font-size:.78rem">담당 프로젝트: ${arr(m.projects).length?arr(m.projects).map(esc).join(', '):'준비 중'}</p></article>`).join('');
  const ip=arr(projs).filter(p=>p.group==='IEUM');
  $('#ieumProj').innerHTML=ip.length?ip.map(p=>`<button data-id="${esc(p.id)}">${esc(p.name)}</button>`).join(''):'<span style="color:var(--t2)">준비 중</span>';
}

/* ---------- CHRONOLOGY ---------- */
function chrono(c){
  const ev=arr(c?.events),yr=e=>parseInt(String(e.date||'').match(/\d{4}/)?.[0])||0;
  const years=[...new Set(ev.map(yr))].filter(Boolean).sort(),cats=[...new Set(ev.map(e=>e.category).filter(Boolean))];
  const st={y:'all',c:'all'},fl=$('#filters'),tl=$('#tl');
  const chip=(k,v,t)=>`<button data-k="${k}" data-v="${esc(v)}">${esc(t)}</button>`;
  fl.innerHTML=chip('y','all','전체 연도')+years.map(y=>chip('y',y,y)).join('')+'<span style="width:100%"></span>'+chip('c','all','전체 분류')+cats.map(x=>chip('c',x,x.toUpperCase())).join('');
  const draw=()=>{
    $$('button',fl).forEach(b=>b.classList.toggle('on',String(st[b.dataset.k])===b.dataset.v));
    const list=[...ev].sort((a,b)=>yr(a)-yr(b)).filter(e=>(st.y==='all'||yr(e)==st.y)&&(st.c==='all'||e.category===st.c));
    tl.innerHTML=list.length?list.map(e=>`<li class="ev rv" data-y="${yr(e)||''}"><time>${esc(e.date)}</time><i class="dot"></i><div class="evc"><button aria-expanded="false" aria-controls="d-${esc(e.id)}"><span>${esc(e.title)}</span><i>+</i></button><div class="det" id="d-${esc(e.id)}" hidden>${esc(e.description||'상세 설명은 준비 중입니다.')}<small>${esc((e.category||'').toUpperCase())}${arr(e.people).length?' · '+arr(e.people).map(esc).join(', '):''} · ${esc(e.status||'')}</small></div></div></li>`).join(''):'<li class="empty">해당하는 사건이 없습니다.</li>';
    observe(tl);onScroll();
  };
  fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st[b.dataset.k]=b.dataset.v;draw()});
  tl.addEventListener('click',e=>{const b=e.target.closest('.evc>button');if(!b)return;
    const open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!open);$('#'+b.getAttribute('aria-controls')).hidden=open});
  draw();
}

/* ---------- CONTACT ---------- */
function contact(c){
  const L=[['GitHub',c?.github],['IEUM',c?.ieum||c?.website],['Contact',c?.email?'mailto:'+c.email:'']];
  $('#links').innerHTML=L.map(([t,u])=>u?`<a href="${esc(u)}"${u.startsWith('http')?' target="_blank" rel="noopener noreferrer"':''}>${t}</a>`:`<a class="off" aria-disabled="true" tabindex="-1" title="준비 중">${t}</a>`).join('');
}

function selQ(q){$$('.q').forEach(x=>x.classList.toggle('sel',x===q));const d=arr(DATA.landscape?.quadrants).find(x=>x.pos===q.dataset.pos);if(d)$('#qd').innerHTML=`<b>${esc(d.title)}</b><small>${esc(d.tag)}</small><p>${esc(d.description)}</p><p class="cn">개념적 포지셔닝이며 객관적인 성능 측정 결과가 아닙니다.</p>`}
function split(){$$('.h').forEach(h=>{if(h.dataset.s)return;h.dataset.s=1;const w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',w.join(' '));h.innerHTML=w.map((t,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(t)}</span></span>`).join(' ')})}
/* ---------- NAV / SCROLL ---------- */
let tk=0;
function onScroll(){
  if(tk)return;
  tk=requestAnimationFrame(()=>{tk=0;
    const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    $('#bar').style.transform=`scaleX(${h>0?Math.min(y/h,1):0})`;
    $('#nav').classList.toggle('sc',y>40);$('#top').classList.toggle('show',y>700);
    let a='home',sid='hero';$$('[data-nav]').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.4){a=s.dataset.nav;sid=s.id}});document.body.dataset.s=sid;
    $$('#menu a').forEach(l=>l.classList.toggle('on',l.dataset.k===a));
    let cy='—';$$('.ev').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.6&&e.dataset.y)cy=e.dataset.y});
    $('#curYear').textContent=cy;
    const vh=innerHeight,cl=v=>Math.max(0,Math.min(1,v));
    const ch=$('#chart svg');if(ch){const r=ch.getBoundingClientRect(),p=RM?1:cl((vh*.85-r.top)/(r.height*.9+vh*.2));$('.ln',ch).style.strokeDashoffset=1-p;$$('.pt',ch).forEach((c,i,l)=>{c.style.opacity=p>(i+.5)/l.length*.95?1:0})}
    const t=$('#tl');if(t){const r=t.getBoundingClientRect();t.style.setProperty('--tp',cl((vh*.6-r.top)/r.height))}
    let best=null,bd=1e9;$$('.ev').forEach(e=>{const r=e.getBoundingClientRect(),dd=Math.abs(r.top+r.height/2-vh*.5);if(dd<bd){bd=dd;best=e}e.classList.remove('act')});if(best&&bd<vh*.4)best.classList.add('act');
    if(!RM&&innerWidth>860)$$('[data-px]').forEach(e=>{const r=e.getBoundingClientRect();e.style.translate=`0 ${(r.top+r.height/2-vh/2)*-.08}px`});
  });
}
function ui(){
  const menu=$('#menu'),bg=$('#burger');
  const close=()=>{menu.classList.remove('open');bg.setAttribute('aria-expanded','false');document.body.style.overflow=''};
  bg.addEventListener('click',()=>{const o=!menu.classList.contains('open');menu.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''});
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-go]');
    if(a){e.preventDefault();close();const id=a.getAttribute('href'),t=$(id),b=RM?'auto':'smooth';
      if(id==='#hero')scrollTo({top:0,behavior:b});else if(t)t.scrollIntoView({behavior:b})}
    const c=e.target.closest('.card,#ieumProj button');if(c)openProject(c.dataset.id);const q=e.target.closest('.q');if(q)selQ(q);
  });
  addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&e.target.classList?.contains('q'))selQ(e.target)});
  if(matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.q,.mem');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
  $('#mClose').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  $('#top').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll,{passive:true});
  onScroll();
}

/* ---------- INIT ---------- */
async function init(){
  ui();hero();
  try{
    if(location.protocol==='file:')throw new Error('file://');
    const r=await fetch('data.json',{cache:'no-cache'});
    if(!r.ok)throw new Error('HTTP '+r.status);
    DATA=await r.json();
  }catch(err){DATA=FALLBACK}
  const safe=f=>{try{f()}catch(e){console.warn('render skipped:',e.message)}};
  safe(()=>stats(DATA.statistics));safe(()=>landscape(DATA.landscape));safe(()=>why(DATA.why));
  safe(()=>projects(DATA.projects));safe(()=>ieum(DATA.ieum,DATA.members,DATA.projects));
  safe(()=>chrono(DATA.chronology));safe(()=>contact(DATA.contact));
  split();observe();onScroll();
  if(window.ScrollTrigger)ScrollTrigger.refresh();
}
init();
})();
