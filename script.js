(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr=v=>Array.isArray(v)?v:[];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
let QL=(()=>{const c=navigator.hardwareConcurrency||4,m=navigator.deviceMemory||4;return navigator.connection?.saveData||c<=2||m<=2?0:(c<=4||m<=4||innerWidth<720)?1:2})();
document.documentElement.dataset.q=['low','mid','high'][QL];
let DATA={},io;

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
  const m=innerWidth<720,k=m?.62:Math.min(1.6,Math.max(.85,Math.min(innerWidth/1280,innerHeight/760))),o='#obj',W=560*k,H=340*k,sp=m?18:36*k;
  document.documentElement.style.setProperty('--us',k);
  g.set(o,{xPercent:-50,yPercent:-50,opacity:0,scale:.6});
  g.set('.dr,.pd',{xPercent:-50,yPercent:-50,opacity:0,y:'32vh'});
  g.set('.dr',{scale:i=>.55+(i%4)*.22});
  g.set('.pd',{scaleX:.4,scaleY:.1});
  g.set('#hlogo',{opacity:0,scale:.9,filter:'blur(14px)'});
  g.set('.c',{opacity:0,y:12});g.set('.gs',{xPercent:-50,opacity:0,scaleX:.2});
  g.set('.cl',{clipPath:'inset(0 100% 0 0)'});g.set('.bh',{xPercent:-50,yPercent:-50,opacity:0,scale:.6});
  const tl=g.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',start:'top top',end:m?'+=900%':'+=1500%',pin:'.pin',scrub:1.2,invalidateOnRefresh:true,onUpdate:s=>{const T=[0,.18,.35,.5,.61,.86];let i=0;T.forEach((t,j)=>{if(s.progress>=t)i=j});$$('.rail i').forEach((d,j)=>d.classList.toggle('on',j===i))}}});
  const cap=(i,t)=>tl.to(`.c:nth-child(${i})`,{opacity:1,y:0,duration:.4},t).to(`.c:nth-child(${i})`,{opacity:0,y:-12,duration:.4},t+1.4);
  // 01 IDEA
  tl.to(o,{opacity:1,scale:1,duration:1},0).to('.hint',{opacity:0,duration:.4},0).to('.orb',{opacity:.9,duration:.8},.4).to('.orb',{opacity:0,duration:.5},2.8).to('.bulb',{opacity:1,duration:.8},.4).to('.bulb',{opacity:0,duration:.5},2.8).to('.bh',{opacity:.9,scale:1.3,duration:1},.4).to('.bh',{opacity:0,scale:2,duration:.6},2.8);cap(1,.6);
  tl.to(o,{x:-120*k,rotation:90,rotationY:30,scale:1.25,duration:1.2},.8).to(o,{x:0,rotation:0,rotationY:0,scale:1,duration:1},2);
  // 02 VS CODE
  tl.to(o,{width:W,height:H,borderRadius:10,duration:1.2},3.1).to('.ed',{opacity:1,duration:.5},3.6)
    .to('.cl',{clipPath:'inset(0 0% 0 0)',stagger:.15,duration:.35},3.9);cap(2,3.4);
  // 03 GITHUB
  tl.to(o,{rotationY:90,ease:'power1.in',duration:.4},6).to('.ed',{opacity:0,duration:.05},6.4).to('.repo',{opacity:1,duration:.05},6.4).to(o,{rotationY:0,ease:'power1.out',duration:.4},6.4)
    .fromTo('.repo .fr',{x:-24,opacity:0},{x:0,opacity:1,stagger:.1,duration:.3},6.7);cap(3,6.4);
  // 04 PRODUCT
  tl.to(o,{rotationY:90,ease:'power1.in',duration:.4},8.2).to('.repo',{opacity:0,duration:.05},8.6).to('.dash',{opacity:1,duration:.05},8.6).to(o,{rotationY:0,ease:'power1.out',duration:.4},8.6)
    .fromTo('.dash b',{scale:.6,opacity:0},{scale:1,opacity:1,stagger:.1,duration:.4},8.7).fromTo('.dash u',{scaleY:0},{scaleY:1,stagger:.04,duration:.35},8.95);cap(4,8.6);
  // 05 FALL + SPLASH (liquid: goo filter merges drops and puddle)
  tl.to('.dash',{opacity:0,duration:.4},10.4)
    .to(o,{y:'32vh',width:96*k,height:96*k,borderRadius:24*k,rotation:12,scaleY:1.12,ease:'power2.in',duration:1},10.4).to('.app',{opacity:1,duration:.5},10.5)
    .to('.gs',{opacity:.7,scaleX:1,ease:'power2.in',duration:1},10.4)
    .to(o,{scaleY:.3,scaleX:1.5,duration:.15},11.4).to(o,{opacity:0,duration:.1},11.5)
    .to('.pd',{opacity:1,scaleX:1.7,scaleY:.14,duration:.3},11.4)
    .to('.dr',{opacity:1,duration:.05,stagger:.02},11.5)
    .to('.dr',{x:i=>(i-6.5)*sp,duration:1.2,stagger:.02},11.5)
    .to('.dr',{y:i=>`${32-(12+(i*5%7)*4)}vh`,scaleY:i=>(.55+(i%4)*.22)*1.5,ease:'power2.out',duration:.6,stagger:.02},11.5)
    .to('.dr',{y:'32vh',scaleY:i=>(.55+(i%4)*.22)*.85,ease:'power2.in',duration:.6,stagger:.02},12.1)
    .to('.gs',{opacity:0,duration:.5},12.4)
    .to('.dr',{x:0,scale:.7,ease:'power2.inOut',duration:.6,stagger:.015},13.1)
    .to('.pd',{scaleX:1.1,scaleY:1.1,ease:'power2.inOut',duration:.7},13.1)
    .to(['.pd','.dr'],{y:0,ease:'power2.inOut',duration:1},13.9);
  // 06 MARST
  tl.to('.goo',{opacity:0,duration:.5},14.9).to('#hlogo',{opacity:1,scale:1,filter:'blur(0px)',duration:.9},14.7)
    .to('#hlogo h2',{filter:'drop-shadow(0 0 28px rgba(167,139,250,.65))',duration:.9},15.6)
    .to({},{duration:.5},16.5);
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
  box.innerHTML=(s.isExample?'<span class="badge">EXAMPLE DATA · 예시 데이터 (실제 통계 아님)</span>':'')+`<div class="kpi"><b data-v="${P[n-1].p.value}">0</b>${esc(u)}<small>${esc(P[n-1].p.label)}</small></div>`+
   `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="시간에 따른 아이디어 구현 비율 꺾은선 그래프"><defs><linearGradient id="lg"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#6EA8FF"/></linearGradient><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A78BFA" stop-opacity=".35"/><stop offset="1" stop-color="#6EA8FF" stop-opacity="0"/></linearGradient></defs>
   ${grid}${xl}<text x="${m.l}" y="12" fill="#A1A1AA">결과물로 구현된 비율 ↑</text><text x="${W-m.r}" y="${H-2}" text-anchor="end">시간 →</text>
   <path class="ar" d="${d}L${P[n-1].x},${H-m.b}L${P[0].x},${H-m.b}Z"/><path class="ln" pathLength="1" d="${d}"/>${dots}</svg><div class="tip" role="tooltip"></div>${s.source?`<p class="src"><b>${esc(s.metric||"")}</b><br>출처: ${esc(s.source)}<br>${esc(s.note||"")}</p>`:""}`;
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
  plot(qs);
}

function plot(qs){
  const box=$('#plot');if(!box)return;
  const f=pos=>arr(qs).find(q=>q.pos===pos);
  let s=7;const R=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const B={tl:[50,40,390,250],tr:[410,40,750,250],bl:[50,270,390,480],br:[410,270,750,480]},T={tr:.18,bl:.32,br:.46,tl:.62};
  let o='<svg viewBox="0 0 800 520" role="img" aria-label="난이도와 퀄리티의 개념적 포지셔닝 그래프"><path class="ax2" pathLength="1" d="M40 260H760"/><path class="ax2" pathLength="1" d="M400 20V500"/>'
   +'<text class="al" data-t=".08" x="44" y="250">낮은 난이도</text><text class="al" data-t=".08" x="756" y="250" text-anchor="end">높은 난이도</text><text class="al" data-t=".08" x="410" y="32">높은 퀄리티</text><text class="al" data-t=".08" x="410" y="508">낮은 퀄리티</text>';
  let ci='';
  for(const pos of['tr','bl','br','tl']){const q=f(pos);if(!q)continue;const[x0,y0,x1,y1]=B[pos];
    o+=`<g class="qg${q.highlight?' hl':''}" data-pos="${pos}" tabindex="0" role="button" aria-label="${esc(q.title)}"><rect class="qr" x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="8"/><g data-t="${T[pos]}">`;
    if(q.highlight){const cx=(x0+x1)/2-10,cy=y0+130;
      o+=`<text class="qs" x="${x0+12}" y="${y0+22}">${esc(q.tag)}</text>`;
      for(let i=0;i<11;i++){const a=R()*6.283,r=Math.sqrt(R())*56;o+=`<circle cx="${(cx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r).toFixed(1)}" r="${(3+R()*3).toFixed(1)}" fill="#A78BFA"/>`}
      o+=`<text class="iu" x="${cx}" y="${cy-92}" text-anchor="middle">IEUM</text>`;
      ci=`<circle class="cir" pathLength="1" cx="${cx}" cy="${cy}" r="76" transform="rotate(-90 ${cx} ${cy})"/>`;
    }else{
      o+=`<text class="qt" x="${x0+12}" y="${y0+22}">${esc(q.title)}</text><text class="qs" x="${x0+12}" y="${y0+40}">${esc(q.tag)}</text>`;
      for(let i=0;i<20;i++)o+=`<circle cx="${(x0+20+R()*(x1-x0-40)).toFixed(1)}" cy="${(y0+62+R()*(y1-y0-82)).toFixed(1)}" r="${(2+R()*3.5).toFixed(1)}" fill="${i%3?'#A1A1AA':'#6EA8FF'}" opacity=".55"/>`;
    }
    o+='</g></g>';
  }
  box.innerHTML=o+ci+'</svg>';
}
/* ---------- WHY ---------- */
function why(list){
  $('#whyList').innerHTML=arr(list).map(w=>`<div class="wi"><div class="n">${esc(w.no)}</div><div><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></div></div>`).join('');
  const wo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});
  $$('.wi').forEach(el=>wo.observe(el));
}

/* ---------- PROJECTS ---------- */
const AC=['#A78BFA','#6EA8FF','#C4B5FD','#67E8F9','#93C5FD','#D8B4FE','#A5F3FC'];
function prev(i){
  const a=[AC[i%AC.length],'#6EA8FF'],s=i*37;let r='';
  for(let j=0;j<5;j++){const x=20+((s*(j+3))%240),y=14+((s*(j+5))%90),w=20+((s+j*23)%60);
    r+=j%2?`<circle cx="${x}" cy="${y}" r="${w/3}" fill="none" stroke="${a[j%2]}" stroke-width="2" opacity=".7"/>`:`<rect x="${x}" y="${y}" width="${w}" height="${w/2}" rx="4" fill="${a[(j+i)%2]}" opacity=".35"/>`}
  return`<svg viewBox="0 0 300 130" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${r}</svg>`;
}
function projects(list){
  const ps=arr(list);
  $('#projList').innerHTML=ps.length?ps.map((p,i)=>`<button class="card rv" data-id="${esc(p.id)}" data-cat="${esc(p.category||'')}" style="--ac:${AC[i%AC.length]};transition-delay:${(i%3)*.12}s">${prev(i)}<div class="in2"><small>${esc(p.category||'CATEGORY TBD')}</small><h3>${esc(p.name)}</h3><p>${esc(p.description||'상세 설명은 준비 중입니다.')}</p><div class="tags">${arr(p.stack).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="meta"><b>${esc(p.status||'준비 중')}</b><span>상세 보기 →</span></div></div></button>`).join(''):'<p class="empty">프로젝트 준비 중</p>';
  const cs=[...new Set(ps.map(p=>p.category).filter(Boolean))],pf=$('#pf');
  if(pf){pf.innerHTML=['전체',...cs].map((c,i)=>`<button class="${i?'':'on'}" data-c="${i?esc(c):''}">${esc(c)}</button>`).join('');
    pf.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',pf).forEach(x=>x.classList.toggle('on',x===b));$$('#projList .card').forEach(c=>{c.hidden=!!b.dataset.c&&c.dataset.cat!==b.dataset.c})}}
}
const modal=$('#modal');
function openProject(id){
  const ps=arr(DATA.projects),ix=ps.findIndex(x=>x.id===id),p=ps[ix];if(!p)return;
  const links=arr(p.links).filter(l=>l&&l.url);
  $('#mBody').innerHTML=`<small style="color:var(--b);letter-spacing:.2em">${esc(p.category||'CATEGORY TBD')}</small><h3 id="mTitle">${esc(p.name)}</h3>
  <h4>프로젝트 소개</h4><p>${esc(p.description||'준비 중입니다.')}</p><h4>개발 목적</h4><p>${esc(p.purpose||'준비 중입니다.')}</p>
  <h4>기술 스택</h4>${arr(p.stack).length?`<div class="tags">${p.stack.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'<p>준비 중입니다.</p>'}
  <h4>개발 상태</h4><p>${esc(p.status||'준비 중')}</p><h4>관련 링크</h4>${links.length?`<ul>${links.map(l=>`<li><a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label||l.url)}</a></li>`).join('')}</ul>`:'<p>등록된 링크가 없습니다.</p>'}`;
  $('#mBody').insertAdjacentHTML('beforeend',`<div class="mnav"><button data-d="-1" aria-label="이전 프로젝트">←</button><span>${ix+1} / ${ps.length}</span><button data-d="1" aria-label="다음 프로젝트">→</button></div>`);
  $$('.mnav button').forEach(b=>{b.onclick=()=>openProject(ps[(ix+ +b.dataset.d+ps.length)%ps.length].id)});
  if(!modal.open)modal.showModal();
}

/* ---------- IEUM ---------- */
function ieum(d,members,projs){
  if(d?.slogan)$('#ieumSlogan').textContent=d.slogan;
  $('#ieumIntro').innerHTML=arr(d?.intro).map(t=>`<p>${esc(t)}</p>`).join('');
  $('#members').innerHTML=arr(members).map(m=>`<article class="mem rv"><div class="av" aria-hidden="true">${esc((m.name||'?')[0])}</div><h3>${esc(m.name)}</h3><div class="role">${esc(m.role)}</div><p>${esc(m.intro||'소개는 준비 중입니다.')}</p><p style="margin-top:8px;font-size:.78rem">담당 프로젝트: ${arr(m.projects).length?arr(m.projects).map(esc).join(', '):'준비 중'}</p></article>`).join('');
  const ip=arr(projs).filter(p=>p.group==='IEUM');
  $('#ieumProj').innerHTML=ip.length?ip.map(p=>`<button data-id="${esc(p.id)}">${esc(p.name)}</button>`).join(''):'<span style="color:var(--t2)">준비 중</span>';
}

function venn(ms){
  const box=$('#venn');if(!box)return;const nm=i=>esc(arr(ms)[i]?.name||['MARST','NEX','DUO'][i]);
  box.innerHTML=`<svg viewBox="0 0 720 380" role="img" aria-label="MARST, NEX, DUO의 공동창업 관계도"><defs><radialGradient id="vA"><stop offset="0" stop-color="#6EA8FF" stop-opacity=".3"/><stop offset="1" stop-color="#6EA8FF" stop-opacity=".05"/></radialGradient><radialGradient id="vB"><stop offset="0" stop-color="#A78BFA" stop-opacity=".34"/><stop offset="1" stop-color="#A78BFA" stop-opacity=".06"/></radialGradient></defs>
  <circle data-t=".1" cx="270" cy="200" r="150" fill="url(#vA)"/><circle data-t=".1" cx="450" cy="200" r="150" fill="url(#vB)"/>
  <circle class="vc" pathLength="1" cx="270" cy="200" r="150" stroke="#6EA8FF"/><circle class="vc" pathLength="1" cx="450" cy="200" r="150" stroke="#A78BFA"/>
  <g data-t=".35"><text class="vt" x="200" y="30" text-anchor="middle">DuoMarst</text><text class="vs" x="200" y="50" text-anchor="middle">COMPANY</text><text class="vt" x="520" y="30" text-anchor="middle">IEUM</text><text class="vs" x="520" y="50" text-anchor="middle">COMPANY</text></g>
  <g data-t=".5"><text class="vn" x="200" y="205" text-anchor="middle">${nm(2)}</text><text class="vs" x="200" y="226" text-anchor="middle">공동창업자</text></g>
  <g data-t=".7"><text class="vn" x="520" y="205" text-anchor="middle">${nm(1)}</text><text class="vs" x="520" y="226" text-anchor="middle">공동창업자</text></g>
  <g data-t=".85"><text class="vn vm" x="360" y="205" text-anchor="middle">${nm(0)}</text><text class="vs" x="360" y="226" text-anchor="middle">공동창업자</text></g></svg>`;
}
/* ---------- CHRONOLOGY ---------- */
function chrono(c){
  const ev=arr(c?.events),yr=e=>parseInt(String(e.date||'').match(/\d{4}/)?.[0])||0,cat=e=>[].concat(e.category||[]);
  const years=[...new Set(ev.map(yr))].filter(Boolean).sort(),cats=[...new Set(ev.flatMap(cat))];
  const st={y:'all',c:'all'},fl=$('#filters'),tl=$('#tl');
  const chip=(k,v,t)=>`<button data-k="${k}" data-v="${esc(v)}">${esc(t)}</button>`;
  fl.innerHTML=chip('y','all','전체 연도')+years.map(y=>chip('y',y,y)).join('')+'<span style="width:100%"></span>'+chip('c','all','전체 분류')+cats.map(x=>chip('c',x,x.toUpperCase())).join('');
  const draw=()=>{
    $$('button',fl).forEach(b=>b.classList.toggle('on',String(st[b.dataset.k])===b.dataset.v));
    const list=[...ev].sort((a,b)=>yr(a)-yr(b)).filter(e=>(st.y==='all'||yr(e)==st.y)&&(st.c==='all'||cat(e).includes(st.c)));
    tl.innerHTML=list.length?list.map(e=>`<li class="ev rv" data-y="${yr(e)||''}" data-c="${esc(cat(e)[0]||'')}"><time>${esc(e.date)}</time><i class="dot"></i><div class="evc"><button aria-expanded="false" aria-controls="d-${esc(e.id)}"><span>${esc(e.title)}</span><i>+</i></button><div class="det" id="d-${esc(e.id)}" hidden>${esc(e.description||'상세 설명은 준비 중입니다.')}<small>${esc(cat(e).join(' / ').toUpperCase())}${arr(e.people).length?' · '+arr(e.people).map(esc).join(', '):''} · ${esc(e.status||'')}</small></div></div></li>`).join(''):'<li class="empty">해당하는 사건이 없습니다.</li>';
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

function selQ(q){$$('.q,.qg').forEach(x=>x.classList.toggle('sel',x.dataset.pos===q.dataset.pos));const d=arr(DATA.landscape?.quadrants).find(x=>x.pos===q.dataset.pos);if(d)$('#qd').innerHTML=`<b>${esc(d.title)}</b><small>${esc(d.tag)}</small><p>${esc(d.description)}</p><p class="cn">개념적 포지셔닝이며 객관적인 성능 측정 결과가 아닙니다.</p>`}
function split(){$$('.h').forEach(h=>{if(h.dataset.s)return;h.dataset.s=1;const w=h.textContent.trim().split(/\s+/);h.setAttribute('aria-label',w.join(' '));h.innerHTML=w.map((t,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${esc(t)}</span></span>`).join(' ')})}
/* ---------- NAV / SCROLL ---------- */
let tk=0;
function onScroll(){
  if(tk)return;
  tk=requestAnimationFrame(()=>{tk=0;
    const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    $('#bar').style.transform=`scaleX(${h>0?Math.min(y/h,1):0})`;
    $('#nav').classList.toggle('sc',y>40);$('#top').classList.toggle('show',y>700);$('#top').style.setProperty('--sp',h>0?Math.min(y/h,1):0);
    let a='home',sid='hero';$$('[data-nav]').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.4){a=s.dataset.nav;sid=s.id}});document.body.dataset.s=sid;
    $$('#menu a').forEach(l=>l.classList.toggle('on',l.dataset.k===a));
    let cy='—';if($('#tl')._v)$$('.ev').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*.6&&e.dataset.y)cy=e.dataset.y});
    $('#curYear').textContent=cy;
    const vh=innerHeight,cl=v=>Math.max(0,Math.min(1,v));
    const ch=$('#chart svg');if(ch&&$('#chart')._v){const r=ch.getBoundingClientRect(),p=RM?1:cl((vh-(r.top+r.height/2))/(vh*.35));$('.ln',ch).style.strokeDashoffset=1-p;$('.ar',ch).style.clipPath=`inset(0 ${(1-p)*100}% 0 0)`;const kb=$('.kpi b');if(kb)kb.textContent=Math.round(kb.dataset.v*p);$$('.pt',ch).forEach((c,i,l)=>{c.style.opacity=p>(i+.5)/l.length*.95?1:0})}
    if(!RM)$$('.mq div').forEach((e,i)=>{if(!e.parentNode._v)return;const f=(e.parentNode.getBoundingClientRect().top-vh/2)*.6;e.style.transform=`translateX(${i%2?-f-300:f-300}px)`});
    const pl=$('#plot svg');if(pl&&$('#plot')._v){const r=pl.getBoundingClientRect(),p=RM?1:cl((vh-(r.top+r.height/2))/(vh*.35));
      $$('.ax2',pl).forEach(a=>{a.style.strokeDashoffset=1-cl(p/.2)});$$('[data-t]',pl).forEach(e=>{e.style.opacity=cl((p-e.dataset.t)/.12)});
      const c=$('.cir',pl);if(c){c.style.strokeDashoffset=1-cl((p-.72)/.28);c.style.fillOpacity=.12*cl((p-.95)/.05)}}
    const vn=$('#venn svg');if(vn&&$('#venn')._v){const r=vn.getBoundingClientRect(),p=RM?1:cl((vh-(r.top+r.height/2))/(vh*.35));$$('.vc',vn).forEach((c,i)=>{c.style.strokeDashoffset=1-cl(p/.3-i*.2)});$$('[data-t]',vn).forEach(e=>{e.style.opacity=cl((p-e.dataset.t)/.12)})}
    const t=$('#tl');if(t&&t._v){const r=t.getBoundingClientRect();t.style.setProperty('--tp',cl((vh*.6-r.top)/r.height))}
    let best=null,bd=1e9;if($('#tl')._v)$$('.ev').forEach(e=>{const r=e.getBoundingClientRect(),dd=Math.abs(r.top+r.height/2-vh*.5);if(dd<bd){bd=dd;best=e}e.classList.remove('act')});if(best&&bd<vh*.4)best.classList.add('act');
    if(!RM&&innerWidth>860)$$('[data-px]').forEach(e=>{if(!e._v)return;const r=e.getBoundingClientRect();e.style.translate=`0 ${(r.top+r.height/2-vh/2)*-.08}px`});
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
    const c=e.target.closest('.card,#ieumProj button');if(c)openProject(c.dataset.id);const q=e.target.closest('.q,.qg');if(q)selQ(q);
  });
  addEventListener('keydown',e=>{if(e.key==='Escape')close();if(modal.open&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))$(`.mnav button[data-d="${e.key==='ArrowRight'?1:-1}"]`)?.click();if(e.key==='Enter'&&(e.target.classList?.contains('q')||e.target.classList?.contains('qg')))selQ(e.target)});
  if(matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.q,.mem');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});
  if(matchMedia('(hover:hover)').matches){let gt=0;addEventListener('pointermove',e=>{if(gt)return;gt=requestAnimationFrame(()=>{gt=0;const r=document.documentElement.style;r.setProperty('--gx',e.clientX+'px');r.setProperty('--gy',e.clientY+'px')})},{passive:true})}
  if(matchMedia('(hover:hover)').matches&&!RM&&QL>0){
    const cu=$('#cur');let tx=-99,ty=-99,cx=-99,cy=-99;document.body.classList.add('hc');
    addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const T=e.target;if(!T.closest)return;
      cu.classList.toggle('hot',!!T.closest('a,button,.card,.qg,.q,.mem'));
      const mg=T.closest('.links a,.chips button,#top,.logo');if(mg){const r=mg.getBoundingClientRect();mg.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`}
      const t=T.closest('.card.in,.mem.in');if(t){const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(800px) rotateX(${-py*8}deg) rotateY(${px*10}deg) translateY(-6px)`}},{passive:true});
    document.addEventListener('pointerout',e=>{const t=e.target.closest?.('.links a,.chips button,#top,.logo,.card,.mem');if(t&&!t.contains(e.relatedTarget)){t.style.translate='';t.style.transform=''}});
    let run=0;const f=()=>{cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cu.style.transform=`translate(${cx}px,${cy}px)`;if(Math.abs(tx-cx)+Math.abs(ty-cy)>.4)requestAnimationFrame(f);else run=0};
    addEventListener('pointermove',()=>{if(!run){run=1;requestAnimationFrame(f)}},{passive:true});
  }
  $('#mClose').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  $('#top').addEventListener('click',()=>scrollTo({top:0,behavior:RM?'auto':'smooth'}));
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll,{passive:true});
  onScroll();
}

function stars(){
  const cv=$('#fx');if(RM||!cv)return;const x=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,QL<2?1.5:2),n=[20,40,80][QL];
  let W,H,P=[],mx=-999,my=-999,last=scrollY,fc=0,ft=performance.now();
  const rs=()=>{W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,z:.3+Math.random()*.9,vx:(Math.random()-.5)*.15*dpr,vy:(Math.random()-.5)*.15*dpr}))};
  rs();addEventListener('resize',rs);addEventListener('pointermove',e=>{mx=e.clientX*dpr;my=e.clientY*dpr},{passive:true});
  (function f(){requestAnimationFrame(f);if(document.hidden){fc=0;ft=performance.now();return}fc++;const nw=performance.now();if(nw-ft>2000){const fps=fc*1000/(nw-ft);fc=0;ft=nw;if(fps<40&&QL>0){QL--;document.documentElement.dataset.q=['low','mid','high'][QL];P.length=Math.min(P.length,[20,40,80][QL])}}
    const dy=scrollY-last;last=scrollY;x.clearRect(0,0,W,H);
    for(const p of P){p.x+=p.vx;p.y+=p.vy-dy*p.z*dpr*.35;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
      const d=Math.hypot(p.x-mx,p.y-my),g=d<160*dpr?1-d/(160*dpr):0;
      x.fillStyle=`rgba(${g?'110,168,255':'167,139,250'},${.25+p.z*.3+g*.5})`;x.beginPath();x.arc(p.x,p.y,(p.z*1.6+g*2)*dpr,0,6.283);x.fill()}
    if(QL>0)for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dd=Math.hypot(a.x-b.x,a.y-b.y);
      if(dd<110*dpr){x.strokeStyle=`rgba(167,139,250,${.12*(1-dd/(110*dpr))})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  })();
}
function intro(){const e=$('#intro');if(!e)return;const go=()=>{e.classList.add('out');setTimeout(()=>e.remove(),1200)};RM?go():setTimeout(go,1900)}
/* ---------- INIT ---------- */
async function init(){
  ui();hero();stars();intro();
  DATA=window.MARST_DATA||{};
  if(!window.MARST_DATA){const e=$('#err');e.hidden=false;e.textContent='data.js를 불러오지 못했습니다. index.html과 같은 폴더에 있는지 확인하세요.'}
  const safe=f=>{try{f()}catch(e){console.warn('render skipped:',e.message)}};
  safe(()=>stats(DATA.statistics));safe(()=>landscape(DATA.landscape));safe(()=>why(DATA.why));
  safe(()=>projects(DATA.projects));safe(()=>ieum(DATA.ieum,DATA.members,DATA.projects));
  safe(()=>chrono(DATA.chronology));safe(()=>venn(DATA.members));safe(()=>contact(DATA.contact));
  $$('.sec').forEach(s=>{const m=$('.eye',s)?.textContent.match(/\d+/);if(m)s.dataset.n=m[0]});split();observe();const vo=new IntersectionObserver(es=>{es.forEach(e=>{e.target._v=e.isIntersecting});onScroll()},{rootMargin:'60% 0px'});$$('#chart,#plot,#venn,#tl,.mq,[data-px]').forEach(e=>{e._v=true;vo.observe(e)});onScroll();
  if(window.ScrollTrigger)ScrollTrigger.refresh();
}
init();
})();
