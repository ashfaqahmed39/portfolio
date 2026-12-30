// Ashfaq Ahmed portfolio. Loaded at the end of <body>, so every element it uses already exists.

const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;

// Colour: five presets that hold up on dark and light, plus any custom colour. Sets the accent across the whole site.
const PRESETS=[['Sky','#5b9dff'],['Green','#2fbf6b'],['Lime','#cdf24b'],['Coral','#ff7152'],['Violet','#a98bff']];
// Each theme has its own accent: the dark theme is light blue, the light theme is lime. Switching theme switches to that accent; the picker can still change it afterwards.
const THEME_ACCENT={dark:'#5b9dff',light:'#cdf24b'};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const lumOf=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=lumOf(a),y=lumOf(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
let accent=THEME_ACCENT.dark;try{accent=localStorage.getItem('accent2')||accent}catch(e){}
function applyAccent(){const light=root.dataset.look==='light',c=hx(accent),bg=light?[235,231,220]:[19,19,18];
  let t=c,k=0;while(contrast(t,bg)<(light?4.2:4.5)&&k<20){t=mix(c,light?[0,0,0]:[255,255,255],(++k)*.05)}
  const st=root.style;st.setProperty('--lime',accent);st.setProperty('--acc-t',toHex(t));st.setProperty('--on',lumOf(c)>.36?'#131312':'#ffffff');
  st.setProperty('--glow','rgba('+c.join(',')+','+(light?.28:.2)+')');
  $$('#sws button').forEach(b=>b.setAttribute('aria-checked',b.dataset.c===accent));const isCust=!PRESETS.some(p=>p[1]===accent);
  $('.cust').classList.toggle('on',isCust);$('#custIn').value=accent;$('#custHex').textContent=accent.toUpperCase();
  $$('#themeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===(light?'light':'dark')))}
PRESETS.forEach(([n,c])=>{const b=document.createElement('button');b.setAttribute('role','radio');b.setAttribute('aria-label',n);b.title=n;b.dataset.c=c;b.style.setProperty('--c',c);
  b.onclick=()=>setAccent(c);$('#sws').append(b)});
function setAccent(c){accent=c.toLowerCase();try{localStorage.setItem('accent2',accent)}catch(e){}applyAccent()}
$('#custIn').addEventListener('input',e=>setAccent(e.target.value));
const palBtn=$('#palBtn'),pop=$('#palPop');
function popOpen(o){pop.hidden=!o;palBtn.setAttribute('aria-expanded',o)}
palBtn.onclick=e=>{e.stopPropagation();popOpen(pop.hidden)};pop.addEventListener('click',e=>e.stopPropagation());
document.addEventListener('click',()=>popOpen(false));addEventListener('keydown',e=>{if(e.key==='Escape')popOpen(false)});
pop.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
function setLook(l){root.dataset.look=l;$('#look').textContent=l==='light'?'Dark':'Light';try{localStorage.setItem('look',l)}catch(e){}setAccent(THEME_ACCENT[l]||THEME_ACCENT.dark)}
$$('#themeSeg button').forEach(b=>b.onclick=()=>setLook(b.dataset.t));
$('#look').onclick=()=>setLook(root.dataset.look==='light'?'dark':'light');
try{const l=localStorage.getItem('look');if(l==='light'||l==='dark'){root.dataset.look=l;if(!localStorage.getItem('accent2'))accent=THEME_ACCENT[l]}$('#look').textContent=root.dataset.look==='light'?'Dark':'Light'}catch(e){}
applyAccent();

// Views: the page never scrolls. Wheel, keys, swipe, menu and dots all call go().
const stage=$('#stage'),word=$('#word'),views=$$('.view'),menu=$$('#menu button');
const WORDS=['ASHFAQ','PRODUCTS','WORK','CODE','ABOUT',"LET'S TALK"],FULL=[true,false,false,false,false,true];
let v=0,locked=false;
const dots=WORDS.map((w,i)=>{const b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-label',views[i].getAttribute('aria-label'));b.onclick=()=>go(i);const tip=document.createElement('span');tip.textContent=views[i].getAttribute('aria-label');b.append(tip);$('#dots').append(b);return b});
function letters(w){word.innerHTML='';[...w].forEach((ch,i)=>{const s=document.createElement('span');s.style.setProperty('--i',i);s.textContent=ch===' '?'\u00a0':ch;if(i===0||i===w.length-1)s.className='f';word.append(s)});word.setAttribute('aria-label',w)}
function placeGhost(){if(v!==0)return;const g=$('#ghostn'),W=stage.clientWidth,H=stage.clientHeight,r=word.getBoundingClientRect(),sr=stage.getBoundingClientRect();
 const fs=Math.max(40,Math.min(H*.2,W*.2));g.style.fontSize=fs+'px';g.style.top=Math.round(r.bottom-sr.top+fs*.16)+'px'}
function fit(){requestAnimationFrame(placeGhost);const W=word.clientWidth,H=stage.clientHeight,full=FULL[v];word.classList.toggle('head',!full);word.style.fontSize='100px';
  const r=document.createRange();r.selectNodeContents(word);const w100=r.getBoundingClientRect().width;
  const size=Math.min(100*W/w100,full?H*.6:Math.max(56,H*(v===2&&H<900&&W>700?.125:.22)));word.style.fontSize=size+'px';
  stage.style.setProperty('--top',(word.offsetTop+word.offsetHeight+Math.max(10,H*.02))+'px');
  const s=$('#sel').getBoundingClientRect();$('#selTag').textContent=Math.round(s.width)+' × '+Math.round(s.height)}
function go(n){n=Math.max(0,Math.min(WORDS.length-1,n));if(n===v||locked)return;locked=true;const dir=n>v?1:-1;
  views[v].style.setProperty('--dir',-dir);views[n].style.setProperty('--dir',dir);
  views[v].classList.remove('on');word.classList.add('out');v=n;if(n===1)setProd(dir>0?0:1);stage.dataset.v=n;
  menu.forEach((b,i)=>b.classList.toggle('on',i===n));dots.forEach((b,i)=>b.classList.toggle('on',i===n));
  $('#count').textContent=String(n+1).padStart(2,'0');$('#hint').innerHTML=n===WORDS.length-1?'scroll <i>↑</i>':'scroll <i>↓</i>';
  setTimeout(()=>{letters(WORDS[n]);word.classList.remove('out');fit();views[n].classList.add('on');if(n===2)requestAnimationFrame(()=>{sizeDeck();layoutDeck()})},still?0:240);
  setTimeout(()=>locked=false,still?50:850)}
{let n=0;const split=el=>[...el.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';w.style.setProperty('--i',n++);w.textContent=t;f.append(w)});c.replaceWith(f)}else split(c)});
 split($('.about .big'));$$('.facts>div').forEach((d,i)=>d.style.setProperty('--i',i))}
if(fine&&!still)stage.addEventListener('pointermove',e=>{$('#ghostn').style.setProperty('--gx',(e.clientX/innerWidth-.5)*30+'px');const t=$('#talk');t.style.setProperty('--px',(e.clientX/innerWidth-.5)*-22+'px');t.style.setProperty('--py',(e.clientY/innerHeight-.5)*-14+'px')});
{const cts=$$('.ct'),talk=$('#talk');let hi=-1,hold=false;talk.querySelector('.cts').addEventListener('pointerover',e=>{if(e.pointerType==='mouse'){hold=true;cts.forEach(c=>c.classList.remove('hot'))}});talk.querySelector('.cts').addEventListener('pointerleave',()=>hold=false);
 setInterval(()=>{if(v!==5||hold||document.hidden)return;hi=(hi+1)%cts.length;cts.forEach((c,k)=>c.classList.toggle('hot',k===hi))},2000)}
if(!still){const ln=$('#lname'),lg=ln.parentElement,full='ashfaq';let n=full.length,dir=-1;(function tick(){let wait;
 if(dir<0&&n===full.length){dir=0;lg.classList.remove('typing');wait=2600;setTimeout(()=>{dir=-1;n--;step()},wait);return}
 step();function step(){lg.classList.add('typing');ln.textContent=full.slice(0,n);if(dir<0){if(n===0){dir=1;setTimeout(tick,500)}else{n--;setTimeout(step,90)}}else if(dir>0){if(n===full.length){dir=-1;tick()}else{n++;setTimeout(step,150)}}}})()}
function fitSpec(){$$('.spec').forEach(sp=>{const rows=['.b','.g','.h'].map(c=>sp.querySelector('.sr'+c)).filter(Boolean),pp=sp.querySelector('.sr.d p');rows.forEach(r=>r.style.display='');pp.style.webkitLineClamp='';sp.classList.remove('tight');
 if(innerWidth<=900||!sp.clientHeight)return;const over=()=>{let h=0;[...sp.children].forEach(c=>{if(c.offsetHeight)h+=c.offsetHeight});return h>sp.clientHeight+1};
 if(over())sp.classList.add('tight');for(const r of rows){if(!over())break;r.style.display='none'}for(const r of rows){if(r.style.display==='none'){r.style.display='';if(over())r.style.display='none'}}let n=5;while(over()&&n>1){pp.style.webkitLineClamp=n--}
 const hw=sp.querySelector('.sr.h');if(hw)sp.parentElement.classList.toggle('howleft',!!hw.offsetHeight)})}
addEventListener('resize',fitSpec);document.fonts&&document.fonts.ready.then(fitSpec);{const ro=new ResizeObserver(()=>fitSpec());$$('.spec').forEach(e=>ro.observe(e))}
// The stage must never scroll, even if the browser tries to bring a focused control into view
stage.addEventListener('scroll',()=>{if(stage.scrollLeft||stage.scrollTop)stage.scrollTo(0,0)});
// Narrow screens: show as many of the text rows as fit while the demo keeps a usable height
function fitNarrow(){const N=['nb','ng','nd','nm'];$$('.prod').forEach((pr,k)=>{pr.classList.remove(...N);if(innerWidth>900||!pr.clientHeight)return;
 if(innerHeight<=480){for(const c of ['nb','ng']){if(pr.scrollHeight<=pr.clientHeight+1)break;pr.classList.add(c)}return}
 const cm=$('#cmp'),tp=$('#tpanel'),ok=k===0?()=>cm.clientHeight>=Math.min(280,pr.clientWidth*.55):()=>tp.clientHeight>=290;
 for(const c of ['nb','ng','nd']){if(ok())break;pr.classList.add(c)}
 for(const c of ['nd','ng','nb']){if(pr.classList.contains(c)){pr.classList.remove(c);if(!ok())pr.classList.add(c)}}
 if(k===1){const need=['.thead','#tabtxt','#tMore'].reduce((a,q)=>a+tp.querySelector(q).offsetHeight,0)+36+105;if(need>tp.clientHeight)pr.classList.add('nm')}})}
addEventListener('resize',fitNarrow);document.fonts&&document.fonts.ready.then(fitNarrow);new ResizeObserver(fitNarrow).observe($('#prods'));
function placeAbout(){const im=$('.me'),ab=$('.about'),W=stage.clientWidth,H=stage.clientHeight;if(!im.naturalWidth)return;if(W<=760){ab.style.left='';return}
 const right=.21*W+.78*H*im.naturalWidth/im.naturalHeight/2,gap=Math.max(28,Math.min(56,W*.035));ab.style.left=Math.round(Math.max(.44*W,Math.min(right+gap,W-460)))+'px'}
$('.me').addEventListener('load',placeAbout);addEventListener('resize',placeAbout);placeAbout();
letters(WORDS[0]);dots[0].classList.add('on');fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
menu.forEach((b,i)=>b.onclick=()=>go(i));$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
// Products holds two tabs. Scrolling walks through them before leaving the view.
let pi=0;const ptabs=$$('.ptab'),prodEls=$$('.prod'),prodsEl=$('#prods');
function setProd(i){requestAnimationFrame(()=>{fitSpec();fitNarrow()});pi=i;ptabs.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});prodEls.forEach((p,k)=>p.classList.toggle('on',k===i))}
function step(dir){if(v===1&&!locked&&((dir>0&&pi===0)||(dir<0&&pi===1))){setProd(pi+dir);locked=true;setTimeout(()=>locked=false,750);return}go(v+dir)}
ptabs.forEach((b,k)=>b.onclick=()=>setProd(k));
{const st=$('#pstack'),h=o=>prodsEl.classList.toggle('hold',o);st.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')h(true)});st.addEventListener('pointerleave',()=>h(false));
 st.addEventListener('touchstart',()=>h(true),{passive:true});addEventListener('touchend',()=>h(false));st.addEventListener('focusin',()=>h(true));st.addEventListener('focusout',()=>h(false))}
let acc=0,accT=0;addEventListener('wheel',e=>{e.preventDefault();const t=Date.now();if(t-accT>250)acc=0;accT=t;acc+=e.deltaY;if(Math.abs(acc)>40){step(acc>0?1:-1);acc=0}},{passive:false});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(v===2&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){focusWork(wi+(e.key==='ArrowRight'?1:-1));return}
  if(v===3&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){repoGo(ri+(e.key==='ArrowRight'?1:-1));return}
  if(['ArrowDown','PageDown',' '].includes(e.key)&&e.target.tagName!=='BUTTON'||e.key==='ArrowDown'||e.key==='ArrowRight')step(1);else if(['ArrowUp','PageUp','ArrowLeft'].includes(e.key))step(-1)});
let ty=null,tx=0;addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener('touchend',e=>{if(ty===null)return;const d=ty-e.changedTouches[0].clientY,dx=tx-e.changedTouches[0].clientX;ty=null;
  if((v===2||v===3)&&Math.abs(dx)>Math.abs(d)){if(Math.abs(dx)>40)(v===2?focusWork(wi+(dx>0?1:-1)):repoGo(ri+(dx>0?1:-1)));return}if(Math.abs(d)>45)step(d>0?1:-1)});

// Intro text is typed in by a collaborator
const typed=$('#typed'),intro=$('#intro'),full=typed.textContent;
function typeIt(){if(still)return;intro.classList.add('typing');typed.textContent='';let i=0;(function t(){typed.textContent=full.slice(0,++i);if(i<full.length)setTimeout(t,22+Math.random()*40);else setTimeout(()=>intro.classList.remove('typing'),900)})()}
setTimeout(typeIt,1100);intro.onclick=typeIt;

// Parallax between the word and the portrait
if(fine&&!still)stage.addEventListener('pointermove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;
  word.style.setProperty('--px',dx*-24+'px');word.style.setProperty('--py',dy*-10+'px');$('.me').style.setProperty('--mx',dx*16+'px')});

// Work: hover or click a row, the selected card on the right rewrites itself
// Work: a roadmap. Years on a rail, projects on a 3D deck. Arrows, drag, swipe, the rail and side cards all move the focus.
const WORK=[
 {n:'Findit',y:[2023,2024],m:'−60% regression time',role:'Web and mobile automation',sub:'Recommerce marketplace, Indonesia',url:'https://findit.id/',t:['Web automation','Mobile automation','API','Performance','Database','Analytics tracking','CI/CD'],b:['Playwright for web and Appium for Android and iOS.','A CI pipeline that runs both the web and mobile suites.','Load tests with Locust and JMeter, API automation with Postman.','Checked backend data in PostgreSQL.','Verified tracking in Google Analytics, Firebase, Adjust and Metabase.','Release checklists and early QA to cut regression issues.'],tools:'Playwright · Appium · Postman · Locust · JMeter'},
 {n:'PiHR',y:[2023],m:'Android',role:'Mobile automation',sub:'HR and payroll platform, Bangladesh',url:'https://mypihr.com/',t:['Mobile automation','Web automation','Manual','Regression'],b:['Automated Android test cases with Appium.','Turned manual scenarios into automation scripts to widen coverage.','Built a Playwright boilerplate for the web team.','Worked with the QA team to make tests faster and more accurate.'],tools:'Appium · Java · Playwright'},
 {n:'Xsolla',y:[2024],m:'250+ UI issues caught',role:'QA Lead',sub:'Global game commerce and payment platform',url:'https://xsolla.com/',t:['Visual regression','API','Performance','CMS validation','Regression','Test planning'],b:['Led a QA team of 3.','Compared Figma with the live site at four viewports, down to 1–2px.','Built the automation framework around reusable parts and design patterns.','API testing with Postman and REST Assured, load testing with Locust.','Test case design, execution, defect reporting and re-testing.','Validated Strapi CMS modules through the UI and the API.'],tools:'Playwright · Figma API · Postman · REST Assured · Locust'},
 {n:'80lv',y:[2024],m:'−70% regression time',role:'End-to-end automation',sub:'Articles, jobs and recruiting platform, USA',url:'https://80.lv/',t:['Web automation','End-to-end','Regression','CI stability','Manual'],b:['Playwright coverage for the core user journeys.','Wrote detailed test cases and maintained the regression packs.','Steadier CI through retries, better assertions and reporting.','Risk-based priorities and a consistent release sign-off.','Worked in Scrum with developers: planning, grooming, standups and reviews.'],tools:'Playwright · GitHub Actions · Allure'},
 {n:'mRemit',y:[2025],m:'UAT to production',role:'Functional and performance',sub:'mRemit system',url:'',t:['Functional','Integration','Regression','Performance','UAT','Production checks'],b:['Estimated, prioritised and planned the testing.','Requirement and impact analysis with business, tech and delivery teams.','Prepared data for large-volume validation.','Ran functional, integration, regression and performance testing.','Supported UAT sessions, then tested deployed features in production.','Demoed the product to the end client.'],tools:'Postman · JMeter'},
 {n:'A2P',y:[2025],m:'API migration',role:'API automation',sub:'Legacy API migration',url:'',t:['API automation','Migration parity','Status codes','Data integrity','Error handling','Regression'],b:['Helped move legacy APIs to a new API architecture.','Built and maintained an automated suite that validates the migrated services end to end.','Validated responses, status codes, data integrity and error handling against the old behaviour.','Ran regression checks to catch issues the migration introduced.'],tools:'API automation · Postman'},
 {n:'Grain Marketplace',s:'Grain',long:1,y:[2025],m:'MVP released',role:'QA lead, remote',sub:'Grain Marketplace Limited. Buy and sell platform for farmers, buyers and agents, Australia',url:'https://www.grainmarketplace.com.au/',t:['Web','Android','iOS','End-to-end','Functional','Regression','Cross-platform'],b:['Led QA for a grain trading platform on web, Android and iOS, built from scratch.','End-to-end testing of the Farmer, Buyer and Agent workflows.','Reported and tracked defects with the developers and validated fixes across releases.','Functional, regression and cross-platform testing for a stable, market-ready MVP.','Guided and mentored a junior QA.','The MVP was released to production.'],tools:'Manual · Web · Android · iOS'},
 {n:'Kothon',y:[2026],m:'AI voice agents',role:'AI agent testing',sub:'AI voice agents for calls, transcripts and analytics',url:'https://kothon.ai/',t:['AI voice','Inbound calls','Outbound calls','Transcription','Guardrails','Analytics','UAT'],b:['Tested inbound and outbound call flows.','Tested campaign and reminder scheduling.','Checked transcription accuracy and the analytics built on it.','Verified response accuracy, conversation flow and that the agent stays in scope.','Clients: in-house, Kloudip in Sri Lanka, Hishabee in Bangladesh.'],tools:'Manual · API · Call scenarios'},
 {n:'iMoney',y:[2026],m:'3 languages',role:'AI outbound calling',sub:'AI calls driven by CRM data and a knowledge base',url:'',t:['AI voice','Multilingual','Transcription','Knowledge base','CRM data'],b:['Tested conversations in English, Bahasa and Chinese.','Checked transcription accuracy in all three languages.','Verified the agent answers from the knowledge base and CRM data.','Confirmed the agent behaves as intended on outbound calls.'],tools:'Manual · Call scenarios'},
 {n:'Sirius',y:[2026],m:'Cloud PBX',role:'Contact center testing',sub:'Sirius Telefonix, multi-tenant cloud PBX and contact center',url:'',t:['Calling','Queues and IVR','Agent controls','Supervisor tools','SLA metrics','Role access','Admin console'],b:['Tested inbound and outbound calling, queue and IVR routing and agent call controls.','Tested supervisor listen, whisper and barge, the floor wallboard and SLA metrics.','Tested the admin console: users, queues, numbers, call history and reports.','Tested role-based access for Agent, Supervisor, Company Admin and System Admin.','Tested QA scorecards and workforce management.'],tools:'Manual · Functional · Regression'},
 {n:'LMS',y:[2026],m:'New Flutter app released',role:'Mobile app testing',sub:'Last Man Stands app, rebuilt from Swift and Kotlin to Flutter',url:'',t:['Android','iOS','App migration','New features','Pixel-perfect UI','End-to-end'],b:['Tested the rebuild from native Swift and Kotlin apps to one Flutter app.','Tested the new features added in the new app.','Checked the UI against the design on Android and iOS.','End-to-end functional testing across all user flows.','Built automated end-to-end flows with Maestro.'],tools:'Maestro · Flutter · Android · iOS'}];
const YEARS=[2023,2024,2025,2026],deck=$('#deck'),tl=$('#tl'),yflip=$('#yflip');let wi=0,wy=2023;
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const pcs=WORK.map((w,i)=>{const pc=mk('article','pc'),inn=mk('div','in');pc.setAttribute('aria-label',w.n);
  ['a','b','c','d'].forEach(k=>pc.append(mk('i','hd '+k)));
  const top=mk('div','ptop');top.append(mk('span','tag',w.role),mk('span','mono',w.y.join(' to ')));
  const h=mk('h3',w.long?'long':null,w.n);h.append(mk('em',null,w.m));
  const ts=mk('div','tests');w.t.forEach((t,k)=>{const s=mk('span',null,t);s.style.setProperty('--k',k);ts.append(s)});
  const ul=mk('ul');w.b.forEach(b=>ul.append(mk('li',null,b)));
  const ft=mk('div','pfoot');ft.append(mk('span','mono',w.tools));
  if(w.url){const a=mk('a','btn go visit');a.href=w.url;a.target='_blank';a.rel='noopener';a.append(w.url.replace(/https?:\/\/|\/$/g,'')+' ',mk('i',null,'↗'));ft.append(a)}
  inn.append(top,h,mk('p','psub',w.sub),mk('span','mono','What I tested'),ts,ul,ft);pc.append(inn);
  pc.onclick=e=>{if(i!==wi){e.preventDefault();focusWork(i)}};deck.append(pc);return pc});
const fillEl=mk('i','fill');tl.append(fillEl);let fillTo=0;const updFill=()=>{const tail=parseFloat(getComputedStyle(tl).getPropertyValue('--tail'))||64;fillEl.style.width=((tl.clientWidth-tail)/4*fillTo)+'px'};
const yrEls=YEARS.map(y=>{const el=mk('div','yr'),yb=mk('button',null,y),up=mk('div'),dn=mk('div');yb.onclick=()=>focusWork(WORK.findIndex(w=>w.y.includes(y)),y);
  const list=WORK.map((w,i)=>[w,i]).filter(([w])=>w.y.includes(y)),half=Math.ceil(list.length/2);
  list.forEach(([w,i],k)=>{const b=mk('button',null,w.s||w.n);b.dataset.i=i;b.onclick=()=>focusWork(i,y);(k<half?up:dn).append(b)});el.append(up,yb,dn);tl.append(el);return el});
{const nx=mk('div','yr next');nx.append(mk('span',null,'2027'));tl.append(nx)}
const wDots=WORK.map((w,i)=>{const b=mk('button');b.setAttribute('aria-label',w.n);b.title=w.n;b.onclick=()=>focusWork(i);$('#wDots').append(b);return b});
function layoutDeck(){const cw=pcs[0].offsetWidth||520;pcs.forEach((pc,i)=>{const d=i-wi,a=Math.abs(d),s=Math.sign(d);
  const x=a?s*(cw*.6+(a-1)*cw*.3):0;pc.style.transform=`translateX(${x}px) translateZ(${-a*260}px) rotateY(${a?-s*46:0}deg)`;
  pc.style.opacity=a>2?0:[1,.62,.25][a];pc.style.zIndex=20-a;pc.style.pointerEvents=a>2?'none':'auto';pc.style.filter=a?'saturate(.5)':'none';
  pc.classList.toggle('on',!a);pc.setAttribute('aria-hidden',a>2)})}
function focusWork(i,y){i=(i+WORK.length)%WORK.length;const w=WORK[i];wi=i;const ny=y&&w.y.includes(y)?y:(w.y.includes(wy)?wy:w.y[0]);
  if(ny!==wy||!yflip.textContent){wy=ny;const old=yflip.firstElementChild;if(old&&!still){old.className='out';setTimeout(()=>{yflip.innerHTML='';const n=mk('b','in',wy);yflip.append(n)},200)}else{yflip.innerHTML='';yflip.append(mk('b',null,wy))}}
  const yi=YEARS.indexOf(wy),inYear=WORK.filter(x=>x.y.includes(wy)),j=inYear.indexOf(w);
  fillTo=yi+(j+1)/(inYear.length+1);updFill();wDots.forEach((b,k)=>b.classList.toggle('on',k===i));
  yrEls.forEach((el,k)=>{el.classList.toggle('on',k===yi);el.classList.toggle('past',k<yi);el.querySelectorAll('div button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i&&k===yi))});
  $('#wCount').textContent=String(i+1).padStart(2,'0')+' / '+String(WORK.length).padStart(2,'0');pcs.forEach(p=>{p.querySelector('.in').style.setProperty('--tx','0deg');p.querySelector('.in').style.setProperty('--ty','0deg')});layoutDeck()}
$('#wPrev').onclick=()=>focusWork(wi-1);$('#wNext').onclick=()=>focusWork(wi+1);
// the focused card leans toward the pointer
if(fine&&!still)deck.addEventListener('pointermove',e=>{const pc=pcs[wi],r=pc.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right)return;
  const inn=pc.querySelector('.in');inn.style.setProperty('--ty',((e.clientX-r.left)/r.width-.5)*9+'deg');inn.style.setProperty('--tx',(.5-(e.clientY-r.top)/r.height)*7+'deg')});
deck.addEventListener('pointerleave',()=>{const inn=pcs[wi].querySelector('.in');inn.style.setProperty('--tx','0deg');inn.style.setProperty('--ty','0deg')});
deck.addEventListener('animationend',e=>{if(e.animationName==='wauto'&&v===2)focusWork(wi+1)});
const hold=o=>deck.classList.toggle('hold',o);
deck.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hold(true)});deck.addEventListener('pointerleave',()=>hold(false));
deck.addEventListener('touchstart',()=>hold(true),{passive:true});addEventListener('touchend',()=>hold(false));addEventListener('touchcancel',()=>hold(false));
deck.addEventListener('focusin',()=>hold(true));deck.addEventListener('focusout',()=>hold(false));
let dragX=null;deck.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')dragX=e.clientX});
addEventListener('pointerup',e=>{if(dragX===null)return;const d=e.clientX-dragX;dragX=null;if(Math.abs(d)>50)focusWork(wi+(d<0?1:-1))});
function sizeDeck(){const road=deck.parentElement,H=road.clientHeight;if(!H)return;const base=H>640?14:10,kids=[...road.children].filter(e=>e!==deck&&e.offsetHeight);
 const avail=H-kids.reduce((a,e)=>a+e.offsetHeight,0)-base*kids.length;deck.style.height=avail+'px';
 const dh=Math.min(avail,Math.max(...pcs.map(p=>p.offsetHeight))+8);deck.style.height=dh+'px';const extra=avail-dh;
 pcs.forEach(p=>p.style.top=Math.max(0,(dh-8-p.offsetHeight)/2)+'px');road.style.gap=Math.min(46,base+extra/4)+'px';road.style.paddingTop=Math.min(34,extra/5)+'px'}
new ResizeObserver(()=>{sizeDeck();layoutDeck();updFill()}).observe(deck.parentElement);document.fonts&&document.fonts.ready.then(()=>{sizeDeck();layoutDeck()});focusWork(0,2023);



// Products. Pixel Perfect UI: pick what to compare and how to review it. Test360: pick an area and watch its run.
// Demo screen: a made-up travel site, drawn to fit whatever shape the frame has. v = the live build, with its three mismatches.
function scene(W,H,v){
  const T=(x,y,s,w,c,t,a)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a||'start'}">${t}</text>`,
    R=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,P=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const tall=W<=320,wide=!tall&&H<=240,iss=[],X=(x,y,w,h)=>iss.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`);
  const TRIPS=[['#1fa99a','Tea hills','$84'],['#2f7fe0','Blue lagoon','$120'],['#f28c28','Desert camp','$96']];
  const hw=wide?Math.round(W*.56):W,hh=wide?H:tall?Math.round(Math.max(150,H*.46)):Math.round(H*.63),m=tall?16:24;
  const hill=(x,y,w,h,f)=>P(`M${x} ${y+h} L${x+w*.27} ${y+h*.36} L${x+w*.5} ${y+h*.76} L${x+w*.72} ${y+h*.24} L${x+w} ${y+h}Z`,f);
  let o=R(0,0,W,H,0,'#fff7ee')+`<svg x="0" y="0" width="${hw}" height="${hh}">`+R(0,0,hw,hh,0,'url(#sky)')+C(hw*.74,hh*.42,tall?24:wide?26:38,'#ffe9a8')
   +P(`M0 ${hh*.8} L${hw*.15} ${hh*.48} L${hw*.28} ${hh*.74} L${hw*.44} ${hh*.38} L${hw*.6} ${hh*.78} L${hw*.78} ${hh*.52} L${hw} ${hh*.85} V${hh} H0Z`,'#7a3a86')
   +P(`M0 ${hh*.95} L${hw*.2} ${hh*.72} L${hw*.38} ${hh*.92} L${hw*.58} ${hh*.68} L${hw*.8} ${hh*.95} L${hw} ${hh*.76} V${hh} H0Z`,'#46296b')+'</svg>';
  const fs=tall?25:wide?27:36,ty=tall?Math.max(58,hh*.36):wide?88:hh*.42,dy=v?(tall?6:8):0,sh=tall?34:wide?36:44,sy=hh-sh-(tall?14:wide?22:20),sw=Math.min(hw-m*2,tall?999:430),bw=tall?66:78,bx=m+sw-bw-5;
  o+=T(m,tall?26:36,tall?14:17,800,'#fff','Wayfare');
  if(tall)o+=[0,1,2].map(i=>R(W-34,15+i*5,18,2,1,'#fff')).join('');else o+=['Stays','Trips','Guides'].map((t,i)=>T(hw-m-(2-i)*(wide?52:62),36,wide?12:13,600,'#fff',t,'end')).join('');
  o+=T(m,ty+dy,fs,800,'#fff','Find your next')+T(m,ty+fs*1.12+dy,fs,800,'#fff','golden hour');
  o+=R(m,sy,sw,sh,sh/2,'#fff')+T(m+16,sy+sh/2+4.5,tall?11.5:13,600,'#6b5b73',sw>380?'Where to?   Sylhet, 2 guests, 12 to 15 Jan':sw>300?'Where to?   Sylhet, 2 guests':'Where to?   Sylhet')
   +R(bx,sy+5,bw,sh-10,v?5:(sh-10)/2,v?'#e0702a':'#ff3d6e')+T(bx+bw/2,sy+sh/2+4.5,tall?11.5:13,700,'#fff','Search','middle');
  if(v){X(m-6,ty+dy-fs*.92,fs*7.4,fs*2.35);X(bx-6,sy-1,bw+12,sh+2)}
  const price=(x,y,s,i,last,p)=>{if(v&&last)X(x-s*2.5,y-s*1.15,s*2.9,s*1.65);return T(x,y,s,800,v&&last?'#9a9a9a':'#ff3d6e',p,'end')};
  if(tall){const n=Math.max(1,Math.min(3,Math.floor((H-hh-8)/52))),g=8,rh=(H-hh-g*(n+1))/n;
    for(let i=0;i<n;i++){const [c,t,p]=TRIPS[i],y=hh+g+i*(rh+g),iw=Math.min(88,rh*1.4);o+=R(m-6,y,W-m*2+12,rh,10,'#fff')+R(m-6,y,iw,rh,10,c)+hill(m-6,y+rh*.25,iw,rh*.75,'rgba(255,255,255,.45)')+T(m+iw+6,y+rh/2-1,14,700,'#2b1a3d',t)+T(m+iw+6,y+rh/2+14,11,500,'#8a7b94','4.8 rating')+price(W-m-6,y+rh/2+5,15,i,i===n-1,p)}}
  else{const x0=wide?hw+14:m,aw=W-x0-(wide?14:m),n=wide&&aw<250?2:3,g=wide?10:16,cw=(aw-g*(n-1))/n,y=wide?16:hh+14,ch=H-y-(wide?16:14),ih=ch-(wide?62:48);
    for(let i=0;i<n;i++){const [c,t,p]=TRIPS[i],x=x0+i*(cw+g),b=y+ih;o+=R(x,y,cw,ch,12,'#fff')+R(x,y,cw,ih,12,c)+C(x+cw-20,y+20,9,'#fff3b0')+hill(x,y+ih*.3,cw,ih*.7,'rgba(255,255,255,.45)')+T(x+11,b+20,cw<125?12.5:14,700,'#2b1a3d',t)
      +(wide?T(x+11,b+34,11,500,'#8a7b94','4.8 rating')+price(x+cw-11,b+53,15,i,i===n-1,p):T(x+11,b+37,12,500,'#8a7b94','4.8 rating')+price(x+cw-11,b+37,15,i,i===n-1,p))}}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#4b2a8c"/><stop offset=".5" stop-color="#f0597a"/><stop offset="1" stop-color="#ffc46b"/></linearGradient></defs><g class="base">${o}</g><g class="iss">${iss.join('')}</g></svg>`}
const layL=$('#cmp .liv'),layF=$('#cmp .fig');
function drawScene(){const w=layL.clientWidth,h=layL.clientHeight;if(w<20||h<20)return;const a=w/h,H=a<1.15?Math.round(300/a):a>3?240:400,W=a<1.15?300:Math.round(H*a);layL.innerHTML=scene(W,H,true);layF.innerHTML=scene(W,H,false)}
new ResizeObserver(drawScene).observe(layL);
const cmp=$('#cmp'),cmpIn=$('#cmpIn');let refName='Figma',tgtName='Website',mode='split';
const CAPS={split:'Drag the divider to compare the two.',side:'Design and build next to each other.',overlay:'Slide to fade the design over the build.',diff:'Only the pixels that differ light up.'};
function seg(el,items,cb){items.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;if(!i)b.className='on';b.onclick=()=>{[...el.children].forEach(c=>c.classList.toggle('on',c===b));cb(t)};el.append(b)})}
function paint(){$('#tagRef').textContent=refName;$('#tagTgt').textContent=tgtName+' · 3 issues';cmp.classList.toggle('phone',tgtName==='Mobile app');cmp.dataset.mode=mode;$('#cmpCap').textContent=CAPS[mode];
  cmpIn.setAttribute('aria-label',mode==='overlay'?'Design opacity':'Compare design and build')}
seg($('#segRef'),['Figma','Image','Figma upload'],t=>{refName=t;paint()});seg($('#segTgt'),['Website','Mobile app'],t=>{tgtName=t;paint()});
[['split','Split view'],['side','Side by side'],['overlay','Overlay'],['diff','Pixel diff']].forEach(([k,t],i)=>{const b=document.createElement('button');b.textContent=t;if(!i)b.className='on';
  b.onclick=()=>{[...$('#modes').children].forEach(c=>c.classList.toggle('on',c===b));mode=k;paint()};$('#modes').append(b)});
cmpIn.oninput=e=>{cmp.style.setProperty('--pos',e.target.value+'%');cmp.style.setProperty('--op',e.target.value/100)};
const AREAS=[['Security','OWASP ZAP scans plus code and dependency analysis, grouped by OWASP Top 10.',['ZAP scan','Semgrep, Snyk, OSV','Trivy, Gitleaks','OWASP Top 10 report'],['OWASP ZAP','Semgrep','Snyk','OSV','Trivy','Gitleaks'],['Baseline, full and API scans, with form or Google login to the target.','Also scans a remote repository, a ZIP or a folder.']],
 ['Performance','HTTP and HLS load scenarios on Locust, with a live console and distributed runs.',['Preflight check','Locust load','Live console','Artifacts'],['Locust','k3d'],['Structured scenarios with preflight validation and API crawl helpers.','Runtime load schedules, with runs distributed across a k3d cluster.']],
 ['Accessibility','Playwright and axe scans of public or authorised targets.',['Pick WCAG level','axe scan','Page findings','Report'],['Playwright','axe'],['Checks against WCAG A, AA or AAA.','Findings listed page by page, with a report.']],
 ['AI QA','AI-validated test cases run in Playwright, with screenshots and reports.',['Import test cases','AI validates them','Playwright runs','Screenshots and report'],['Playwright','Browserbase'],['Test cases from CSV, XLSX or DOCX, or written in the browser.','Reusable login profiles: fixed password, Google, email OTP and multi-account.']],
 ['Voice AI','Scripted voice scenarios with blind scoring and knowledge-base grounding.',['Scripted scenario','Caller audio','Blind scoring','Evidence report'],['API targets','Browser targets'],['Reusable scenarios with canonical caller audio.','Blind hybrid scoring with evidence and reports.','Kothon is supported over its API, other providers through the browser.']],
 ['Chatbot','Faithfulness, hallucination and correctness scored with NLI or RAGAS.',['Add bot by cURL','Generate test cases','NLI or RAGAS scoring','Report'],['NLI','RAGAS'],['Add a chatbot from a browser cURL or a WebChat widget.','Suites share a knowledge base and bot instructions, with generated or imported cases.']],
 ['Red team','Attacks on chatbots and voice agents, written and judged by local models.',['Pick attacks','promptfoo run','Local model judges','Re-check and report'],['promptfoo'],['Prompt injection, system prompt leaks, personal data, excessive agency and made-up answers.','Runs in English, Bangla and Banglish.']]];
let area=-1,auto=true,runT=[];const stepsEl=$('#steps'),tpanel=$('#tpanel');
const tabBtns=AREAS.map((a,i)=>{const b=document.createElement('button');b.setAttribute('role','tab');b.innerHTML='<i>0'+(i+1)+'</i>';b.append(a[0]);b.onclick=()=>{auto=false;tab(i)};$('#tabs').append(b);return b});
function runSteps(){runT.forEach(clearTimeout);runT=[];const el=[...stepsEl.children];if(still){el.forEach(e=>e.className='done');return}
  el.forEach(e=>e.className='');el.forEach((e,k)=>{runT.push(setTimeout(()=>e.className='run',k*520));runT.push(setTimeout(()=>e.className='done',k*520+460))})}
function fill(el,tag,items){el.innerHTML='';items.forEach(x=>{const n=document.createElement(tag);n.textContent=x;el.append(n)})}
function tab(i){area=i;tabBtns.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});tpanel.classList.add('sw');
  setTimeout(()=>{const A=AREAS[i];$('#tName').textContent=A[0];$('#tabtxt').textContent=A[1];fill($('#tChips'),'span',A[3]);fill($('#tMore'),'li',A[4]);
    stepsEl.innerHTML='';A[2].forEach((x,k)=>{const sp=document.createElement('span'),n=document.createElement('i'),tx=document.createElement('b'),sm=document.createElement('small');n.textContent=k+1;sm.textContent='step '+(k+1);tx.append(sm,x);sp.append(n,tx);stepsEl.append(sp)});tpanel.classList.remove('sw');fitNarrow();{const l=$('#tabs'),b=tabBtns[i];if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-l.offsetLeft-(l.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}runSteps()},still?0:180)}
stepsEl.onclick=()=>{auto=false;runSteps()};
tab(0);if(!still)setInterval(()=>{if(auto&&v===1&&!document.hidden)tab((area+1)%AREAS.length)},4200);

// Code: a stack of editor windows in depth. The front one is readable, the rest wait behind it.
const LANG={JavaScript:'#f1e05a',Java:'#b07219',Python:'#3572A5'},GH='https://github.com/ashfaqahmed39/';
const REPOS=[['visual-regression-testing','JavaScript','Pulls designs from Figma, captures the live UI with Playwright, compares the two and writes an HTML report of the differences.',['Playwright','Figma API','Visual diff'],'GPL-3.0',0],
 ['virtual-device-scrollshot','JavaScript','Captures and stitches full-page screenshots from Android devices and emulators and iOS simulators.',['Appium','UiAutomator2','XCUITest','Sharp'],'MIT',1],
 ['zap-scan-automation','Java','Automates OWASP ZAP security scans behind Selenium browser tests, built with Maven.',['OWASP ZAP','Selenium','Maven'],'',0],
 ['playwright_boilerplate','JavaScript','End-to-end framework with QA and Prod environments, page objects, tag-based runs, Allure reports, GitHub Actions and Docker.',['Playwright','Allure','GitHub Actions','Docker'],'MIT',0],
 ['playwright-continue-with-google','JavaScript','Automates the "Continue with Google" sign-in and keeps the browser session, so later runs skip the login.',['Playwright','Google sign-in','Sessions'],'',0],
 ['80lv-uiTest','JavaScript','Fetches designs from Figma by node ID, captures the live UI from a server, compares them and builds an HTML report.',['Playwright','Figma API','HTML report'],'MIT',1],
 ['visual-regression-testing-boilerplate-customFramework','JavaScript','A starter project for visual regression testing on a custom framework.',['Visual regression','Boilerplate'],'MIT',0],
 ['loadTest-Locust-python','Python','Load simulation and analysis with Locust.',['Locust','Load testing'],'',0],
 ['local-daemon','JavaScript','A local helper that runs on your own machine.',['Node.js'],'',0]];
const ICON={branch:'<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4" cy="3.2" r="1.9"/><circle cx="4" cy="12.8" r="1.9"/><circle cx="12" cy="5.4" r="1.9"/><path d="M4 5.1v5.8M12 7.3c0 2.6-2.6 3-5 3.3-1.6.2-3 .5-3 1.2"/></svg>',
 repo:'<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 13.2V3.4c0-1 .8-1.8 1.8-1.8h7.8v9.8H5c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8h7.8M6.4 4.6h3.6"/></svg>',
 lock:'<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7.2" width="10" height="7" rx="1.6"/><path d="M5.4 7.2V5a2.6 2.6 0 015.2 0v2.2"/></svg>',
 mail:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/></svg>',
 phone:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.4 4-2 1.5a11 11 0 006.1 6.1l1.5-2 4 1.4v3a2 2 0 01-2.2 2A17 17 0 014.5 5.7a2 2 0 012-2.2z"/></svg>',
 user:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.6-4 3.6-6 7.5-6s6.9 2 7.5 6"/></svg>',
 code:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 7l-5 5 5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15"/></svg>',
 star:'<svg class="ic fill" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 4 4.4.6-3.2 3 .8 4.3L8 11.4l-3.9 2.1.8-4.3-3.2-3 4.4-.6z"/></svg>'};
const ico=n=>{const t=document.createElement('template');t.innerHTML=ICON[n];return t.content.firstChild};
$$('[data-ic]').forEach(e=>e.prepend(ico(e.dataset.ic)));
const rtilt=$('#rtilt'),rlist=$('#rlist');let ri=0,rT=0;
const rws=REPOS.map(([n,l,d,tg,lic,st],i)=>{const w=mk('article','rw'),bar=mk('div','rbar'),inn=mk('div','rin');w.style.setProperty('--c',LANG[l]);w.setAttribute('aria-label',n);
  const path=mk('span','mono','ashfaqahmed39 / '+n);path.prepend(ico('repo'));const em=mk('em',null,l);if(st){const sx=mk('span','stars',' '+st);sx.prepend(ico('star'));em.append(sx)}
  bar.append(mk('i'),mk('i'),mk('i'),path,em);
  const tags=mk('div','rtags');tg.forEach(t=>tags.append(mk('span',null,t)));
  const term=mk('div','rterm');term.append(mk('b',null,'$ '),mk('span'),mk('u'));
  const ft=mk('div','rfoot'),a=mk('a','btn go visit');a.href=GH+n;a.target='_blank';a.rel='noopener';a.append(ico('branch'),'Open on GitHub ',mk('i',null,'↗'));ft.append(mk('span','mono',lic?lic+' licence':'public repository'),a);
  inn.append(mk('h3',null,n),mk('p',null,d),tags,term,ft);w.append(bar,inn);w.onclick=e=>{if(i!==ri){e.preventDefault();repoGo(i)}};rtilt.append(w);
  const b=mk('button');b.style.setProperty('--c',LANG[l]);b.append(mk('i'),mk('span',null,n));b.onclick=()=>repoGo(i);rlist.append(b);return w});
function pose(w,d,n){const vis=d<4;w.style.transform=`translateY(${-d*32}px) translateZ(${-d*120}px)`;w.style.opacity=vis?[1,.72,.46,.24][d]:0;w.style.zIndex=50-d;w.style.pointerEvents=vis?'auto':'none';w.classList.toggle('on',d===0);w.setAttribute('aria-hidden',!vis)}
function typeClone(i){clearTimeout(rT);const sp=rws[i].querySelector('.rterm span'),txt='git clone '+GH+REPOS[i][0]+'.git';if(still){sp.textContent=txt;return}sp.textContent='';let k=0;(function t(){sp.textContent=txt.slice(0,k+=2);if(k<txt.length)rT=setTimeout(t,18)})()}
function repoGo(i){const n=REPOS.length,prev=ri;i=(i+n)%n;if(i===prev&&rws[i].classList.contains('on'))return;ri=i;if(typeof rdots!=='undefined')rdots.forEach((d,k)=>d.classList.toggle('on',k===i));
  rws.forEach((w,k)=>{const d=(k-i+n)%n;if(k===prev&&d===n-1&&!still){w.style.transform='translateY(70px) translateZ(240px) rotateX(-8deg)';w.style.opacity=0;w.style.zIndex=60;w.classList.remove('on');
      setTimeout(()=>{if(ri!==i)return;w.classList.add('nt');pose(w,d,n);w.offsetWidth;w.classList.remove('nt')},520)}else pose(w,d,n)});
  [...rlist.children].forEach((b,k)=>b.classList.toggle('on',k===i));$('#rCount').textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');typeClone(i)}
rtilt.addEventListener('animationend',e=>{if(e.animationName==='wauto'&&v===3)repoGo(ri+1)});
{const ide=$('.ide'),h=o=>ide.classList.toggle('hold',o);ide.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')h(true)});ide.addEventListener('pointerleave',()=>h(false));
 ide.addEventListener('touchstart',()=>h(true),{passive:true});addEventListener('touchend',()=>h(false));ide.addEventListener('focusin',()=>h(true));ide.addEventListener('focusout',()=>h(false))}
const rdots=REPOS.map((r,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Show '+r[0]);b.onclick=()=>repoGo(i);$('#rDots').append(b);return b});
$('#rPrev').onclick=()=>repoGo(ri-1);$('#rNext').onclick=()=>repoGo(ri+1);repoGo(0);
if(fine&&!still){const st=$('#rstage');st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();rtilt.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg');rtilt.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*7+'deg')});
  st.addEventListener('pointerleave',()=>{rtilt.style.setProperty('--rx','0deg');rtilt.style.setProperty('--ry','0deg')})}

// Bug hunt. Bugs crawl in short runs with pauses and turns. Every 4 seconds the magnifier finds one, marks it and it is smashed; a visitor can also tap one, which reports an issue the same way.
// It runs on the pages with open space (Index, About, Contact) and steps aside on the pages with demos to click.
{const layer=$('#curs'),ON=new Set([0,4,5]),rnd=(a,b)=>a+Math.random()*(b-a),mk=(t,c)=>{const e=document.createElement(t);e.className=c;return e},at=(e,x,y,extra='')=>e.style.transform=`translate(${x}px,${y}px) ${extra}`;
 const SPLAT='<g class="sp" fill="#9aa33a"><path d="M12 6c5-2 10 2 9 8 4 4 1 11-4 11-2 5-9 5-11 0-5-1-7-7-3-11C1 9 6 4 12 6z" opacity=".55"/><circle cx="1.5" cy="6" r="1.1"/><circle cx="22.5" cy="27" r="1.3"/><circle cx="3" cy="29" r=".9"/><circle cx="21.5" cy="4" r=".8"/></g>';
 const legs=c=>`<g fill="none" stroke="${c}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><g class="la"><path d="M8.4 11.5L4.8 9.2 2.6 10.4M16 16.5l3.8.6 1.6 2.2M8.2 21.5L5 24.2 4.6 27"/></g><g class="lb"><path d="M15.6 11.5l3.6-2.3 2.2 1.2M8 16.500l-3.8.6-1.6 2.2M15.8 21.5l3.2 2.7.4 2.8"/></g></g>`.replace('16.500','16.5');
 const feel=c=>`<g class="an" fill="none" stroke="${c}" stroke-width=".9" stroke-linecap="round"><path d="M10.8 5.5Q8.5 2.5 6.2 1.4M13.2 5.5Q15.5 2.5 17.800 1.4"/></g>`.replace('17.800','17.8');
 const beetle=(c1,c2,c3)=>`<svg viewBox="0 0 24 32" aria-hidden="true">${SPLAT}${feel(c2)}${legs(c2)}<g class="bd"><ellipse cx="12" cy="6.8" rx="2.9" ry="2.5" fill="${c2}"/><ellipse cx="12" cy="11" rx="4.3" ry="2.9" fill="${c2}"/><path d="M12 12.4c4.4 0 6.2 3.6 6.2 7.8 0 4.6-2.8 8-6.2 8s-6.2-3.4-6.2-8c0-4.200 1.8-7.8 6.2-7.8z" fill="${c1}"/><path d="M12 12.6V28" stroke="${c2}" stroke-width=".7"/><path d="M8.3 15.5c-1.2 1.8-1.4 4.8-.6 7.2" fill="none" stroke="${c3}" stroke-width="1.1" stroke-linecap="round" opacity=".75"/><circle cx="10.7" cy="5.9" r=".55" fill="${c3}" opacity=".8"/><circle cx="13.3" cy="5.9" r=".55" fill="${c3}" opacity=".8"/></g></svg>`.replace('4.200','4.2');
 const ladyOf=red=>`<svg viewBox="0 0 24 32" aria-hidden="true">${SPLAT}${feel('#3a3632')}${legs('#3a3632')}<g class="bd"><ellipse cx="12" cy="7.2" rx="3.1" ry="2.5" fill="#1b1917"/><path d="M6.8 12.6c.6-2.6 2.700-4 5.2-4s4.600 1.400 5.2 4z" fill="#1b1917"/><circle cx="9.3" cy="10.600" r="1" fill="#f1ede4"/><circle cx="14.7" cy="10.600" r="1" fill="#f1ede4"/><ellipse cx="12" cy="19.800" rx="7.300" ry="8.200" fill="${red}"/><path d="M12 11.800V28" stroke="#1b1917" stroke-width=".8"/><g fill="#1b1917"><circle cx="8.300" cy="16" r="1.500"/><circle cx="15.700" cy="16" r="1.500"/><circle cx="7.200" cy="21" r="1.300"/><circle cx="16.800" cy="21" r="1.300"/><circle cx="9.500" cy="25.200" r="1.100"/><circle cx="14.500" cy="25.200" r="1.100"/><ellipse cx="12" cy="13.200" rx="1.400" ry="1"/></g><path d="M7 15.500c-1 2-1.200 4.500-.5 6.500" fill="none" stroke="#ff8a7a" stroke-width="1" stroke-linecap="round" opacity=".7"/></g></svg>`.replace(/(\.\d*?[1-9])0+\b/g,'$1').replace(/(\.\d)00\b/g,'$1');
 const KIND=[ladyOf('#d8291f'),ladyOf('#e5531b'),beetle('#6a3b17','#553116','#c98d4e'),ladyOf('#d8291f'),ladyOf('#c4201c'),beetle('#4f6426','#3d4f1d','#a9c45c')];
 const ISSUES=['2 px off','typo','missing alt text','focus ring missing','text clips at 360 px','wrong hover colour','slow response','label not read aloud'];
 let W=innerWidth,H=innerHeight,n=0;addEventListener('resize',()=>{W=innerWidth;H=innerHeight});
 const lens=mk('div','lens');layer.append(lens);at(lens,W*.86,H*.3);
 const bugs=[],count=W<700?3:6;
 const spawn=b=>{let k=0;do{const s=Math.random()*4|0;b.x=s===1?W+10:s===3?-10:rnd(0,W);b.y=s===0?-10:s===2?H+10:rnd(0,H)}while(onPhoto(Math.min(W,Math.max(0,b.x)),Math.min(H,Math.max(0,b.y)),30)&&++k<30);b.stuck=0;b.a=Math.atan2(H/2-b.y+rnd(-H/4,H/4),W/2-b.x+rnd(-W/4,W/4));b.pause=0;b.alive=true;b.el.className='bug mv'};
 const draw=b=>at(b.el,b.x,b.y,`rotate(${b.a*180/Math.PI+90}deg)`);
 function tag(x,y,text){const t=mk('div','btag');t.textContent=text;layer.append(t);let tx=x+22,ty=y-12;if(tx+t.offsetWidth>W-10)tx=x-22-t.offsetWidth;at(t,Math.max(8,tx),Math.max(8,Math.min(ty,H-60)));setTimeout(()=>t.remove(),2600)}
 function smash(b,byHand){if(!b.alive)return;b.alive=false;b.el.className='bug sq';const h=mk('div','bhit');h.style.setProperty('--at',`translate(${b.x}px,${b.y}px)`);layer.append(h);setTimeout(()=>h.remove(),450);
  n++;tag(b.x,b.y,'issue found: '+ISSUES[(n-1)%ISSUES.length]);$('#bugn').textContent=n+(n===1?' bug caught':' bugs caught');
  setTimeout(()=>b.el.classList.add('gone'),2000);setTimeout(()=>{spawn(b);draw(b)},2550)}
 // Bugs never walk on the photo. The cut-out's own shape is read once into a small grid, so they can still use the empty space around the figure.
 const meImg=$('.me'),ph={ok:false,r:null,w:0,h:0,a:null};
 const readPhoto=()=>{try{const w=80,h=Math.round(80*meImg.naturalHeight/meImg.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(meImg,0,0,w,h);const d=g.getImageData(0,0,w,h).data;ph.a=new Uint8Array(w*h);for(let i=0;i<w*h;i++)ph.a[i]=d[i*4+3];ph.w=w;ph.h=h}catch(_){ph.a=null}};
 if(meImg.complete&&meImg.naturalWidth)readPhoto();else meImg.addEventListener('load',readPhoto);
 const seePhoto=()=>{const r=meImg.getBoundingClientRect(),cs=getComputedStyle(meImg);ph.ok=r.width>4&&cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>.15;ph.r=r};setInterval(seePhoto,250);seePhoto();
 const onPhoto1=(x,y)=>{if(!ph.ok)return false;const r=ph.r,u=(x-r.left)/r.width,t=(y-r.top)/r.height;if(u<0||u>=1||t<0||t>=1)return false;if(!ph.a)return true;return ph.a[(t*ph.h|0)*ph.w+(u*ph.w|0)]>24};
 const onPhoto=(x,y,m=16)=>onPhoto1(x,y)||onPhoto1(x-m,y)||onPhoto1(x+m,y)||onPhoto1(x,y-m)||onPhoto1(x,y+m)||onPhoto1(x-m*.7,y-m*.7)||onPhoto1(x+m*.7,y-m*.7)||onPhoto1(x-m*.7,y+m*.7)||onPhoto1(x+m*.7,y+m*.7);
 const freeSpot=(x0,x1,y0,y1)=>{let x,y,k=0;do{x=rnd(x0,x1)*W;y=rnd(y0,y1)*H}while(onPhoto(x,y,26)&&++k<40);return[x,y]};
 for(let i=0;i<count;i++){const b={el:mk('button','bug')};b.el.innerHTML=KIND[i%KIND.length];b.el.setAttribute('aria-label','Smash the bug');b.el.tabIndex=-1;layer.append(b.el);spawn(b);if(still||i<3){[b.x,b.y]=freeSpot(.06,.94,.18,.84)}b.el.onclick=e=>{e.stopPropagation();smash(b,true)};draw(b);bugs.push(b)}
 const wait=ms=>new Promise(r=>setTimeout(r,ms));let last=performance.now();
 (function tick(t){const dt=Math.min(.05,(t-last)/1000),act=ON.has(v)&&pop.hidden;last=t;layer.classList.toggle('off',!act);if(ph.ok)ph.r=meImg.getBoundingClientRect();if(act){const q=lens.getBoundingClientRect();lens.style.opacity=onPhoto(q.left+q.width/2,q.top+q.height/2,q.width*.6)?0:1}
  if(act&&!still&&!document.hidden){const sp=Math.max(34,W/1100*56);for(const b of bugs){if(!b.alive){if(!b.el.classList.contains('gone')&&onPhoto(b.x,b.y,6))b.el.classList.add('gone','now');continue}if(b.pause>0){b.pause-=dt;if(b.pause<=0)b.el.classList.add('mv');continue}
    b.a+=rnd(-1,1)*4.2*dt;const m=Math.min(W,H)*.06,out=b.x<m||b.x>W-m||b.y<m||b.y>H-m;if(out){let d=Math.atan2(H/2-b.y,W/2-b.x)-b.a;d=Math.atan2(Math.sin(d),Math.cos(d));b.a+=d*3*dt}
    const inside=onPhoto(b.x,b.y,6);
    if(inside){b.alive=false;b.el.classList.add('gone','now');setTimeout(()=>{b.el.classList.remove('now');spawn(b);draw(b)},900);continue}
    else{const nx=b.x+Math.cos(b.a)*sp*dt,ny=b.y+Math.sin(b.a)*sp*dt,ahead=onPhoto(b.x+Math.cos(b.a)*22,b.y+Math.sin(b.a)*22);
     if(ahead||onPhoto(nx,ny)){const cx=ph.r.left+ph.r.width/2;b.a+=(b.x<cx?-1:1)*(Math.sin(b.a)>0?1:-1)*-5.5*dt+rnd(-.5,.5)*dt;if(!onPhoto(nx,ny)&&!ahead){b.x=nx;b.y=ny}if((b.stuck+=dt)>2.5){b.a+=Math.PI;b.stuck=0}}
     else{b.x=nx;b.y=ny;b.stuck=Math.max(0,b.stuck-dt);if(!out&&Math.random()<.5*dt){b.pause=rnd(.35,1.1);b.el.classList.remove('mv');b.a+=rnd(-.9,.9)}}}
    draw(b)}}
  requestAnimationFrame(tick)})(last);
 if(!still)setInterval(async()=>{if(!ON.has(v)||!pop.hidden||document.hidden)return;const live=bugs.filter(b=>b.alive&&!onPhoto(b.x,b.y,10)&&b.x>W*.05&&b.x<W*.95&&b.y>H*.1&&b.y<H*.9);if(!live.length)return;const b=live[Math.random()*live.length|0];b.pause=5;b.el.classList.remove('mv');
   at(lens,b.x,b.y);await wait(780);if(!b.alive)return;const m=mk('div','bmm');layer.append(m);at(m,b.x,b.y);setTimeout(()=>m.remove(),2100);await wait(420);smash(b);setTimeout(()=>at(lens,...freeSpot(.15,.85,.2,.75)),700)},4000)}
