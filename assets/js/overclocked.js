
"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const store={get(k,d){try{const v=localStorage.getItem('tw96.'+k);return v===null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('tw96.'+k,JSON.stringify(v))}catch{}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const phone=()=>matchMedia('(max-width:700px)').matches;
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');

/* pixel icons, 16x16, drawn from character maps */
const PAL={k:'#111',w:'#fff',g:'#c3c7cb',d:'#808489',b:'#1d4fb8',c:'#6fd0e8',y:'#f5cf3d',r:'#d1352b',n:'#1f8a4c',l:'#46e06a',o:'#e8842c',t:'#2b7a78'};
function pix(rows){let r='';rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(PAL[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`}));return `<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}
const I={
safe:pix(['.....krrrrk.....','....krrrrrrk....','...krrrrrrrrk...','..krrkkrrkkrrk..','..krrkrrrrrrrk..','..krrkrrrrrrrk..','...krrkkkkrrk...','....krrrrrrk....','.....krrrrk.....','......krrk......','.....krrrrrk.....','....krr...rrk....','...krr.....rrk...','..kkk.......kkk..','................','................']),
search:pix(['................','....kkkkkk......','...kwwwwwwk.....','..kwwbbbbwwk....','..kwbbwwbbwk....','..kwbwwwwbwk....','..kwbwwwwbwk....','..kwbbwwbbwk....','..kwwbbbbwkk....','...kwwwwwwkkk...','....kkkkkk.kbk..','............kbk.','.............kk.','................','................','................']),
rail:pix(['................','..kkkkkkkkkk....','..krrrrrrrrk....','..krrrrrrrrk....','..kkkkkkkkkk....','..kwwwwwwwwk....','..kwwbwwbwwk....','..kkkkkkkkkk....','...k..kk..k.....','..kk..kk..kk....','..kk..kk..kk....','..kkkkkkkkkk....','..k..k..k..k....','..k..k..k..k....','..kkkk..kkkk....','................']),
over:pix(['................','.kkkkkkkkkkkk...','.kwwwwwwwwwwk...','.kwbbbbbwwwwk...','.kwwwwwwwwwwk...','.kwddddddddwk...','.kwwwwwwwwwwk...','.kwddddddwwwk...','.kwwwwwwwwwwk...','.kwddddddkkkkk..','.kwwwwwwkyyyyyk.','.kwwwwwwkykkyyk.','.kwwwwwwkyyyyyk.','.kkkkkkkkkkkkkk.','................','................']),
chart:pix(['................','.k..............','.k..........rr..','.k..........rr..','.k......yy..rr..','.k......yy..rr..','.k..bb..yy..rr..','.k..bb..yy..rr..','.k..bb..yy..rr..','.k..bb..yy..rr..','.k..bb..yy..rr..','.kkkkkkkkkkkkkk.','................','................','................','................']),
orders:pix(['................','.....kkkkkk.....','...kkyyyyyykk...','.kkyyyyyyyyyykk.','.kookkyyyykkook.','.koooookkooooook','.koooooookoooook','.koooooookoooook','.koooooookoooook','.kkooooookooookk','...kkooookookk..','.....kkookkk....','.......kkk......','................','................','................']),
tasks:pix(['................','..kkkkkkkkkkk...','..kwwwwwwwwwk...','..kwnwwddddwk...','..knwnwwwwwwk...','..kwnwwddddwk...','..kwwwwwwwwwk...','..kwnwwddddwk...','..knwnwwwwwwk...','..kwnwwddddwk...','..kwwwwwwwwwk...','..kwddwddddwk...','..kwwwwwwwwwk...','..kkkkkkkkkkk...','................','................']),
note:pix(['................','...d.d.d.d.d....','..kkkkkkkkkkk...','..kccccccccck...','..kwwwwwwwwwk...','..kwbbbbbbwwk...','..kwwwwwwwwwk...','..kwbbbbbwwwk...','..kwwwwwwwwwk...','..kwbbbbbbbwk...','..kwwwwwwwwwk...','..kwbbbbwwwwk...','..kwwwwwwwwwk...','..kkkkkkkkkkk...','................','................']),
mon:pix(['................','.kkkkkkkkkkkkkk.','.kggggggggggggk.','.kgkkkkkkkkkkgk.','.kgkkkkkkklkkgk.','.kgkkklkklklkgk.','.kgkklklklkklgk.','.kglkkkklkkkkgk.','.kgkkkkkkkkkkgk.','.kggggggggggggk.','.kkkkkkkkkkkkkk.','......kggk......','...kkkkkkkkkk...','...kggggggggk...','...kkkkkkkkkk...','................']),
cal:pix(['................','...k.......k....','.kkkkkkkkkkkkk..','.krrrrrrrrrrrk..','.krrrrrrrrrrrk..','.kwwwwwwwwwwwk..','.kwdwdwdwdwdwk..','.kwwwwwwwwwwwk..','.kwdwdwrrwdwdk..','.kwwwwwrrwwwwk..','.kwdwdwdwdwdwk..','.kwwwwwwwwwwwk..','.kkkkkkkkkkkkk..','................','................','................']),
disp:pix(['................','.kkkkkkkkkkkkkk.','.kggggggggggggk.','.kgccccccccccgk.','.kgccccccyyccgk.','.kgcccccccccccgk','.kgccnccccccccgk','.kgcnnnccnccccgk','.kgnnnnnnnnnngk.','.kggggggggggggk.','.kkkkkkkkkkkkkk.','......kggk......','....kkkkkkkk....','................','................','................']),
logo:pix(['................','................','......cc........','....cc..cc......','...c......c.....','yyyyyyyyyyyyyyy.','................','..bbb....bbb....','.b...bb.b...bb..','b......b......b.','................','..ttt....ttt....','.t...tt.t...tt..','t......t......t.','................','................']),
off:pix(['................','......kk........','......kk........','...rr.kk.rr.....','..rr..kk..rr....','.rr...kk...rr...','.rr...kk...rr...','.rr........rr...','.rr........rr...','..rr......rr....','...rrr..rrr.....','.....rrrr.......','................','................','................','................']),
spk:pix(['................','........k.......','.......kk.......','......kgk..k....','..kkkkggk...k...','..kgggggk.k..k..','..kgggggk..k.k..','..kgggggk.k..k..','..kkkkggk...k...','......kgk..k....','.......kk.......','........k.......','................','................','................','................']),
mute:pix(['................','........k.......','.......kk.......','......kgk.......','..kkkkggk.......','..kgggggk.r...r.','..kgggggk..r.r..','..kgggggk...r...','..kkkkggk..r.r..','......kgk.r...r.','.......kk.......','........k.......','................','................','................','................'])};

/* sound: off until the viewer turns it on */
let sound=false,ac;
function beep(f=440,d=.06,delay=0){if(!sound)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.04,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}}

/* sample data: deterministic */
let seed=96;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const DAYS=Array.from({length:180},(_,i)=>{const date=new Date(2026,11,22-(179-i));const wk=[0,6].includes(date.getDay())?1.25:1;const orders=Math.round((22+i*.09+rnd()*14)*wk);return{date,orders,rev:orders*(1150+rnd()*420),vis:Math.round(orders*(24+rnd()*12))}});
const NAMES=['Asha Rao','Vikram Shah','Meera Iyer','Kabir Sen','Nina Thomas','Rohan Das','Farah Ali','Dev Menon','Isha Kapoor','Arjun Nair'],ITEMS=['Cassette deck','Desk lamp','Film camera','Mech keyboard','Tote bag','Wall clock','Ceramic mug','Vinyl sleeve'],STAT=['Paid','Packed','Shipped','Delivered','Refunded'];
const ORDERS=Array.from({length:48},(_,i)=>({id:4096-i,who:NAMES[rnd()*NAMES.length|0],item:ITEMS[rnd()*ITEMS.length|0],amt:Math.round(2+rnd()*60)*100-1,st:i<5?'Paid':STAT[rnd()*STAT.length|0],day:DAYS[179-(i/6|0)].date}));
const dm=d=>d.toLocaleDateString('en-GB',{day:'2-digit',month:'short'});
let range=store.get('range',30);if(![7,30,90].includes(range))range=30;
const listeners=[];const setRange=n=>{range=n;store.set('range',n);listeners.forEach(f=>f())};

/* window manager */
const desk=$('#desk'),wins={};let z=10,order=[];

/* Apply the desktop wallpaper immediately at startup.
   Previously this only happened when Display Settings was opened. */
(()=>{
 const savedWallpaper=store.get('customWallpaper',null);
 const defaultWallpaper="url('WhatsApp%20Image%202026-12-23%20at%2010.34.03.jpeg?v=wallpaper-20261223b')";
 desk.style.setProperty('background-image',savedWallpaper||defaultWallpaper,'important');
 desk.style.setProperty('background-position','center','important');
 desk.style.setProperty('background-size','cover','important');
 desk.style.setProperty('background-repeat','no-repeat','important');
})();
function toFront(id){const w=wins[id];if(!w)return;w.el.hidden=false;w.min=false;w.el.style.zIndex=++z;order=order.filter(x=>x!==id).concat(id);paint();w.onshow?.()}
function topWin(){return [...order].reverse().find(i=>wins[i]&&!wins[i].min)}
function paint(){const top=topWin();for(const[id,w]of Object.entries(wins))w.el.classList.toggle('on',id===top);
$('#tasks').replaceChildren(...Object.entries(wins).map(([id,w])=>{const b=el(`<button title="${w.title}" aria-label="${w.title}">${I[w.icon]}<span>${w.title}</span></button>`);if(id===top)b.classList.add('down');b.onclick=()=>{beep(520);id===topWin()?minimize(id):toFront(id)};return b}))}
function minimize(id){wins[id].min=true;wins[id].el.hidden=true;paint()}
function close(id){const w=wins[id];w.onclose?.();w.el.remove();delete wins[id];order=order.filter(x=>x!==id);beep(300);paint()}
function toggleMax(id){const w=wins[id],s=w.el.style;if(w.prev){Object.assign(s,w.prev);w.prev=null}else{w.prev={left:s.left,top:s.top,width:s.width,height:s.height};Object.assign(s,{left:'0px',top:'0px',width:'100%',height:'100%'})}
const b=$('.max',w.el);b.textContent=w.prev?'❐':'□';b.setAttribute('aria-label',w.prev?'Restore':'Maximize')}
function drag(handle,start,move){handle.addEventListener('pointerdown',e=>{if(e.target.closest('button')||phone()||e.button)return;const s=start();if(!s)return;handle.setPointerCapture(e.pointerId);const x=e.clientX,y=e.clientY;const m=ev=>move(s,ev.clientX-x,ev.clientY-y);const up=()=>{handle.removeEventListener('pointermove',m);handle.removeEventListener('pointerup',up);handle.removeEventListener('pointercancel',up)};handle.addEventListener('pointermove',m);handle.addEventListener('pointerup',up);handle.addEventListener('pointercancel',up)})}
function open(id){if(wins[id]){toFront(id);return}const a=APPS[id];beep(660);
const e=el(`<section class="win" role="dialog" aria-label="${a.title}"><div class="bar">${I[a.icon]}<b>${a.title}</b><button class="min" aria-label="Minimize">_</button><button class="max" aria-label="Maximize">□</button><button class="x" aria-label="Close">✕</button></div>${a.menu?'<div class="menu"></div>':''}<div class="body"></div><div class="status"><span></span><span></span></div><div class="grip"></div></section>`);
const W=desk.clientWidth,H=desk.clientHeight,[x,y,w,h]=a.pos;const width=Math.min(w,W),height=Math.min(h,H);
Object.assign(e.style,{left:Math.max(0,Math.min(x,W-width))+'px',top:Math.max(0,Math.min(y,H-height))+'px',width:width+'px',height:height+'px'});
desk.append(e);const win=wins[id]={el:e,title:a.title,icon:a.icon};
e.addEventListener('pointerdown',()=>{if(topWin()!==id)toFront(id)},true);
$('.min',e).onclick=()=>minimize(id);$('.max',e).onclick=()=>toggleMax(id);$('.x',e).onclick=()=>close(id);
const bar=$('.bar',e);bar.ondblclick=ev=>{if(!ev.target.closest('button')&&!phone())toggleMax(id)};
drag(bar,()=>win.prev?null:{l:e.offsetLeft,t:e.offsetTop},(s,dx,dy)=>{e.style.left=Math.max(60-e.offsetWidth,Math.min(s.l+dx,desk.clientWidth-60))+'px';e.style.top=Math.max(0,Math.min(s.t+dy,desk.clientHeight-28))+'px'});
drag($('.grip',e),()=>win.prev?null:{w:e.offsetWidth,h:e.offsetHeight},(s,dx,dy)=>{e.style.width=Math.max(230,s.w+dx)+'px';e.style.height=Math.max(120,s.h+dy)+'px'});
const status=(l,r='')=>{const s=$$('.status span',e);s[0].textContent=l;s[1].textContent=r;s[1].hidden=!r};
a.build($('.body',e),status,win);
if(a.menu){const m=$('.menu',e);for(const[name,items]of Object.entries(a.menu(win,id))){const b=el(`<button><u>${name[0]}</u>${name.slice(1)}</button>`);b.onclick=ev=>{ev.stopPropagation();const r=b.getBoundingClientRect();popup(items,r.left,r.bottom,b)};m.append(b)}}
toFront(id)}

/* popup menus */
let pop,popBtn;
function closePop(){pop?.remove();pop=null;popBtn?.classList.remove('open','down');popBtn=null;$('#startbtn').setAttribute('aria-expanded','false')}
function popup(items,x,y,btn){const same=btn&&btn===popBtn;closePop();if(same)return;pop=el('<div class="pop" role="menu"></div>');
for(const it of items){if(!it){pop.append(el('<hr>'));continue}const b=el(`<button role="menuitem">${it[0]}</button>`);if(it[1])b.onclick=()=>{closePop();beep(520);it[1]()};else b.disabled=true;pop.append(b)}
document.body.append(pop);pop.style.left=Math.max(2,Math.min(x,innerWidth-pop.offsetWidth-2))+'px';pop.style.top=Math.max(2,Math.min(y,innerHeight-pop.offsetHeight-2))+'px';popBtn=btn;btn?.classList.add('open');$('button:not(:disabled)',pop)?.focus({preventScroll:true})}
addEventListener('pointerdown',e=>{if(pop&&!pop.contains(e.target)&&e.target!==popBtn&&!popBtn?.contains(e.target))closePop()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(pop){const b=popBtn;closePop();b?.focus()}else if(topWin()&&!/INPUT|TEXTAREA/.test(e.target.tagName))close(topWin())}
if(pop&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const bs=$$('button:not(:disabled)',pop);const i=bs.indexOf(document.activeElement);bs[(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length].focus()}});

function about(){open('about')}
const fileMenu=id=>[['Close',()=>close(id)]];
const helpMenu=[['About Tidewater 96',about]];

/* apps */
const APPS={
google:{title:'Google Search',icon:'search',pos:[130,45,740,530],menu:(w,id)=>({File:fileMenu(id),Help:helpMenu}),
build(b,status,w){
 b.style.padding='0';b.style.overflow='auto';
 b.innerHTML='<div style="padding:16px;background:#fff;min-height:100%;font:14px Arial,sans-serif;color:#202124"><h2 style="margin:0 0 8px;color:#1a73e8">Google Search</h2><form id="gc-query" style="display:flex;gap:8px;flex-wrap:wrap"><input name="q" aria-label="Search Google" placeholder="Search the web…" required style="flex:1;min-width:120px;padding:10px;border:1px solid #aaa;border-radius:18px"><button>Search</button></form><p id="gc-status" role="status">Loading Google Search…</p><div id="gc-results"></div><div id="gc-browser" hidden><div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><button id="gc-back">Back to results</button><span id="gc-address" style="overflow-wrap:anywhere"></span></div><p>Some websites do not allow embedded viewing.</p><iframe id="gc-page" title="Website preview" sandbox="allow-scripts allow-forms" style="width:100%;height:420px;border:1px solid #aaa"></iframe></div></div>';
 const q=s=>b.querySelector(s),notice=q('#gc-status'),results=q('#gc-results'),browser=q('#gc-browser'),frame=q('#gc-page');let pending='',engine=null;
 function showResults(){frame.removeAttribute('src');frame.hidden=true;const panel=q('#gc-github');if(panel)panel.hidden=true;browser.hidden=true;results.hidden=false;notice.textContent=''}
 async function preview(raw){let u;try{u=new URL(raw);if(!['https:','http:'].includes(u.protocol))return}catch{return}results.hidden=true;browser.hidden=false;q('#gc-address').textContent=u.href;notice.textContent='Website preview inside desktop';
 const host=u.hostname.toLowerCase();
 if(host==='github.com'||host==='www.github.com'){
  frame.hidden=true;
  let panel=q('#gc-github');if(!panel){panel=document.createElement('div');panel.id='gc-github';browser.append(panel)}
  panel.hidden=false;panel.textContent='Loading public GitHub information…';
  try{
   const parts=u.pathname.split('/').filter(Boolean);
   const api=parts.length===0?'https://api.github.com':parts.length===1?'https://api.github.com/users/'+encodeURIComponent(parts[0]):'https://api.github.com/repos/'+encodeURIComponent(parts[0])+'/'+encodeURIComponent(parts[1].replace(/\\.git$/,''));
   const response=await fetch(api,{headers:{Accept:'application/vnd.github+json'}});
   if(!response.ok)throw Error('GitHub API HTTP '+response.status);
   const data=await response.json();if(browser.hidden||q('#gc-address').textContent!==u.href)return;
   panel.replaceChildren();const title=document.createElement('h2');title.textContent=data.full_name||data.login||'GitHub';panel.append(title);
   const desc=document.createElement('p');desc.textContent=data.description||data.bio||'Public GitHub information';panel.append(desc);
   for(const [label,val] of [['Stars',data.stargazers_count],['Forks',data.forks_count],['Public repositories',data.public_repos],['Language',data.language],['Followers',data.followers]]){if(val!==undefined&&val!==null){const line=document.createElement('p');line.textContent=label+': '+val;panel.append(line)}}
   if(parts.length>=2){const read=await fetch(api+'/readme',{headers:{Accept:'application/vnd.github.raw+json'}});if(read.ok){const pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';pre.textContent=await read.text();panel.append(pre)}}
   notice.textContent='GitHub public data preview · not the full website';
  }catch(err){panel.textContent='Could not load public GitHub data: '+err.message;notice.textContent='Preview unavailable. Return to results to try another link.'}
 }else{
  const panel=q('#gc-github');if(panel)panel.hidden=true;frame.hidden=false;frame.src=u.href;
  notice.textContent='Embedded preview; some sites block this view.';
 }}
 q('#gc-back').onclick=showResults;
 b.addEventListener('click',e=>{const link=e.target.closest('a[href]');if(!link||!results.contains(link))return;let u;try{u=new URL(link.href);if(u.hostname.endsWith('google.com')&&u.pathname==='/url')u=new URL(u.searchParams.get('q')||u.searchParams.get('url'));if(!['https:','http:'].includes(u.protocol))return}catch{return}e.preventDefault();e.stopPropagation();preview(u.href)},true);
 const execute=()=>{if(!engine)return;showResults();engine.execute(pending)};
 q('#gc-query').onsubmit=e=>{e.preventDefault();pending=q('#gc-query').elements.q.value.trim();if(pending&&engine)execute();else if(pending)notice.textContent='Waiting for Google Search to load…'};
 const init=()=>{try{google.search.cse.element.render({div:q('#gc-results'),tag:'searchresults-only',gname:'overclocked-google-results',attributes:{linkTarget:'_self'}});engine=google.search.cse.element.getElement('overclocked-google-results');notice.textContent='Ready';if(pending)execute()}catch(e){notice.textContent='Google Search could not initialize: '+e.message}};
 window.__gcse={parsetags:'explicit',callback:init};
 const script=document.createElement('script');script.async=true;script.src='https://cse.google.com/cse.js?cx=d14a27889b3f2446b';script.onerror=()=>{notice.textContent='Google Search failed to load. Check your connection or browser extensions.'};document.head.append(script);
 status('Google Search','Google Programmable Search');
}},

finder:{title:'Smart Campus Finder',icon:'orders',pos:[130,35,800,560],
menu:(w,id)=>({File:fileMenu(id),Help:helpMenu}),
build(b,status,w){b.style.padding='0';b.style.overflow='hidden';const f=document.createElement('iframe');f.src='smart-campus.html?v=firebase-2';f.title='Smart Campus Lost and Found';f.style.cssText='width:100%;height:100%;border:0;display:block;background:white;user-select:text';b.append(f);status('Smart Campus Lost & Found','Standalone app')}},

railways:{title:'Indian Railways',icon:'rail',pos:[85,22,850,590],
menu:(w,id)=>({File:fileMenu(id),Help:[['About Indian Railways Desk',()=>status('Indian Railways Desk','Firebase railway simulation')],...helpMenu]}),
build(b,status,w){b.style.padding='0';b.style.overflow='hidden';const f=document.createElement('iframe');f.src='railway-desk.html?v=cloud-sync-5';f.title='Indian Railways base model';f.style.cssText='width:100%;height:100%;border:0;display:block;background:#f4efe2;user-select:text';b.append(f);status('Indian Railways Desk','Firebase railway model')}},
over:{title:'Sales Overview',icon:'over',pos:[100,10,370,300],menu:(w,id)=>({File:fileMenu(id),View:[7,30,90].map(n=>[`Last ${n} days`,()=>setRange(n)]),Help:helpMenu}),
build(b,status,w){b.innerHTML=`<fieldset><legend>Period</legend><div class="row">${[7,30,90].map(n=>`<label><input type="radio" name="rg" value="${n}"> ${n} days</label>`).join(' ')}</div></fieldset><div class="stats"></div>`;
$$('input',b).forEach(i=>i.onchange=()=>setRange(+i.value));
const draw=()=>{$$('input',b).forEach(i=>i.checked=+i.value===range);const sum=(a,k)=>a.reduce((s,d)=>s+d[k],0),cur=DAYS.slice(-range),old=DAYS.slice(-2*range,-range);
const f=a=>({Revenue:sum(a,'rev'),Orders:sum(a,'orders'),Visitors:sum(a,'vis'),'Conversion':sum(a,'orders')/sum(a,'vis')*100}),c=f(cur),p=f(old);
$('.stats',b).innerHTML=Object.entries(c).map(([k,v])=>{const d=(v/p[k]-1)*100;return `<div class="stat">${k}<div class="sunk">${k==='Revenue'?inr(v):k==='Conversion'?v.toFixed(2)+'%':v.toLocaleString('en-IN')}</div><span class="${d<0?'dn':'up'}">${d<0?'▼':'▲'} ${Math.abs(d).toFixed(1)}%</span> vs before</div>`}).join('');
status('Sample data',`${dm(cur[0].date)} – ${dm(cur.at(-1).date)}`)};
listeners.push(draw);w.onclose=()=>listeners.splice(listeners.indexOf(draw),1);draw()}},

chart:{title:'Revenue Chart',icon:'chart',pos:[482,10,470,300],menu:(w,id)=>({File:fileMenu(id),View:[7,30,90].map(n=>[`Last ${n} days`,()=>setRange(n)]),Help:helpMenu}),
build(b,status,w){b.innerHTML='<div id="chart"><canvas role="img" aria-label="Daily revenue bar chart"></canvas></div>';const cv=$('canvas',b);let hover=-1,geo;
const draw=()=>{const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;const r=devicePixelRatio||1;cv.width=W*r;cv.height=H*r;const g=cv.getContext('2d');g.scale(r,r);g.clearRect(0,0,W,H);
const data=DAYS.slice(-range),step=20000,max=Math.ceil(Math.max(...data.map(d=>d.rev))/step)*step,L=54,B=20,T=8,pw=W-L-6,ph=H-B-T,bw=pw/data.length;geo={L,bw,n:data.length};
g.font='15px VT323,monospace';g.textBaseline='middle';g.textAlign='right';
for(let i=0;i<=4;i++){const y=Math.round(T+ph-ph*i/4)+.5;g.strokeStyle=i?'#d5d7da':'#111';g.beginPath();g.moveTo(L,y);g.lineTo(W-6,y);g.stroke();g.fillStyle='#111';g.fillText('₹'+Math.round(max*i/4/1000)+'k',L-4,y)}
data.forEach((d,i)=>{const h=d.rev/max*ph,x=L+i*bw,width=Math.max(1,bw-(bw>5?3:1));g.fillStyle=i===hover?'#d1352b':'#1d4fb8';g.fillRect(x,T+ph-h,width,h);if(width>5){g.fillStyle='#ffffff66';g.fillRect(x+1,T+ph-h+1,2,h-2)}});
g.fillStyle='#111';g.textAlign='left';g.fillText(dm(data[0].date),L,H-9);g.textAlign='right';g.fillText(dm(data.at(-1).date),W-6,H-9);
const d=data[hover];status(d?`${dm(d.date)}: ${inr(d.rev)}`:'Point at a bar for details',d?d.orders+' orders':`${range} days`)};
const at=e=>{const i=Math.floor((e.clientX-cv.getBoundingClientRect().left-geo.L)/geo.bw);hover=i>=0&&i<geo.n?i:-1;draw()};
cv.onpointermove=at;cv.onpointerdown=at;cv.onpointerleave=e=>{if(e.pointerType==='mouse'){hover=-1;draw()}};
const re=()=>{hover=-1;draw()};listeners.push(re);const ro=new ResizeObserver(draw);ro.observe(cv);w.onshow=draw;w.onclose=()=>{ro.disconnect();listeners.splice(listeners.indexOf(re),1)};
document.fonts?.ready.then(draw)}},

orders:{title:'Orders',icon:'orders',pos:[100,322,520,270],menu:(w,id)=>({File:[['Copy selected order',()=>w.copy()],null,...fileMenu(id)],Help:helpMenu}),
build(b,status,w){b.innerHTML=`<div class="row"><label for="q">Find:</label><input type="text" id="q" placeholder="name or item" style="flex:1"><select id="f" aria-label="Status filter"><option value="">All</option>${STAT.map(s=>`<option>${s}</option>`).join('')}</select></div><div class="sunk tbl"><table><thead><tr></tr></thead><tbody></tbody></table></div>`;
const cols=[['id','No.'],['who','Customer'],['item','Item'],['amt','Amount'],['st','Status'],['day','Date']];let key='id',dir=-1,sel=null,shown=[];
const draw=()=>{const q=$('#q',b).value.trim().toLowerCase(),f=$('#f',b).value;shown=ORDERS.filter(o=>(!f||o.st===f)&&(o.who+' '+o.item+' '+o.id).toLowerCase().includes(q)).sort((a,c)=>(a[key]>c[key]?1:a[key]<c[key]?-1:0)*dir);
$('thead tr',b).innerHTML=cols.map(([k,n])=>`<th class="${k==='amt'?'num':''}" aria-sort="${k===key?(dir>0?'ascending':'descending'):'none'}"><button data-k="${k}">${n}${k===key?(dir>0?' ▲':' ▼'):''}</button></th>`).join('');
$('tbody',b).innerHTML=shown.length?shown.map(o=>`<tr tabindex="0" data-id="${o.id}" class="${o.id===sel?'sel':''}"><td>${o.id}</td><td>${o.who}</td><td>${o.item}</td><td class="num">${inr(o.amt)}</td><td>${o.st}</td><td>${dm(o.day)}</td></tr>`).join(''):'<tr><td colspan="6">No orders match. Try a different search.</td></tr>';
status(`${shown.length} object(s)`,inr(shown.reduce((s,o)=>s+o.amt,0)))};
const pick=tr=>{if(!tr?.dataset.id)return;sel=+tr.dataset.id;$$('tbody tr',b).forEach(r=>r.classList.toggle('sel',r===tr))};
$('thead',b).onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;dir=k===key?-dir:1;key=k;beep(700,.03);draw()};
$('tbody',b).onclick=e=>pick(e.target.closest('tr'));$('tbody',b).onkeydown=e=>{const tr=e.target.closest('tr');if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(tr)}};
$('#q',b).oninput=draw;$('#f',b).onchange=draw;
w.copy=()=>{const o=ORDERS.find(x=>x.id===sel);if(!o){status('Select an order first');return}const t=`#${o.id} ${o.who}, ${o.item}, ${inr(o.amt)}, ${o.st}`;navigator.clipboard?.writeText(t).then(()=>status('Copied order #'+o.id),()=>status('Copy was blocked: '+t))};draw()}},

tasks:{title:'To-Do List',icon:'tasks',pos:[632,322,320,270],menu:(w,id)=>({File:[['Clear finished',()=>w.clear()],null,...fileMenu(id)],Help:helpMenu}),
build(b,status,w){b.innerHTML='<form class="row" style="flex-wrap:nowrap"><input type="text" id="nt" placeholder="New task" aria-label="New task" maxlength="80" style="flex:1"><button>Add</button></form><ul class="sunk tasks"></ul><div class="prog" role="progressbar" aria-label="Tasks done" aria-valuemin="0" aria-valuemax="100"></div>';
let list=store.get('tasks',[['Reply to Meera about refund',false],['Restock ceramic mugs',false],['Ship order #4093',true],['Plan New Year sale banner',false],['Back up to floppy disk',true]]);
const draw=()=>{store.set('tasks',list);$('ul',b).innerHTML=list.length?list.map((t,i)=>`<li><label><input type="checkbox" data-i="${i}" ${t[1]?'checked':''}><span>${esc(t[0])}</span></label><button data-del="${i}" aria-label="Delete task">✕</button></li>`).join(''):'<li>Nothing to do. Add a task above.</li>';
const done=list.filter(t=>t[1]).length,p=list.length?done/list.length:0;const pr=$('.prog',b);pr.innerHTML=Array.from({length:20},(_,i)=>`<i class="${i<Math.round(p*20)?'f':''}"></i>`).join('');pr.setAttribute('aria-valuenow',Math.round(p*100));status(`${done} of ${list.length} done`,Math.round(p*100)+'%')};
$('form',b).onsubmit=e=>{e.preventDefault();const v=$('#nt',b).value.trim();if(!v){$('#nt',b).focus();return}list.unshift([v,false]);$('#nt',b).value='';beep(880);draw()};
$('ul',b).onchange=e=>{list[e.target.dataset.i][1]=e.target.checked;beep(e.target.checked?880:440);draw()};
$('ul',b).onclick=e=>{const d=e.target.dataset.del;if(d!==undefined){list.splice(d,1);draw()}};
w.clear=()=>{list=list.filter(t=>!t[1]);draw()};draw()}},

note:{title:'Jotter',icon:'note',pos:[240,90,380,300],menu:(w,id)=>({File:fileMenu(id),Edit:[['Insert time and date',()=>w.stamp()],['Select all',()=>w.all()]],Help:helpMenu}),
build(b,status,w){b.innerHTML='<textarea id="note" aria-label="Note" spellcheck="false"></textarea>';const t=$('textarea',b);t.value=store.get('note','Shop notes\n----------\nHoliday orders close 23 Dec.\nCall the courier about pickup.\n');
const up=()=>{store.set('note',t.value);const before=t.value.slice(0,t.selectionStart).split('\n');status(`${t.value.length} characters`,`Ln ${before.length}, Col ${before.at(-1).length+1}`)};
t.oninput=t.onkeyup=t.onclick=up;w.stamp=()=>{t.setRangeText(new Date().toLocaleString('en-GB'),t.selectionStart,t.selectionEnd,'end');t.focus();up()};w.all=()=>{t.focus();t.select()};up()}},

mon:{title:'System Monitor',icon:'mon',pos:[560,70,320,330],
build(b,status,w){b.innerHTML='<div>CPU usage<div class="mon"><canvas id="c1"></canvas></div></div><div>Memory<div class="mon"><canvas id="c2"></canvas></div></div>';
const s=[Array(60).fill(20),Array(60).fill(48)];const tick=()=>{s[0].push(Math.max(3,Math.min(97,s[0].at(-1)+(Math.random()-.5)*26)));s[1].push(Math.max(35,Math.min(80,s[1].at(-1)+(Math.random()-.5)*4)));
$$('canvas',b).forEach((cv,n)=>{s[n].shift&&s[n].length>60&&s[n].shift();const W=cv.clientWidth,H=cv.clientHeight;if(!W)return;cv.width=W;cv.height=H;const g=cv.getContext('2d');g.strokeStyle='#0d4a2a';g.beginPath();for(let x=.5;x<W;x+=16){g.moveTo(x,0);g.lineTo(x,H)}for(let y=.5;y<H;y+=16){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
g.strokeStyle=n?'#f5cf3d':'#46e06a';g.lineWidth=1.5;g.beginPath();s[n].forEach((v,i)=>g[i?'lineTo':'moveTo'](i*W/59,H-v/100*H));g.stroke();g.fillStyle=g.strokeStyle;g.font='18px VT323,monospace';g.fillText(Math.round(s[n].at(-1))+'%',4,15)});
status('Simulated readings',Object.keys(wins).length+' windows')};
const h=setInterval(tick,1000);w.onclose=()=>clearInterval(h);w.onshow=tick;setTimeout(tick)}},

cal:{title:'Date and Time',icon:'cal',pos:[600,120,300,400],
build(b,status,w){b.innerHTML='<div class="row" style="justify-content:space-between"><button id="pm" aria-label="Previous month">◄</button><b id="mn"></b><button id="nm" aria-label="Next month">►</button></div><div class="cal"></div><canvas id="an" style="width:130px;height:130px;margin:0 auto;flex:none" role="img" aria-label="Analog clock"></canvas>';
let off=0;const month=()=>{const n=new Date(),m=new Date(n.getFullYear(),n.getMonth()+off,1),len=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();$('#mn',b).textContent=m.toLocaleDateString('en-GB',{month:'long',year:'numeric'});
let h=['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span class="h">${d}</span>`).join('')+'<span></span>'.repeat(m.getDay());for(let d=1;d<=len;d++)h+=`<span class="${!off&&d===n.getDate()?'today':''}">${d}</span>`;$('.cal',b).innerHTML=h};
$('#pm',b).onclick=()=>{off--;month()};$('#nm',b).onclick=()=>{off++;month()};
const face=()=>{const cv=$('#an',b),g=cv.getContext('2d'),n=new Date();cv.width=cv.height=260;g.translate(130,130);for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.fillStyle=i%5?'#808489':'#10245e';const k=i%5?3:9;g.fillRect(Math.sin(a)*116-k/2,-Math.cos(a)*116-k/2,k,k)}
[[n.getHours()%12/12+n.getMinutes()/720,62,9,'#2b7a78'],[n.getMinutes()/60,94,6,'#2b7a78'],[n.getSeconds()/60,104,2,'#d1352b']].forEach(([f,l,wd,c])=>{const a=f*Math.PI*2;g.strokeStyle=c;g.lineWidth=wd;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*l,-Math.cos(a)*l);g.stroke()});status(n.toLocaleTimeString('en-GB'),Intl.DateTimeFormat().resolvedOptions().timeZone)};
month();face();const h=setInterval(face,1000);w.onclose=()=>clearInterval(h)}},

disp:{title:'Display Settings',icon:'disp',pos:[260,90,360,390],
build(b,status){
 b.innerHTML=`<fieldset><legend>Desktop wallpaper</legend><label for="wall-choice">Choose wallpaper</label><select id="wall-choice" style="width:100%;margin:5px 0"><option value="latest">Latest uploaded wallpaper</option><option value="previous">Previous pixel wallpaper</option><option value="custom">Custom image from this device</option></select><input id="wall-file" type="file" accept="image/*" hidden><div class="row"><button id="wall-pick">Choose image…</button><button id="wall-reset">Reset default</button></div><small id="wall-status">Wallpaper changes apply immediately and are saved on this device.</small></fieldset><fieldset><legend>Desktop color</legend><div class="row">${Object.entries(WALL).map(([n,c])=>`<button data-c="${c}"><span style="display:inline-block;width:12px;height:12px;background:${c};box-shadow:var(--in)"></span> ${n}</button>`).join('')}</div></fieldset><fieldset><legend>Window title color</legend><div class="row">${Object.keys(TITLE).map(n=>`<button data-t="${n}">${n}</button>`).join('')}</div></fieldset>`;
 const desk=document.getElementById('desk'),choice=$('#wall-choice',b),file=$('#wall-file',b),msg=$('#wall-status',b);
 const defaults={latest:"url('WhatsApp%20Image%202026-12-23%20at%2010.34.03.jpeg?v=wallpaper-20261223b')",previous:"url('1797928586728%20(1).png?v=wallpaper-20261223')"};
 function applyWallpaper(value,label){desk.style.setProperty('background-image',value,'important');desk.style.setProperty('background-position','center','important');desk.style.setProperty('background-size','cover','important');desk.style.setProperty('background-repeat','no-repeat','important');store.set('customWallpaper',value);store.set('wallpaperLabel',label);msg.textContent='Applied: '+label+' · saved on this device';}
 const saved=store.get('customWallpaper',null);if(saved){desk.style.setProperty('background-image',saved,'important');msg.textContent='Current wallpaper: '+store.get('wallpaperLabel','Custom image')}
 choice.onchange=()=>{if(choice.value==='custom'){file.click();return}applyWallpaper(defaults[choice.value],'latest'===choice.value?'Latest uploaded wallpaper':'Previous pixel wallpaper')};
 $('#wall-pick',b).onclick=()=>file.click();
 file.onchange=()=>{const f=file.files&&file.files[0];if(!f)return;if(!f.type.startsWith('image/')){msg.textContent='Please choose an image file.';return}if(f.size>4*1024*1024){msg.textContent='Please choose an image under 4 MB so it can be saved on this device.';return}const reader=new FileReader();reader.onload=()=>{try{applyWallpaper('url("'+reader.result+'")',f.name);choice.value='custom'}catch(e){msg.textContent='Could not save this image. Try a smaller file.'}};reader.onerror=()=>msg.textContent='Could not read that image.';reader.readAsDataURL(f)};
 $('#wall-reset',b).onclick=()=>{store.set('customWallpaper',null);store.set('wallpaperLabel',null);desk.style.removeProperty('background-image');choice.value='latest';applyWallpaper(defaults.latest,'Latest uploaded wallpaper')};
 b.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.c)setLook(x.dataset.c,null);else if(x.dataset.t)setLook(null,x.dataset.t);if(x.dataset.c||x.dataset.t)status('Settings applied')};status('Display settings · wallpaper and colors apply immediately')
}},

saferoute:{title:'SafeRoute Emergency Ops',icon:'safe',pos:[55,18,1120,720],
menu:(w,id)=>({File:fileMenu(id),Help:[['About SafeRoute',()=>status('SafeRoute Emergency Operations','CSV-first incident and response management')],...helpMenu]}),
build(b,status,w){b.style.padding='0';b.style.overflow='hidden';const f=document.createElement('iframe');f.src='saferoute.html?v=22';f.title='SafeRoute Emergency Operations';f.style.cssText='width:100%;height:100%;border:0;display:block;background:#080d16;user-select:text';b.append(f);status('SafeRoute Emergency Operations','Local CSV-first response console')}},
about:{title:'About Tidewater 96',icon:'logo',pos:[220,110,320,260],
build(b,status){b.innerHTML=`<div class="row" style="flex-wrap:nowrap"><span style="width:48px;flex:none">${I.logo}</span><div><b>Tidewater 96</b><br>Version 4.0 (sample build)</div></div><div>Drag title bars to move windows. Drag the bottom-right corner to resize. Double-click a title bar to maximize. Right-click the desktop for more.</div><div>All sales figures and customers are made up.</div><button style="align-self:center;min-width:80px">OK</button>`;$('button',b).onclick=()=>close('about');status('640K ought to be plenty')}}
};

/* look */
const WALL={Teal:'#2b7a78',Plum:'#5d3b6e',Navy:'#1d3461',Slate:'#4a5560',Moss:'#4b6b3c'},TITLE={Harbor:['#10245e','#3a78c2'],Brick:['#6e1414','#c4553a'],Forest:['#0f4a2c','#3c8f5c']};
function setLook(c,t){const s=document.documentElement.style;c=c||store.get('wall',WALL.Teal);t=t||store.get('title','Harbor');if(!TITLE[t])t='Harbor';store.set('wall',c);store.set('title',t);s.setProperty('--desk',c);s.setProperty('--t1',TITLE[t][0]);s.setProperty('--t2',TITLE[t][1]);s.setProperty('--sel',TITLE[t][0])}

/* desktop, start menu, tray */
const LIST=['google','finder','railways','saferoute','over','chart','orders','tasks','note','mon','cal','disp'];
for(const id of LIST){const b=el(`<button class="ico">${I[APPS[id].icon]}<span>${APPS[id].title}</span></button>`);let type='mouse';
b.onpointerdown=e=>{type=e.pointerType};b.onclick=e=>{$$('.ico').forEach(x=>x.classList.toggle('sel',x===b));if(type!=='mouse'||e.detail===0)open(id)};b.ondblclick=()=>open(id);b.title='Double-click to open '+APPS[id].title;$('#icons').append(b)}
function cascade(){Object.keys(wins).forEach((id,i)=>{const w=wins[id];if(w.prev)toggleMax(id);Object.assign(w.el.style,{left:90+i*26+'px',top:8+i*26+'px'});toFront(id)})}
desk.addEventListener('contextmenu',e=>{if(e.target.closest('.win'))return;e.preventDefault();popup([['Cascade windows',cascade],['Minimize all',()=>Object.keys(wins).forEach(minimize)],null,['Display settings',()=>open('disp')],['About',about]],e.clientX,e.clientY)});
desk.addEventListener('pointerdown',e=>{if(e.target===desk||e.target.id==='icons')$$('.ico').forEach(x=>x.classList.remove('sel'))});
const sb=$('#startbtn');sb.innerHTML=I.logo+'<span>Start</span>';
sb.onclick=()=>{if($('#start')){closePop();return}closePop();beep(587);pop=el('<div class="pop" id="start" role="menu"><div class="side">Tidewater 96</div><div class="list"></div></div>');const l=$('.list',pop);
const add=(icon,name,fn)=>{const b=el(`<button role="menuitem">${I[icon]}${name}</button>`);b.onclick=()=>{closePop();fn()};l.append(b)};
LIST.forEach(id=>add(APPS[id].icon,APPS[id].title,()=>open(id)));l.append(el('<hr>'));add('logo','Show desktop',()=>Object.keys(wins).forEach(minimize));add('off','Shut down…',shutdown);
document.body.append(pop);popBtn=sb;sb.classList.add('down');sb.setAttribute('aria-expanded','true');$('button',pop).focus({preventScroll:true})};
function shutdown(){[0,1,2].forEach(i=>beep([784,587,392][i],.15,i*.16));const o=el('<div id="off" role="alertdialog" aria-label="Shut down"><div>It is now safe to turn off<br>your computer.</div><button style="font:20px var(--ui);color:#111">Restart</button></div>');document.body.append(o);$('button',o).focus();$('button',o).onclick=()=>{o.remove();beep(523,.12);beep(784,.2,.12)}}
const snd=$('#snd');const sndPaint=()=>{snd.innerHTML=I[sound?'spk':'mute'];snd.title=sound?'Sound is on':'Sound is off';snd.setAttribute('aria-label',sound?'Turn sound off':'Turn sound on')};snd.onclick=()=>{sound=!sound;sndPaint();beep(523);beep(784,.12,.08)};sndPaint();
const clock=()=>{const n=new Date(),c=$('#clock');c.textContent=n.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});c.title=n.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};clock();setInterval(clock,1000);
$('#clock').onclick=()=>open('cal');

/* boot: open the working set */
setLook();
// Start with an empty desktop. Open applications only when selected by the user.
const tip=el(`<div id="balloon" role="status"><b>Welcome to Tidewater 96</b><br>${phone()?'Open programs from the Start button.':'Double-click an icon or press Start to open a program.'}<button aria-label="Dismiss tip">✕</button></div>`);document.body.append(tip);$('button',tip).onclick=()=>tip.remove();setTimeout(()=>tip.remove(),7000);
