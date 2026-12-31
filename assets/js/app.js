import{readings,placeValues,parseEntry,rangeFor,toPattern,maskFor,signedFromPattern,convertAll,conversionSteps,parseBase,formatBase,BASES,BASE_NAME,addBits,subBits,bitwise,asciiBits}from'./core.js';
import{SPRITE_ZIBI_IDLE,SPRITE_ZIBI_BLINK,SPRITE_ZIBI_WAVE,SPRITE_ZIBI_HAPPY,SPRITE_ZIBI_CELEBRATE,SPRITE_STAR,SPRITE_HEART,SPRITE_CHIP,SPRITE_BOLT,SPRITE_CART,SPRITE_POTION,SPRITE_KEY,SPRITE_CHEST,SPRITE_COIN,SPRITE_GEM,SPRITE_SWORD,SPRITE_SHIELD,SPRITE_BOOK,SPRITE_CALC,SPRITE_FLASK,SPRITE_CROWN}from'./images.js?v=20';
import{pxIcon,fillIcons}from'./icons.js?v=26';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={
  get(k,f){try{const v=localStorage.getItem(k);return v==null?f:JSON.parse(v)}catch(e){return f}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  getRaw(k){try{return localStorage.getItem(k)}catch(e){return null}},
  setRaw(k,v){try{localStorage.setItem(k,v)}catch(e){}}
};
let lang=store.getRaw('zibit_v2_lang')||store.getRaw('zibit_lang')||'en';
if(lang!=='tl')lang='en';

const T={
en:{levels:'Levels',dashboard:'Dashboard',playground:'Bit Playground',numberLab:'Number Lab',logicLab:'Logic Lab',textLab:'Text Lab',
challenges:'Challenge Arena',learn:'Learn',cheat:'Cheat Sheet',settings:'Settings',playgrounds:'Playgrounds',practice:'Practice',
soon:'soon',phase1:'Phase 1 sample',heroKicker:'Binary · Hex · Logic · ASCII',msb:'MSB',lsb:'LSB',tapBit:'Tap any bit',
heroTitle:'Play with bits.<br><span class="hl">Understand computing.</span>',
heroLead:'Computers store everything as 0s and 1s. Flip a bit and watch the number change — that is the whole idea, and everything in Zibit builds on it.',
tryIt:'Try it — tap any bit',openPg:'Open Bit Playground',decimal:'Decimal',binary:'Binary',hex:'Hexadecimal',octal:'Octal',
daily:'Daily challenge',dailySub:'Flip the bits to make this number.',dailyDone:'Done for today. Come back tomorrow for a new one.',
streak:'day streak',progress:'Your progress',lessonsDone:'Lessons completed',challengesAnswered:'Challenges answered',
accuracy:'Accuracy',bestStreak:'Best streak',continueT:'Continue',continueSub:'Your last playground, exactly as you left it.',
tools:'All tools',toolsSub:'Every playground in one place — pick a tool and start flipping, converting or practicing.',aboutSub:'Open source, free, and built in public — star it, report a bug, or suggest the next tool.',quickRef:'Quick reference',quickRefSub:'The first sixteen numbers, four ways. The full table lives in the Cheat Sheet.',
pgTitle:'Bit Playground',pgSub:'Each cell is one bit — a switch that is off (0) or on (1). Flip bits and the same value is written four ways, instantly.',
width:'Width',signed:'Signed',unsigned:'Unsigned',range:'Range',clear:'Clear',setAll:'Set all',random:'Random',invert:'Invert',
enterDec:'Type a decimal value',enterHex:'Type a hex value',copied:'Copied',tapCopy:'Tap a reading to copy it',
signNote:'The leftmost bit is the sign bit (amber outline). When it is 1, the value is negative — its place value counts as negative, which is how two\u2019s complement works.',
unsignedNote:'Unsigned means every bit adds value, so the number can never be negative. Turn on Signed to allow negative numbers.',
howRead:'How to read this',howReadBody:'The small number under each bit is its place value. Add the place values of the bits that are on and you get the decimal value:',
truncated:'Some 1 bits did not fit in the new width and were dropped. The value changed.',
errEmpty:'Type a value first.',errDigits:'That contains characters that are not valid here.',errRange:'Out of range for this width. Allowed:',
footer:'Free, no account. Progress stays on this device.',privacy:'Privacy',terms:'Terms',
stubBody:'This page is part of the approved Zibit blueprint, but it has not been rebuilt yet. This Phase 1 sample covers the new shell, Dashboard and Bit Playground so the design can be judged first.',
backDash:'Back to Dashboard',openPlayground:'Open Bit Playground',
toolDesc:{levels:'12 quests + endless random arcade.',playground:'Flip bits, see the number change.',numberLab:'Convert, add, subtract, two\u2019s complement.',logicLab:'AND, OR, XOR, NOT and shifts, column by column.',textLab:'How letters become numbers (ASCII).',challenges:'Timed practice with explanations.',learn:'Nine short lessons with Try It Yourself.',cheat:'Exam quick reference tables.',settings:'Theme, language, sound, progress.'},
continueState:(w,b,s)=>`${w}-bit · ${b} · ${s?'signed':'unsigned'}`},
tl:{levels:'Levels',dashboard:'Dashboard',playground:'Bit Playground',numberLab:'Number Lab',logicLab:'Logic Lab',textLab:'Text Lab',
challenges:'Challenge Arena',learn:'Learn',cheat:'Cheat Sheet',settings:'Settings',playgrounds:'Playgrounds',practice:'Practice',
soon:'soon',phase1:'Phase 1 sample',heroKicker:'Binary · Hex · Logic · ASCII',msb:'MSB',lsb:'LSB',tapBit:'Tap any bit',
heroTitle:'Maglaro ng bits.<br><span class="hl">Intindihin ang computing.</span>',
heroLead:'Lahat ng iniimbak ng computer ay 0 at 1. Mag-flip ng bit at panoorin magbago ang numero — yan ang buong idea, at dito nakatayo lahat sa Zibit.',
tryIt:'Subukan mo — pindutin ang kahit anong bit',openPg:'Buksan ang Bit Playground',decimal:'Decimal',binary:'Binary',hex:'Hexadecimal',octal:'Octal',
daily:'Daily challenge',dailySub:'I-flip ang bits para mabuo ang numerong ito.',dailyDone:'Tapos na ngayong araw. Balik ka bukas para sa bago.',
streak:'araw na streak',progress:'Progress mo',lessonsDone:'Lessons na tapos',challengesAnswered:'Challenges na nasagot',
accuracy:'Accuracy',bestStreak:'Best streak',continueT:'Ituloy',continueSub:'Ang huli mong playground, eksakto kung paano mo iniwan.',
tools:'Lahat ng tools',toolsSub:'Lahat ng playground sa isang lugar — pumili ng tool at magsimulang mag-flip, mag-convert o mag-practice.',aboutSub:'Open source, libre, at ginagawa nang bukas — mag-star, mag-report ng bug, o mag-suggest ng susunod na tool.',quickRef:'Quick reference',quickRefSub:'Ang unang labing-anim na numero, apat na sulat. Nasa Cheat Sheet ang buong table.',
pgTitle:'Bit Playground',pgSub:'Bawat cell ay isang bit — switch na patay (0) o bukas (1). Mag-flip ng bits at agad maisusulat ang parehong value sa apat na paraan.',
width:'Width',signed:'Signed',unsigned:'Unsigned',range:'Range',clear:'Clear',setAll:'Set all',random:'Random',invert:'Invert',
enterDec:'Mag-type ng decimal value',enterHex:'Mag-type ng hex value',copied:'Na-copy',tapCopy:'Pindutin ang reading para i-copy',
signNote:'Ang pinakakaliwang bit ang sign bit (amber outline). Pag 1 siya, negative ang value — negative ang bilang ng place value niya, ganun gumagana ang two\u2019s complement.',
unsignedNote:'Unsigned ibig sabihin lahat ng bit ay nagdadagdag ng value, kaya hindi puwedeng maging negative. I-on ang Signed para sa negative numbers.',
howRead:'Paano basahin ito',howReadBody:'Ang maliit na numero sa ilalim ng bawat bit ay ang place value niya. Pagsamahin ang place values ng mga bukas na bit, yun ang decimal value:',
truncated:'May mga 1 bit na hindi kasya sa bagong width at natanggal. Nagbago ang value.',
errEmpty:'Mag-type muna ng value.',errDigits:'May characters na hindi valid dito.',errRange:'Labas sa range ng width na ito. Puwede:',
footer:'Libre, walang account. Nasa device mo lang ang progress.',privacy:'Privacy',terms:'Terms',
stubBody:'Kasama ang page na ito sa approved Zibit blueprint, pero hindi pa siya nare-rebuild. Ang Phase 1 sample na ito ay ang bagong shell, Dashboard at Bit Playground muna para mahusgahan ang design.',
backDash:'Balik sa Dashboard',openPlayground:'Buksan ang Bit Playground',
toolDesc:{levels:'12 quests + endless random arcade.',playground:'Mag-flip ng bits, makita ang numero.',numberLab:'Convert, add, subtract, two\u2019s complement.',logicLab:'AND, OR, XOR, NOT at shifts, bawat column.',textLab:'Paano nagiging numero ang mga letra (ASCII).',challenges:'Timed practice na may paliwanag.',learn:'Siyam na maiikling lesson na may Try It Yourself.',cheat:'Quick reference tables para sa exam.',settings:'Theme, language, sound, progress.'},
continueState:(w,b,s)=>`${w}-bit · ${b} · ${s?'signed':'unsigned'}`}
};
const t=k=>T[lang][k]||k;

const NAV=[
 {group:null,items:[['dashboard','home']]},
 {group:'playgrounds',items:[['playground','binary'],['number-lab','calculator'],['logic-lab','git-branch'],['text-lab','file-text']]},
 {group:'practice',items:[['levels','star'],['challenges','trophy'],['learn','book-open'],['cheat-sheet','bulletlist']]},
 {group:null,items:[['settings','settings-cog']]}
];
const ROUTE_KEY={'levels':'levels','dashboard':'dashboard','playground':'playground','number-lab':'numberLab','logic-lab':'logicLab','text-lab':'textLab','challenges':'challenges','learn':'learn','cheat-sheet':'cheat','settings':'settings'};
const ROUTE_ICON={levels:'star',dashboard:'home',playground:'binary','number-lab':'calculator','logic-lab':'git-branch','text-lab':'file-text',challenges:'trophy',learn:'book-open','cheat-sheet':'bulletlist',settings:'settings-cog'};
const LIVE_ROUTES=new Set(['dashboard','playground','levels','number-lab','logic-lab','text-lab','challenges','learn','cheat-sheet','settings']);
const TOOL_SPRITE={levels:SPRITE_CHEST,playground:SPRITE_CHIP,'number-lab':SPRITE_CALC,'logic-lab':SPRITE_BOLT,'text-lab':SPRITE_KEY,challenges:SPRITE_SWORD,learn:SPRITE_BOOK,'cheat-sheet':SPRITE_CHEST,settings:SPRITE_GEM};
const NAV_KEYS={dashboard:'1',playground:'2','number-lab':'3','logic-lab':'4','text-lab':'5',challenges:'6',learn:'7','cheat-sheet':'8',settings:'9',levels:'0'};
const ALIAS={home:'dashboard','':'dashboard',lab:'playground',convert:'number-lab',arith:'number-lab',bitwise:'logic-lab',games:'challenges'};

/* ---------- playground state ---------- */
let pg=store.get('zibit_v2_playground',{width:8,value:'42',signed:false});
if(!pg||typeof pg!=='object'||Array.isArray(pg))pg={width:8,value:'42',signed:false};
if(![4,8,16,32].includes(pg.width))pg.width=8;
let pgPattern;try{pgPattern=toPattern(BigInt(pg.value),pg.width)}catch(e){pgPattern=42n}
let pgSigned=!!pg.signed;
const savePg=()=>store.set('zibit_v2_playground',{width:pg.width,value:pgPattern.toString(),signed:pgSigned});
let heroPattern=42n;
let dailyPattern=0n;

/* ---------- helpers ---------- */
const icons=()=>fillIcons();
function toast(msg){const e=$('#toast');e.textContent=msg;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),1900)}
async function copyText(txt){try{await navigator.clipboard.writeText(txt)}catch(e){
  const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
  toast(t('copied')+': '+txt)}
const groupBin=bin=>bin.replace(/(.{4})(?=.)/g,'$1 ');
function placeLabel(place,pos){
  const a=place<0n?-place:place;
  const txt=a>=65536n?`2^${pos}`:a.toString();
  return place<0n?'−'+txt:txt;
}
function registerHTML(pattern,width,signed,attr,compact=false){
  const bin=pattern.toString(2).padStart(width,'0');
  const places=placeValues(width,signed);
  let nibbles='';
  for(let g=0;g<width/4;g++){
    let cells='';
    for(let j=0;j<4;j++){
      const i=g*4+j,pos=width-1-i,on=bin[i]==='1';
      const isSign=signed&&i===0;
      cells+=`<span class="bit-wrap ${on?'on':''} ${isSign?'sign':''}">
        <span class="bit-pos" aria-hidden="true">${pos}</span>
        <button type="button" class="bit ${on?'on':''} ${isSign?'sign-bit':''}" data-${attr}="${pos}" aria-pressed="${on}"
        aria-label="Bit ${pos}, place value ${places[i].toString()}, currently ${on?1:0}"><span class="v">${on?1:0}</span></button>
        <span class="bit-place" aria-hidden="true">${placeLabel(places[i],pos)}</span></span>`;
    }
    const byteLabel=width>8?`<span class="nibble-label">bits ${width-1-g*4}–${width-4-g*4}</span>`:'';
    nibbles+=`<div class="nibble">${cells}${byteLabel}</div>`;
  }
  return `<div class="register ${compact?'compact':''}" role="group" aria-label="Bit register">${nibbles}</div>`;
}
function sumLine(pattern,width,signed){
  const bin=pattern.toString(2).padStart(width,'0');
  const places=placeValues(width,signed);
  const terms=[];let total=0n;
  for(let i=0;i<width;i++)if(bin[i]==='1'){terms.push(places[i]);total+=places[i]}
  if(!terms.length)return `0 = <b>0</b>`;
  const expr=terms.map((p,i)=>i===0?p.toString().replace('-','−'):(p<0n?'− '+(-p).toString():'+ '+p.toString())).join(' ');
  return `${expr} = <b>${total.toString().replace('-','−')}</b>`;
}
const fmtNum=n=>Number(n).toLocaleString('en-US').replace('-','−');
function sumHTML(pattern,width,signed){
  const bin=pattern.toString(2).padStart(width,'0');
  const places=placeValues(width,signed);
  const terms=[];let total=0n;
  for(let i=0;i<width;i++)if(bin[i]==='1'){terms.push({pos:width-1-i,value:places[i]});total+=places[i]}
  let groups;
  if(terms.length>8){
    groups=[];
    for(let hi=width-1;hi>=0;hi-=8){
      const lo=Math.max(0,hi-7);
      const inByte=terms.filter(x=>x.pos<=hi&&x.pos>=lo);
      if(inByte.length)groups.push({label:`bits ${hi}–${lo}`,value:inByte.reduce((a,x)=>a+x.value,0n),count:inByte.length});
    }
  }else groups=terms.map(x=>({label:'bit '+x.pos,value:x.value,count:1}));
  const chips=groups.length?groups.map((g,i)=>`<span class="sum-term">${i?'<span class="sum-op" aria-hidden="true">'+(g.value<0n?'−':'+')+'</span>':''}<span class="sum-chip ${g.value<0n?'neg':''}"><b>${fmtNum(i===0?g.value:(g.value<0n?-g.value:g.value))}</b><small>${g.label}${g.count>1?' · '+g.count+' on':''}</small></span></span>`).join('')
    :'<span class="sum-chip zero"><b>0</b><small>no bits on</small></span>';
  return `<span class="sum-head"><span>${lang==='tl'?'Mga bukas na bit':'ON bits add up'}</span><span>${terms.length} ${lang==='tl'?'bukas':'on'}</span></span><span class="sum-chips" data-n="${Math.max(groups.length,1)}">${chips}</span><span class="sum-total"><span class="sum-eq" aria-hidden="true">=</span><span class="sum-total-copy"><small>${t('decimal')}</small><b data-count="${total}">${fmtNum(total)}</b></span></span>`;
}
let pgPrevDec=null,pgCountRaf=0;
function animatePgNumbers(to){
  const els=$$('#pgSum [data-count], #explainSum [data-count], #pgReadings [data-count-dec]');
  const from=pgPrevDec; pgPrevDec=to;
  cancelAnimationFrame(pgCountRaf);
  const reduced=document.body.dataset.motion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(from==null||from===to||reduced){els.forEach(e=>e.textContent=fmtNum(to));return}
  els.forEach(e=>e.textContent=fmtNum(from));
  const start=performance.now(),dur=Math.min(640,340+Math.min(300,Math.abs(Math.log10(Math.abs(to-from)+1))*80));
  const tick=now=>{
    const k=Math.min(1,(now-start)/dur),ease=1-Math.pow(1-k,5);
    const val=k>=1?to:Math.round(from+(to-from)*ease);
    els.forEach(e=>{if(e.isConnected)e.textContent=fmtNum(val)});
    if(k<1)pgCountRaf=requestAnimationFrame(tick);
  };
  pgCountRaf=requestAnimationFrame(tick);
}
function bindRegister(container,attr,onFlip){
  container.addEventListener('click',e=>{
    const b=e.target.closest(`[data-${attr}]`);if(!b)return;
    const pos=b.getAttribute('data-'+attr),hadFocus=document.activeElement===b;
    onFlip(Number(pos));
    if(hadFocus){const next=container.querySelector(`[data-${attr}="${pos}"]`);if(next)next.focus({preventScroll:true})}
  });
  container.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    const bits=[...container.querySelectorAll(`[data-${attr}]`)];
    const idx=bits.indexOf(document.activeElement);if(idx<0)return;
    e.preventDefault();
    const next=bits[idx+(e.key==='ArrowRight'?1:-1)];
    if(next)next.focus();
  });
}

/* ---------- shell ---------- */
function renderNav(route){
  $('#sideNav').innerHTML=NAV.map(g=>
    (g.group?`<div class="nav-group">${t(g.group)}</div>`:'')+
    g.items.map(([id,icon])=>`<a class="nav-item ${route===id?'active':''} ${LIVE_ROUTES.has(id)?'':'soon-item'}" href="#${id}" ${route===id?'aria-current="page"':''} aria-label="${t(ROUTE_KEY[id])}${LIVE_ROUTES.has(id)?'':' ('+t('soon')+')'}">
      <span class="nav-ico" aria-hidden="true">${pxIcon(icon)}</span><span class="nav-label">${t(ROUTE_KEY[id])}</span><span class="nav-key" aria-hidden="true">${NAV_KEYS[id]||''}</span></a>`).join('')
  ).join('');
  $$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const r=readings(pgPattern,pg.width);
  const groups=r.binaryGrouped.split(' '),half=Math.ceil(groups.length/2);
  const binLines=groups.length>4?[groups.slice(0,half).join(' '),groups.slice(half).join(' ')]:[r.binaryGrouped];
  $('#sideStatus').innerHTML=`<span class="term-head"><span class="term-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${lang==='tl'?'REGISTER MO':'YOUR REGISTER'}</span><span class="term-width">${pg.width}-BIT</span></span>
    <span class="term-line"><span class="term-prompt" aria-hidden="true">&gt;</span><b>${binLines.join('<br>')}</b></span>
    <span class="term-line term-result"><span class="term-prompt" aria-hidden="true">=</span><span><strong>${fmtNum(pgSigned?r.signed:r.unsigned)}</strong> ${t('decimal').toLowerCase()} · ${pgSigned?t('signed').toLowerCase():t('unsigned').toLowerCase()}<i class="term-cursor" aria-hidden="true"></i></span></span>`;
  const cmd=[['dashboard','home','HOME'],['playground','binary','BITS'],['levels','star','LEVELS'],['logic-lab','git-branch','LOGIC']];
  $('#cmdKeys').innerHTML=cmd.map(([id,icon,label])=>`<a href="#${id}" class="${route===id?'active':''}" aria-label="${t(ROUTE_KEY[id])}">${pxIcon(icon)}${label}</a>`).join('')
    +`<button type="button" id="cmdMenu" aria-label="Open navigation" aria-expanded="false">${pxIcon('menu')}MENU</button>`;
  const cm=$('#cmdMenu');if(cm)cm.addEventListener('click',toggleDrawer);
  const footerEl=$('#appFooter');
  footerEl.hidden=route!=='dashboard';
  footerEl.innerHTML=route!=='dashboard'?'':`
  <div class="footer-grid">
    <div class="footer-brand">
      <a class="footer-logo" href="#dashboard"><img src="${SPRITE_ZIBI_IDLE}" alt=""><span class="wordmark">zi<em>b</em>it</span></a>
      <p>${lang==='tl'?'Play with bits. Understand computing. Libre, walang account — nasa device mo lang ang progress.':'Play with bits. Understand computing. Free, no account — your progress stays on this device.'}</p>
      <div class="footer-bits" aria-hidden="true"><i>0</i><i>0</i><i class="on">1</i><i>0</i><i class="on">1</i><i>0</i><i class="on">1</i><i>0</i><span>= 42</span></div>
    </div>
    <nav class="footer-col" aria-label="Play"><h3>${lang==='tl'?'Laruan':'Play'}</h3>
      <a href="#levels">Levels</a><a href="#playground">${t('playground')}</a><a href="#challenges">${t('challenges')}</a><a href="#learn">${t('learn')}</a></nav>
    <nav class="footer-col" aria-label="Tools"><h3>${t('tools')}</h3>
      <a href="#number-lab">${t('numberLab')}</a><a href="#logic-lab">${t('logicLab')}</a><a href="#text-lab">${t('textLab')}</a><a href="#cheat-sheet">${t('cheat')}</a></nav>
    <nav class="footer-col" aria-label="GitHub"><h3>GitHub</h3>
      <a href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">${pxIcon('star')}<span>Star on GitHub</span></a>
      <a href="https://github.com/MikeyMadeIt/zibit/issues/new" target="_blank" rel="noopener">${pxIcon('square-alert')}<span>${lang==='tl'?'Mag-report ng issue':'Report an issue'}</span></a>
      <a href="https://github.com/MikeyMadeIt/zibit/discussions" target="_blank" rel="noopener">${pxIcon('sparkles')}<span>${lang==='tl'?'Makipag-usap':'Discuss ideas'}</span></a>
      <a href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">${pxIcon('github')}<span>View source</span></a></nav>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Michael Angelo Ricamata · zibit</span>
    <span class="footer-legal"><a href="#privacy">${t('privacy')}</a><a href="#terms">${t('terms')}</a><a href="#settings">${t('settings')}</a></span>
  </div>`;
  icons();
}
function setThemeIcon(){
  const dark=document.documentElement.dataset.theme!=='light';
  for(const id of['#themeBtn','#themeBtnMobile']){
    const b=$(id);if(b)b.innerHTML=pxIcon(dark?'sun':'moon');
  }
  icons();
}
function syncThemeChrome(){
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',document.documentElement.dataset.theme==='light'?'#f6ecd8':'#12101f');
}
let themeAnimating=false;
function applyTheme(next,originEl,ev){
  if(document.documentElement.dataset.theme===next)return;
  const commit=()=>{
    document.documentElement.dataset.theme=next;
    store.setRaw('zibit_v2_theme',next);setThemeIcon();syncThemeChrome();
    const segEl=document.getElementById('setTheme');
    if(segEl)[...segEl.children].forEach(x=>{const on=x.dataset.v===next;
      x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});
    const cell=document.querySelector('.settings-summary .hud-cell:nth-child(1) b');
    if(cell)cell.textContent=next.toUpperCase();
  };
  const reduced=(typeof settings!=='undefined'&&settings.motion!=='full')||matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced||themeAnimating){commit();return}
  /* Pixel dissolve on ONE canvas (v56): the old DOM grid built 700-1,700
     <i> nodes each running its own stepped transition — that was the lag.
     Now a single canvas + rAF draws the same small squares, and page-wide
     colour transitions are frozen during the switch so committing the
     theme does not animate hundreds of elements underneath. */
  themeAnimating=true;
  let ox=innerWidth-40,oy=40;
  if(ev&&ev.clientX){ox=ev.clientX;oy=ev.clientY}
  else if(originEl){const r=originEl.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2}
  const cell=innerWidth<560?22:26;
  const cols=Math.ceil(innerWidth/cell),rows=Math.ceil(innerHeight/cell);
  const bases=next==='light'?['#f6ecd8','#f3e5cb','#f8efdc']:['#100e24','#141128','#0d0b1e'];
  const accents=next==='light'?['#0b8f7d','#ffd166','#ff6b81','#2f86b8']:['#2ee6d6','#ffd166','#ff6b81','#2f86b8'];
  const canvas=document.createElement('canvas');
  canvas.className='theme-pixels';canvas.setAttribute('aria-hidden','true');
  canvas.width=cols*cell;canvas.height=rows*cell;
  const ctx=canvas.getContext('2d');
  const maxD=Math.hypot(Math.max(ox,innerWidth-ox),Math.max(oy,innerHeight-oy))||1;
  const cells=new Array(cols*rows);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const hash=(c*31+r*17+c*r*7)%29;
    cells[r*cols+c]={
      x:c*cell,y:r*cell,
      color:hash===0?accents[(c+r)%4]:(hash===14?accents[(c*2+r)%4]:bases[(c+r*2)%3]),
      d:Math.hypot((c+.5)*cell-ox,(r+.5)*cell-oy)/maxD};
  }
  document.documentElement.classList.add('theme-switching');
  document.body.appendChild(canvas);
  const IN=300,HOLD=40,OUT=300,t0=performance.now();
  let committed=false;
  const ease=t=>1-Math.pow(1-t,3);
  const frame=now=>{
    const t=now-t0;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let lastColor='';
    for(const c of cells){
      let s;
      if(t<IN+HOLD){const p=(t/IN-c.d*0.72)/0.28;s=p<=0?0:p>=1?1:ease(p)}
      else{const p=((t-IN-HOLD)/OUT-(1-c.d)*0.72)/0.28;s=p<=0?1:p>=1?0:1-ease(p)}
      if(s<=0)continue;
      const size=cell*1.06*s,off=(cell-size)/2;
      if(c.color!==lastColor){ctx.fillStyle=c.color;lastColor=c.color}
      ctx.fillRect(c.x+off,c.y+off,size,size);
    }
    if(!committed&&t>=IN){committed=true;commit()}
    if(t<IN+HOLD+OUT)requestAnimationFrame(frame);
    else{canvas.remove();document.documentElement.classList.remove('theme-switching');themeAnimating=false}
  };
  requestAnimationFrame(frame);
}
function toggleTheme(ev){
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  applyTheme(next,ev&&ev.currentTarget,ev);
}
function closeDrawer(){
  $('#sidebar').classList.remove('open');
  $('#drawerBackdrop').hidden=true;
  const cm=$('#cmdMenu');if(cm)cm.setAttribute('aria-expanded','false');
}
function toggleDrawer(){
  const open=$('#sidebar').classList.toggle('open');
  $('#drawerBackdrop').hidden=!open;
  const cm=$('#cmdMenu');if(cm)cm.setAttribute('aria-expanded',String(open));
  if(open){const first=$('#sideNav .nav-item');if(first)first.focus()}
}

/* ---------- dashboard ---------- */
function dailyInfo(){
  const now=new Date();
  const key=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))>>>0;
  const target=17+(h%220);
  const saved=store.get('zibit_v2_daily',{date:'',done:false,streak:0});
  const y=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1);
  const yKey=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
  const alive=saved.done&&(saved.date===key||saved.date===yKey);
  return{key,target,done:saved.date===key&&saved.done,streak:alive?Math.max(0,Number(saved.streak)||0):0,saved};
}
function refreshHeroStatus(){
  const levelEl=$('#heroPlayerLevel');if(!levelEl)return;
  const pl=playerLevel(),pct=Math.floor(100*pl.current/pl.need);
  levelEl.textContent='LV.'+pl.level;
  const xpEl=$('#heroPlayerXP');if(xpEl)xpEl.textContent=`${pl.current}/${pl.need} XP`;
  const fill=$('#heroXpFill');if(fill)fill.style.width=pct+'%';
  const pctEl=$('#heroXpPct');if(pctEl)pctEl.textContent=pct+'%';
  const card=$('#heroLevelCard');if(card)card.setAttribute('aria-label',`Player level ${pl.level}, ${pl.current} of ${pl.need} XP. Open Levels.`);
  const d=dailyInfo();
  const streakEl=$('#heroStreakValue');if(streakEl)streakEl.textContent=lang==='tl'?`${d.streak} araw`:`${d.streak} ${d.streak===1?'day':'days'}`;
  const stateEl=$('#heroStreakState');if(stateEl)stateEl.textContent=d.done?(lang==='tl'?'Tapos ngayon':'Done today'):d.streak?(lang==='tl'?'Laruan ngayon':'Play today'):(lang==='tl'?'Simulan ngayon':'Start today');
  const pips=$('#heroStreakPips');if(pips)pips.innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<Math.min(7,d.streak)?'on':''}"></i>`).join('');
}
function renderDashboard(){
  const d=dailyInfo();
  const prog=progressData();
  const acc=prog.answered?Math.round(100*prog.correct/prog.answered)+'%':'—';
  const r=readings(pgPattern,pg.width);
  const tools=['levels','playground','number-lab','logic-lab','text-lab','challenges','learn','cheat-sheet','settings'];
  const refRows=Array.from({length:16},(_,n)=>`<tr><td>${n}</td><td>${n.toString(2).padStart(4,'0')}</td><td>${n.toString(8)}</td><td>${n.toString(16).toUpperCase()}</td></tr>`).join('');
  const contChunk=Math.min(8,pg.width);
  const contRows=Array.from({length:pg.width/contChunk},(_,row)=>{
    const high=pg.width-1-row*contChunk,low=high-contChunk+1;
    const nibbles=Array.from({length:contChunk/4},(_,n)=>{
      const bits=Array.from({length:4},(_,j)=>{
        const pos=high-n*4-j,on=((pgPattern>>BigInt(pos))&1n)===1n;
        return `<span class="cont-bit${on?' on':''}${pgSigned&&pos===pg.width-1?' sign':''}" aria-hidden="true">${on?1:0}</span>`;
      }).join('');
      return `<span class="continue-nibble" aria-hidden="true">${bits}</span>`;
    }).join('');
    return `<div class="continue-byte-row"><span class="continue-byte-label">bits ${high}–${low}</span><div class="continue-byte-bits">${nibbles}</div></div>`;
  }).join('');
  const contBinary=r.binaryGrouped.split(' ').map(g=>`<span>${g}</span>`).join('');
  const pl=playerLevel(),xpPct=Math.floor(100*pl.current/pl.need);
  const streakState=d.done?(lang==='tl'?'Tapos ngayon':'Done today'):d.streak?(lang==='tl'?'Laruan ngayon':'Play today'):(lang==='tl'?'Simulan ngayon':'Start today');
  $('#app').innerHTML=`
  <section class="hero home-hero">
    <div class="hero-copy">
      <div class="hero-kicker">${t('heroKicker')}</div>
      <h1>${t('heroTitle')}</h1>
      <p>${t('heroLead')}</p>
      <div class="hero-cta">
        <a class="btn primary" href="#playground?bits=8&value=${heroPattern.toString()}" id="heroOpen"><span>${t('openPg')}</span>${pxIcon('arrow-right')}</a>
      </div>
      <div class="hero-status" aria-label="${lang==='tl'?'Progress mo':'Your progress'}">
        <a class="hero-stat hero-stat-level" id="heroLevelCard" href="#levels" aria-label="Player level ${pl.level}, ${pl.current} of ${pl.need} XP. Open Levels.">
          <span class="hero-stat-icon"><img src="${SPRITE_STAR}" alt=""></span>
          <span class="hero-stat-copy"><small>PLAYER LEVEL</small><span class="hero-stat-line"><b id="heroPlayerLevel">LV.${pl.level}</b><span id="heroPlayerXP">${pl.current}/${pl.need} XP</span></span></span>
          <span class="hero-stat-foot"><span class="hero-xp-meter" aria-hidden="true"><i id="heroXpFill" style="width:${xpPct}%"></i></span><span id="heroXpPct">${xpPct}%</span></span>
        </a>
        <button type="button" class="hero-stat hero-stat-streak${d.done?' is-done':''}" id="heroStreakCard" aria-label="${lang==='tl'?'Daily streak':'Daily streak'}: ${d.streak}. ${streakState}.">
          <span class="hero-stat-icon hero-fire-icon">${pxIcon('fire')}</span>
          <span class="hero-stat-copy"><small>DAILY STREAK</small><span class="hero-stat-line"><b id="heroStreakValue">${lang==='tl'?`${d.streak} araw`:`${d.streak} ${d.streak===1?'day':'days'}`}</b><span id="heroStreakState">${streakState}</span></span></span>
          <span class="hero-stat-foot hero-streak-foot"><span class="hero-streak-pips" id="heroStreakPips" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i class="${i<Math.min(7,d.streak)?'on':''}"></i>`).join('')}</span><span>${d.done?'✓':'→'}</span></span>
        </button>
      </div>
    </div>
    <div class="sprite-stage home-console">
      <div class="stage-bar"><span class="stage-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="stage-name">${pxIcon('terminal')}<span>ZIBIT-01 · BIT CONSOLE</span></span><span class="stage-level" aria-label="Power"><span>PWR</span><span class="pwr-bars" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span></span></div>
      <div class="stage-scene">
        <span class="px-star s1"></span><span class="px-star s2"></span><span class="px-star s3"></span><span class="px-star s4"></span>
        <span class="zibi-wrap"><img class="zibi-img big" data-zibi src="${SPRITE_ZIBI_IDLE}" alt="Zibi, the Zibit pixel bit-bot"><span class="zibi-platform" aria-hidden="true"></span></span>
        <p class="speech"><span class="speech-name">Zibi</span><span class="speech-text">${lang==='tl'?'Pindutin mo ang bits — ako na bahala sa math.':'Tap the bits — I will handle the math.'}</span></p>
        <span class="stage-scan" aria-hidden="true"></span>
        <span class="stage-ground" aria-hidden="true"></span>
      </div>
      <div class="term-body"><div class="bench">
      <div class="bench-corners"><span class="corner-label">${t('msb')}</span><span class="bench-mid">${pxIcon('binary')}<span>${t('tapBit')}</span></span><span class="corner-label">${t('lsb')}</span></div>
      <div id="heroRegister">${registerHTML(heroPattern,8,false,'hero-bit',true)}</div>
      <div class="sum-line" id="heroSum">${sumLine(heroPattern,8,false)}</div>
      </div></div>
    </div>
  </section>

  ${levelMapHTML()}
  <div class="home-divider" aria-hidden="true"><span></span><i></i><i></i><i></i><span></span></div>
  <div class="dash-cols">
    <section class="dash-card" id="dailyCard">
      <div class="card-head"><span class="card-sprite"><img src="${SPRITE_STAR}" alt=""></span><div class="card-head-text"><h2><span class="idx">01</span>${t('daily')}</h2><p>${t('dailySub')}</p></div></div>
      ${d.done
        ?`<div class="daily-done">${pxIcon('check')}<span>${t('dailyDone')}</span></div>`
        :`<div class="daily-target"><span>${t('decimal')}</span><b>${d.target}</b><span class="daily-sep">·</span><span>hex</span><b>${d.target.toString(16).toUpperCase()}</b></div>
          <div class="bench daily-bench">
            <div id="dailyRegister">${registerHTML(dailyPattern,8,false,'daily-bit',true)}</div>
            <div class="sum-line" id="dailySum">${sumLine(dailyPattern,8,false)}</div>
          </div>`}
      <div class="streak">${pxIcon('fire')}<span>${d.streak} ${t('streak')}</span></div>
    </section>
    <section class="dash-card">
      <div class="card-head"><span class="card-sprite"><img src="${SPRITE_CHIP}" alt=""></span><div class="card-head-text"><h2><span class="idx">02</span>${t('continueT')}</h2><p>${t('continueSub')}</p></div></div>
      <div class="continue-canvas" role="img" aria-label="${T[lang].continueState(pg.width,r.binaryGrouped,pgSigned)} = ${pgSigned?r.signed:r.unsigned}">
        <div class="continue-canvas-bar"><span>${pxIcon('terminal')}<span>REGISTER</span></span><span class="continue-canvas-meta">${pg.width}-BIT · ${pgSigned?'SIGNED':'UNSIGNED'}</span></div>
        <div class="continue-register" data-width="${pg.width}">${contRows}</div>
        <div class="continue-canvas-foot">
          <div class="continue-foot-row"><span class="continue-foot-label">BIN</span><span class="continue-binary" data-width="${pg.width}">${contBinary}</span></div>
          <div class="continue-foot-row continue-decimal-row"><span class="continue-foot-label">DEC</span><span class="continue-equals"><span aria-hidden="true">=</span><b>${fmtNum(pgSigned?r.signed:r.unsigned)}</b><small>${t('decimal').toLowerCase()}</small></span></div>
        </div>
      </div>
      <div class="continue-link"><a class="btn" href="#playground"><span>${t('openPg')}</span>${pxIcon('arrow-right')}</a></div>
    </section>
    <section class="dash-card">
      <div class="card-head"><span class="card-sprite"><img src="${SPRITE_BOLT}" alt=""></span><div class="card-head-text"><h2><span class="idx">03</span>${t('progress')}</h2><p>${lang==='tl'?'XP, lessons at challenge stats mo.':'Your XP, lessons and challenge stats.'}</p></div></div>
      <div class="progress-body">
      <div class="progress-bars">
        <div class="progress-item">
          <div class="progress-item-head"><span class="p-label">${pxIcon('star')}<span>Player level</span></span>
          <span class="p-value big-num">LV.${playerLevel().level} · ${playerLevel().current}/${playerLevel().need} XP</span></div>
          <span class="meter xp-meter" role="img" aria-label="Player level ${playerLevel().level}, ${playerLevel().current} of ${playerLevel().need} XP"><i style="width:${Math.round(100*playerLevel().current/playerLevel().need)}%"></i></span>
        </div>
        <div class="progress-item">
          <div class="progress-item-head"><span class="p-label">${pxIcon('book-open')}<span>${t('lessonsDone')}</span></span>
          <span class="p-value big-num">${prog.lessons||0}/9</span></div>
          <span class="meter" role="img" aria-label="${prog.lessons||0} of 9 lessons completed"><i style="width:${Math.round(100*(prog.lessons||0)/9)}%"></i></span>
        </div>
      </div>
      <div class="progress-stats">
        <span class="progress-stat"><b>${prog.answered||0}</b><small>${t('challengesAnswered')}</small></span>
        <span class="progress-stat"><b>${acc}</b><small>${t('accuracy')}</small></span>
        <span class="progress-stat"><b>${prog.best||0}</b><small>${t('bestStreak')}</small></span>
      </div>
      </div>
    </section>
  </div>

  <div class="section-head home-head"><span class="idx-chip">04</span><h2>${t('tools')}</h2></div>
  <p class="section-sub">${t('toolsSub')}</p>
  <div class="tool-list">
    ${tools.map(id=>`<a class="tool ${LIVE_ROUTES.has(id)?'':'soon-tool'}" href="#${id}">
      <span class="t-icon"><img class="tool-sprite" src="${TOOL_SPRITE[id]}" alt=""></span>
      <span class="t-text"><h3>${t(ROUTE_KEY[id])}${LIVE_ROUTES.has(id)?'':`<span class="soon">${t('soon')}</span>`}</h3>
      <p>${t('toolDesc')[ROUTE_KEY[id]]}</p></span>
      <span class="t-arrow-wrap">${pxIcon('arrow-right',' t-arrow')}</span></a>`).join('')}
  </div>

  <div class="section-head home-head"><span class="idx-chip">05</span><h2>${t('quickRef')}</h2></div>
  <p class="section-sub">${t('quickRefSub')}</p>
  <div class="ref-scroll home-ref"><table class="ref">
    <thead><tr><th scope="col" aria-label="Decimal">DEC</th><th scope="col" aria-label="Binary">BIN</th><th scope="col" aria-label="Octal">OCT</th><th scope="col" aria-label="Hexadecimal">HEX</th></tr></thead>
    <tbody>${refRows}</tbody></table></div>

  <div class="section-head home-head about-head"><span class="idx-chip">06</span><h2>${lang==='tl'?'About / Built in the open':'About / Built in the open'}</h2></div>
  <p class="section-sub">${t('aboutSub')}</p>
  <section class="about-card">
    <span class="about-sprite"><img src="${SPRITE_ZIBI_WAVE}" alt=""></span>
    <div class="about-copy">
      <h3>${lang==='tl'?'Ginawa para sa CS students, bukas sa lahat.':'Built for CS students, open to everyone.'}</h3>
      <p>${lang==='tl'?'Ang Zibit ay open source. Kung nakatulong ito, mag-star sa GitHub; kung may bug o idea ka, mag-open ng issue o sumali sa discussion.':'Zibit is open source. If it helped you, star it on GitHub; if you found a bug or have an idea, open an issue or join the discussion.'}</p>
      <div class="about-actions">
        <a class="btn primary small" href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">${pxIcon('star')}<span>Star</span></a>
        <a class="btn small" href="https://github.com/MikeyMadeIt/zibit/issues/new" target="_blank" rel="noopener">${pxIcon('square-alert')}<span>${lang==='tl'?'Issue':'Report issue'}</span></a>
        <a class="btn small" href="https://github.com/MikeyMadeIt/zibit/discussions" target="_blank" rel="noopener">${pxIcon('sparkles')}<span>Discuss</span></a>
        <a class="btn small" href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">${pxIcon('github')}<span>GitHub</span></a>
      </div>
    </div>
  </section>`;
  icons();
  const streakCard=$('#heroStreakCard');
  if(streakCard)streakCard.addEventListener('click',()=>{const card=$('#dailyCard');if(card)card.scrollIntoView({behavior:'smooth',block:'center'})});
  bindRegister($('#heroRegister'),'hero-bit',pos=>{
    heroPattern^=(1n<<BigInt(pos));
    $('#heroRegister').innerHTML=registerHTML(heroPattern,8,false,'hero-bit',true);
    $('#heroSum').innerHTML=sumLine(heroPattern,8,false);
    $('#heroOpen').href=`#playground?bits=8&value=${heroPattern.toString()}`;
  });
  const dailyEl=$('#dailyRegister');
  if(dailyEl)bindRegister(dailyEl,'daily-bit',pos=>{
    dailyPattern^=(1n<<BigInt(pos));
    if(dailyPattern===BigInt(d.target)){
      const y=new Date(Date.now()-864e5);
      const yKey=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
      const streak=(d.saved.date===yKey&&d.saved.done)?(d.saved.streak||0)+1:1;
      store.set('zibit_v2_daily',{date:d.key,done:true,streak});
      renderDashboard();renderNav('dashboard');return;
    }
    dailyEl.innerHTML=registerHTML(dailyPattern,8,false,'daily-bit',true);
    $('#dailySum').innerHTML=sumLine(dailyPattern,8,false);
  });
}

/* ---------- playground ---------- */
function readingsHTML(){
  const r=readings(pgPattern,pg.width);
  const dec=pgSigned?r.signed:r.unsigned;
  const decNote=pgSigned?`unsigned ${r.unsigned}`:`signed ${r.signed}`;
  const item=(label,value,note='',count=false)=>`<button type="button" class="reading" data-copy="${value}" aria-label="${label}: ${value}. ${t('tapCopy')}">
    <span class="r-top"><span class="r-label">${label}</span><span class="r-copy" aria-hidden="true">${pxIcon('copy')}</span></span>
    <span class="r-value" ${count?'data-count-dec':''}>${count?fmtNum(value):value}</span>${note?`<span class="r-note">${note}</span>`:''}</button>`;
  return item(t('binary'),r.binaryGrouped)+item(t('decimal'),dec.toString(),decNote,true)+
         item(t('hex'),r.hex)+item(t('octal'),r.octal);
}
function pgRefresh(notice=''){
  const wrap=$('#pgRegister');if(!wrap)return;
  wrap.dataset.width=pg.width;
  wrap.innerHTML=registerHTML(pgPattern,pg.width,pgSigned,'pg-bit');
  const bw=$('#pgBenchWidth');if(bw)bw.textContent=pg.width+'-BIT';
  const dh=$('#decHint');if(dh){const rg=rangeFor(pg.width,pgSigned);dh.textContent=`${rg.min} … ${rg.max}`}
  const hh=$('#hexHint');if(hh)hh.textContent='0 … '+maskFor(pg.width).toString(16).toUpperCase();
  $('#pgSum').innerHTML=sumHTML(pgPattern,pg.width,pgSigned);
  $('#pgReadings').innerHTML=readingsHTML();
  const range=rangeFor(pg.width,pgSigned);
  $('#pgRange').textContent=`${t('range')}: ${range.min} … ${range.max}`;
  $('#signedLabel').textContent=pgSigned?t('signed'):t('unsigned');
  $('#signedSwitch').setAttribute('aria-checked',String(pgSigned));
  $$('#widthSeg button').forEach(b=>b.classList.toggle('active',Number(b.dataset.width)===pg.width));
  $('#signExplain').textContent=pgSigned?t('signNote'):t('unsignedNote');
  const st=$('#signedExplainTitle');if(st)st.textContent=pgSigned?t('signed'):t('unsigned');
  const r=readings(pgPattern,pg.width);
  const decInput=$('#decEntry'),hexInput=$('#hexEntry');
  if(document.activeElement!==decInput){decInput.value=(pgSigned?r.signed:r.unsigned).toString();decInput.closest('.field').classList.remove('invalid')}
  if(document.activeElement!==hexInput){hexInput.value=r.hex;hexInput.closest('.field').classList.remove('invalid')}
  const n=$('#pgNotice');
  n.innerHTML=notice?`${pxIcon('square-alert')}<span>${notice}</span>`:'';
  n.classList.toggle('show',!!notice);
  const es=$('#explainSum');if(es)es.innerHTML=sumHTML(pgPattern,pg.width,pgSigned);
  const onCount=pgPattern.toString(2).split('1').length-1;
  const eo=$('#explainOn');if(eo)eo.textContent=onCount;
  const et=$('#explainTotal');if(et)et.textContent=fmtNum(pgSigned?r.signed:r.unsigned);
  animatePgNumbers(Number(pgSigned?r.signed:r.unsigned));
  savePg();renderNav('playground');icons();
}
function renderPlayground(params){
  if(params){
    const bits=Number(params.get('bits')),value=params.get('value'),signed=params.get('signed');
    if([4,8,16,32].includes(bits))pg.width=bits;
    if(value!=null&&/^-?\d+$/.test(value)){try{pgPattern=toPattern(BigInt(value),pg.width)}catch(e){}}
    if(signed!=null)pgSigned=signed==='1';
  }
  $('#app').innerHTML=`
  <div class="page-head pg-head">
    <div class="pg-head-copy"><div class="kicker">Zibit · ${t('playgrounds')}</div>
    <h1>${t('pgTitle')}</h1><p>${t('pgSub')}</p></div>
    <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" data-zibi src="${SPRITE_ZIBI_IDLE}" alt="Zibi, the Zibit pixel bit-bot"></span>
  </div>
  <section class="pg-controls" aria-label="${lang==='tl'?'Mga control':'Playground controls'}">
    <div class="pg-controls-top">
      <div class="pg-ctl-group pg-width-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('binary')} ${t('width')}</span>
        <span class="pg-control-note">${lang==='tl'?'Ilang bits ang register':'How many bits the register holds'}</span></div>
        <div class="segmented pg-width-seg" id="widthSeg" role="group" aria-label="${t('width')}">
          ${[4,8,16,32].map(w=>`<button type="button" data-width="${w}">${w}<small>bit</small></button>`).join('')}
        </div>
      </div>
      <div class="pg-ctl-group pg-signed-group">
        <div class="pg-signed-copy"><span class="c-label pg-signed-label">${pxIcon('plus-minus')}<span id="signedLabel"></span></span>
        <span class="range-note" id="pgRange"></span></div>
        <button type="button" class="switch" id="signedSwitch" role="switch" aria-checked="false" aria-label="${t('signed')}"></button>
      </div>
    </div>
    <div class="pg-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${lang==='tl'?'Mabilisang galaw':'Quick moves'}</span></div>
        <div class="pg-actions">
          <button type="button" class="btn small" id="pgClear">${pxIcon('eraser')}<span>${t('clear')}</span></button>
          <button type="button" class="btn small" id="pgSetAll">${pxIcon('check')}<span>${t('setAll')}</span></button>
          <button type="button" class="btn small" id="pgRandom">${pxIcon('shuffle')}<span>${t('random')}</span></button>
          <button type="button" class="btn small" id="pgInvert">${pxIcon('refresh')}<span>${t('invert')}</span></button>
        </div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('terminal')} ${lang==='tl'?'Mag-type ng value':'Type a value'}</span>
        <span class="pg-control-note">${lang==='tl'?'Live — nag-a-update agad':'Live — updates instantly'}</span></div>
        <div class="entry-grid">
          <div class="field"><label for="decEntry">${t('enterDec')}</label>
            <span class="pg-input-wrap"><span class="pg-input-tag">DEC</span>
            <input id="decEntry" inputmode="numeric" autocomplete="off" spellcheck="false"></span>
            <span class="pg-field-hint" id="decHint"></span>
            <div class="error" id="decError"></div></div>
          <div class="field"><label for="hexEntry">${t('enterHex')}</label>
            <span class="pg-input-wrap"><span class="pg-input-tag">HEX</span>
            <input id="hexEntry" autocomplete="off" spellcheck="false" autocapitalize="characters"></span>
            <span class="pg-field-hint" id="hexHint"></span>
            <div class="error" id="hexError"></div></div>
        </div>
      </div>
    </div>
  </section>
  <section class="bench pg-bench">
    <div class="bench-corners"><span class="corner-label">${t('msb')}</span><span class="bench-mid">${pxIcon('terminal')} ${t('tapBit')}</span><span class="pg-bench-width" id="pgBenchWidth"></span><span class="corner-label">${t('lsb')}</span></div>
    <div id="pgRegister"></div>
    <div class="sum-line" id="pgSum" aria-live="polite"></div>
    <div class="notice" id="pgNotice" role="status"></div>
  </section>
  <section class="pg-readings-card">
    <div class="pg-card-head"><h2>${lang==='tl'?'Parehong value, apat na sulat':'One value, four ways'}</h2><span>${lang==='tl'?'Pindutin para i-copy':'Tap to copy'}</span></div>
    <div class="readings" id="pgReadings"></div>
  </section>
  <section class="explain pg-explain">
    <div class="pg-explain-card how-read">
      <div class="pg-explain-head"><span class="pg-explain-icon">${pxIcon('book-open')}</span><div><h2>${t('howRead')}</h2><p>${lang==='tl'?'Tatlong hakbang lang — sundan ang mga bukas na bit.':'Three small steps — follow the bits that are on.'}</p></div></div>
      <ol class="read-steps">
        <li><span class="step-num">1</span><div><b>${lang==='tl'?'Hanapin ang mga 1':'Find the 1s'}</b><p>${lang==='tl'?'Sila lang ang binibilang.':'Only ON bits count.'} <strong><span id="explainOn">0</span> ${lang==='tl'?'bukas ngayon':'on right now'}</strong>.</p></div></li>
        <li><span class="step-num">2</span><div><b>${lang==='tl'?'Tingnan ang place value':'Check each place value'}</b><p>${lang==='tl'?'Ang numero sa ilalim ng bit ang halaga niya.':'The number under a bit is what that bit is worth.'}</p></div></li>
        <li><span class="step-num">3</span><div><b>${lang==='tl'?'Pagsamahin sila':'Add them together'}</b><p>${lang==='tl'?'Ang kabuuan ang decimal value:':'The total is the decimal value:'} <strong id="explainTotal">0</strong>.</p></div></li>
      </ol>
      <div class="explain-sum" id="explainSum"></div>
    </div>
    <div class="pg-explain-card signed-read">
      <div class="pg-explain-head"><span class="pg-explain-icon amber">${pxIcon('plus-minus')}</span><div><h2 id="signedExplainTitle"></h2><p id="signExplain"></p></div></div>
    </div>
  </section>`;
  icons();
  bindRegister($('#pgRegister'),'pg-bit',pos=>{
    pgPattern^=(1n<<BigInt(pos));pgRefresh();
  });
  $('#widthSeg').addEventListener('click',e=>{
    const b=e.target.closest('[data-width]');if(!b)return;
    const newWidth=Number(b.dataset.width);if(newWidth===pg.width)return;
    const value=pgSigned?signedFromPattern(pgPattern,pg.width):pgPattern;
    const range=rangeFor(newWidth,pgSigned);
    const fits=value>=range.min&&value<=range.max;
    pg.width=newWidth;
    pgPattern=toPattern(value,newWidth);
    pgRefresh(fits?'':t('truncated'));
  });
  $('#signedSwitch').addEventListener('click',()=>{
    pgSigned=!pgSigned;pgRefresh();
  });
  $('#pgClear').addEventListener('click',()=>{pgPattern=0n;pgRefresh()});
  $('#pgSetAll').addEventListener('click',()=>{pgPattern=maskFor(pg.width);pgRefresh()});
  $('#pgInvert').addEventListener('click',()=>{pgPattern=(~pgPattern)&maskFor(pg.width);pgRefresh()});
  $('#pgRandom').addEventListener('click',()=>{
    const buf=new Uint32Array(1);crypto.getRandomValues(buf);
    pgPattern=toPattern(BigInt(buf[0]),pg.width);pgRefresh();
  });
  $('#pgReadings').addEventListener('click',e=>{
    const b=e.target.closest('[data-copy]');if(b)copyText(b.dataset.copy.replace(/\s/g,''));
  });
  const entry=(inputId,errorId,base)=>{
    const input=$(inputId),error=$(errorId);
    input.addEventListener('input',()=>{
      const res=parseEntry(input.value,pg.width,pgSigned,base);
      const field=input.closest('.field');
      if(res.ok){field.classList.remove('invalid');pgPattern=res.pattern;pgRefresh();
      }else{
        const range=rangeFor(pg.width,pgSigned);
        error.textContent=res.error==='empty'?t('errEmpty')
          :res.error==='range'?`${t('errRange')} ${base===16?'0 … '+maskFor(pg.width).toString(16).toUpperCase():range.min+' … '+range.max}`
          :t('errDigits');
        field.classList.add('invalid');
      }
    });
  };
  entry('#decEntry','#decError',10);
  entry('#hexEntry','#hexError',16);
  pgRefresh();
}

/* ---------- shared v15 helpers ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ri=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const binStr=(n,w=8)=>(n>>>0).toString(2).padStart(w,'0').slice(-w);
const group4=s=>s.replace(/\B(?=(.{4})+(?!.))/g,' ');
let settings=store.get('zibit_v2_settings',{sound:true,motion:'full'});
if(!settings||typeof settings!=='object'||Array.isArray(settings))settings={sound:true,motion:'full'};
if(!['full','reduced','off'].includes(settings.motion))settings.motion='full';
function applySettings(){document.body.dataset.motion=settings.motion;store.set('zibit_v2_settings',settings)}
function startZibiAnimation(){
  /* natural rhythm: long idle, quick blink, occasional wave/happy */
  const seq=[[SPRITE_ZIBI_IDLE,1500],[SPRITE_ZIBI_BLINK,170],[SPRITE_ZIBI_IDLE,1100],
    [SPRITE_ZIBI_BLINK,170],[SPRITE_ZIBI_IDLE,900],[SPRITE_ZIBI_WAVE,750],
    [SPRITE_ZIBI_IDLE,1300],[SPRITE_ZIBI_HAPPY,750]];
  let i=0;
  const step=()=>{
    const [src,ms]=seq[i%seq.length];i++;
    if(settings.motion==='full'&&!document.hidden)
      $$('img[data-zibi]').forEach(el=>{if(el.dataset.pose!=='celebrate'&&el.src!==src)el.src=src});
    setTimeout(step,document.hidden?1200:ms);
  };
  setTimeout(step,900);
}
function pageHead(kicker,title,sub,sprite=SPRITE_ZIBI_IDLE,actions=''){
  return `<div class="page-head pg-head v39-head"><div class="pg-head-copy"><div class="kicker">${kicker}</div><h1>${title}</h1><p>${sub}</p>${actions}</div>
  <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" src="${sprite}" alt=""></span></div>`;
}
function canvasDivider(label){
  return `<div class="levels-divider v39-divider" aria-hidden="true"><span></span><i></i><em>${pxIcon('terminal')} ${label}</em><i></i><span></span></div>`;
}
function infoCells(cells,className=''){
  return `<div class="level-hud-cells v39-info ${className}">${cells.map(([icon,label,val,cls=''])=>`
    <div class="hud-cell ${cls}"><span class="hud-cell-top">${pxIcon(icon)}<small>${label}</small></span><b>${val}</b></div>`).join('')}</div>`;
}
function progressBar(pct,label=''){
  const safe=Math.max(0,Math.min(100,Math.round(pct)||0));
  return `<div class="v39-progress" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${safe}"><span style="width:${safe}%"></span></div>`;
}
function segHTML(id,items,active){
  return `<div class="segmented wrap-seg" id="${id}" role="group">${items.map(([v,l])=>`<button type="button" data-v="${v}" class="${String(v)===String(active)?'active':''}">${l}</button>`).join('')}</div>`;
}
function bindSeg(id,fn){const el=document.getElementById(id);if(el)el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;[...el.children].forEach(x=>x.classList.toggle('active',x===b));sfx('flip');fn(b.dataset.v)})}
function progressData(){
  const old=store.get('zibit_progress',{});
  const p=store.get('zibit_v2_progress',{lessonsDone:[],answered:old.played||0,correct:old.correct||0,best:old.best||0});
  if(!p||typeof p!=='object'||Array.isArray(p))p={lessonsDone:[],answered:0,correct:0,best:0};
  const KNOWN=['number-systems','binary','bin-to-dec','dec-to-hex','arithmetic','signed','twos','bitwise','ascii'];
  p.lessonsDone=Array.isArray(p.lessonsDone)?[...new Set(p.lessonsDone.filter(id=>KNOWN.includes(id)))]:[];
  p.answered=Math.max(0,Number(p.answered)||0);
  p.correct=Math.min(p.answered,Math.max(0,Number(p.correct)||0));
  p.best=Math.max(0,Number(p.best)||0);
  p.lessons=p.lessonsDone.length;return p;
}
function saveProgress(p){p.lessons=(p.lessonsDone||[]).length;store.set('zibit_v2_progress',p)}
function recordAnswer(ok,streak=0){
  const p=progressData();p.answered=(p.answered||0)+1;if(ok)p.correct=(p.correct||0)+1;
  p.best=Math.max(p.best||0,streak);saveProgress(p);
}

/* ---------- Number Lab ---------- */
function renderNumberLab(params){
  const tl=lang==='tl';
  const saved=store.get('zibit_v2_numberlab',{});
  const prefs=(saved&&typeof saved==='object'&&!Array.isArray(saved))?saved:{};
  let tab=(params&&params.get('tab'))||prefs.tab||'convert';
  if(!['convert','arith','twos'].includes(tab))tab='convert';
  const savePrefs=()=>store.set('zibit_v2_numberlab',prefs);
  const baseTag={2:'BIN',8:'OCT',10:'DEC',16:'HEX'};
  const baseSym={2:'01',8:'0–7',10:'0–9',16:'0–F'};
  const reading=(label,value,note,copy,cls='')=>`<button type="button" class="reading ${cls}" data-copy="${esc(copy)}" aria-label="${esc(label)}: ${esc(copy)}. ${t('tapCopy')}">
    <span class="r-top"><span class="r-label">${label}</span><span class="r-copy" aria-hidden="true">${pxIcon('copy')}</span></span>
    <span class="r-value">${esc(value)}</span>${note?`<span class="r-note">${note}</span>`:''}</button>`;
  const stepCards=steps=>steps.map((s,i)=>`<div class="step-card number-step"><span class="step-n">${i+1}</span><div><h3>${esc(s.label)}</h3>${s.lines.map(l=>`<p class="mono-line">${esc(l)}</p>`).join('')}</div></div>`).join('');
  const segCells=(id,items,active,cls)=>`<div class="segmented ${cls}" id="${id}" role="group">${items.map(([v,b,small])=>`
    <button type="button" data-v="${v}" class="${String(v)===String(active)?'active':''}" aria-pressed="${String(v)===String(active)}"><b>${b}</b><small>${small}</small></button>`).join('')}</div>`;
  const widthSeg=(id,width)=>`<div class="segmented pg-width-seg number-width-seg" id="${id}" role="group" aria-label="${t('width')}">
    ${[4,8,16,32].map(w=>`<button type="button" data-v="${w}" class="${w===width?'active':''}" aria-pressed="${w===width}">${w}<small>bit</small></button>`).join('')}</div>`;
  const syncSeg=(id,val)=>{const el=document.getElementById(id);if(el)[...el.children].forEach(b=>{const on=String(b.dataset.v)===String(val);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})};

  $('#app').innerHTML=`
  <div class="page-head pg-head number-head">
    <div class="pg-head-copy"><div class="kicker">Zibit · ${t('playgrounds')}</div>
    <h1>${t('numberLab')}</h1><p>${tl?'Iisang value, maraming sulat. Mag-convert ng number system, panoorin ang carry at borrow bawat column, at makita kung paano iniimbak ang negative numbers.':'One value, many writings. Convert any number system, watch carries and borrows column by column, and see how negative numbers are stored.'}</p></div>
    <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" src="${SPRITE_CALC}" alt=""></span>
  </div>
  <section class="pg-controls number-controls" aria-label="${tl?'Mga control ng Number Lab':'Number Lab controls'}">
    <div class="pg-ctl-group">
      <div class="pg-control-head"><span class="c-label">${pxIcon('calculator')} ${tl?'Tool':'Tool'}</span>
      <span class="pg-control-note">${tl?'Convert, kwentahin, o i-encode ang negative':'Convert, compute, or encode negatives'}</span></div>
      ${segCells('nlTabs',[['convert','2→16',tl?'I-CONVERT':'CONVERT'],['arith','+ −',tl?'ADD / SUB':'ADD / SUB'],['twos','±',"TWO'S COMP"]],tab,'number-mode-seg')}
    </div>
    <div id="nlControls"></div>
  </section>
  ${canvasDivider('NUMBER CANVAS')}
  <section class="bench pg-bench number-bench">
    <div class="bench-corners"><span class="corner-label" id="nlCornerL"></span><span class="bench-mid">${pxIcon('terminal')} <span id="nlBenchMid"></span></span><span class="pg-bench-width" id="nlBadge"></span><span class="corner-label" id="nlCornerR"></span></div>
    <div class="quest-box number-rule-box"><span class="quest-label">${pxIcon('star')} RULE</span><span class="quest-goal" id="nlRule"></span></div>
    <div id="nlInfo"></div>
    <div id="nlCanvas"></div>
    <div class="quest-box number-note-box" id="nlNoteBox" hidden><span class="quest-label" id="nlNoteLabel"></span><span class="quest-goal" id="nlNote" role="status"></span></div>
  </section>
  <div class="logic-bottom2 number-bottom">
    <section class="logic-card">
      <div class="pg-card-head"><h2 id="nlStepsTitle"></h2><span id="nlStepsNote"></span></div>
      <div id="nlSteps"></div>
    </section>
    <section class="logic-card">
      <div class="pg-card-head"><h2>Readings</h2><span>${tl?'Pindutin para i-copy':'Tap to copy'}</span></div>
      <div class="readings logic-readings number-readings" id="nlReadings"></div>
    </section>
  </div>`;
  icons();
  $('#nlReadings').addEventListener('click',e=>{
    const b=e.target.closest('[data-copy]');if(b)copyText(b.dataset.copy);
  });
  const setBench=(l,mid,badge,r,rule)=>{
    $('#nlCornerL').textContent=l;$('#nlBenchMid').textContent=mid;
    $('#nlBadge').textContent=badge;$('#nlCornerR').textContent=r;
    $('#nlRule').innerHTML=rule;
  };
  const setNote=(label,html)=>{
    const box=$('#nlNoteBox');
    if(!html){box.hidden=true;return}
    box.hidden=false;
    $('#nlNoteLabel').innerHTML=label;$('#nlNote').innerHTML=html;
  };
  const emptyState=msg=>`<p class="text-empty">${esc(msg)}</p>`;

  function drawConvert(){
    let from=Number((params&&params.get('from'))||prefs.from)||2;
    let to=Number((params&&params.get('to'))||prefs.to)||16;
    if(!BASES.includes(from))from=2;if(!BASES.includes(to))to=16;
    let value=(params&&params.get('value'))||prefs.value||'101101';
    const examples=[['101101',2,16],['777',8,16],['2D',16,8],['97',10,2]];
    $('#nlControls').innerHTML=`
    <div class="pg-controls-bottom number-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('binary')} ${tl?'Mula sa':'From'}</span>
        <span class="pg-control-note">${tl?'Base ng numero mo':'Base of your number'}</span></div>
        ${segCells('fromSeg',BASES.map(b=>[b,baseSym[b],BASE_NAME[b].toUpperCase()]),from,'number-base-seg')}
        <button type="button" class="btn small number-swap" id="swapBase">${pxIcon('shuffle')}<span>${tl?'Pagpalitin':'Swap bases'}</span></button>
        <div class="pg-control-head number-to-head"><span class="c-label">${pxIcon('arrow-right')} ${tl?'Papunta sa':'To'}</span>
        <span class="pg-control-note">${tl?'Base ng sagot':'Base of the answer'}</span></div>
        ${segCells('toSeg',BASES.map(b=>[b,baseSym[b],BASE_NAME[b].toUpperCase()]),to,'number-base-seg')}
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('terminal')} ${tl?'Numero mo':'Your number'}</span>
        <span class="pg-control-note">${tl?'Live — nag-a-update agad':'Live — updates instantly'}</span></div>
        <div class="field number-field"><label for="convInput" id="convLabel"></label>
          <span class="pg-input-wrap"><span class="pg-input-tag" id="convTag"></span>
          <input id="convInput" value="${esc(value)}" maxlength="48" autocomplete="off" spellcheck="false" autocapitalize="characters"></span>
          <span class="pg-field-hint" id="convHint"></span>
          <div class="error" id="convError" role="alert"></div></div>
        <div class="pg-control-head number-quick-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang halimbawa':'Quick examples'}</span></div>
        <div class="number-moves">
          ${examples.map(([v,f,t2])=>`<button type="button" class="btn small number-move" data-ex="${v}|${f}|${t2}"><span>${v} · ${baseTag[f]}→${baseTag[t2]}</span></button>`).join('')}
        </div>
      </div>
    </div>`;
    icons();
    const methodFor=()=>{
      if(from===to)return['SAME',tl?'<b>Parehong base.</b> Walang kailangang baguhin — pareho ang digits.':'<b>Same base.</b> Nothing to change — the digits stay as they are.'];
      if(to===10)return['PLACE',tl?'<b>Place value ang bawat digit.</b> I-multiply ang bawat digit sa power ng base niya, tapos pagsamahin.':'<b>Every digit has a place value.</b> Multiply each digit by its power of the base, then add them up.'];
      if(from===10)return['DIVIDE',tl?`<b>Paulit-ulit na division sa ${to}.</b> Ang mga remainder, basahin mula baba pataas, ang sagot.`:`<b>Repeated division by ${to}.</b> The remainders, read bottom-up, are the answer.`];
      if(from===2&&to===16)return['GROUP 4',tl?'<b>Isang hex digit = 4 bits.</b> I-grupo ang bits ng apat mula sa kanan.':'<b>One hex digit = 4 bits.</b> Group the bits by four from the right.'];
      if(from===2&&to===8)return['GROUP 3',tl?'<b>Isang octal digit = 3 bits.</b> I-grupo ang bits ng tatlo mula sa kanan.':'<b>One octal digit = 3 bits.</b> Group the bits by three from the right.'];
      if(from===16&&to===2)return['EXPAND 4',tl?'<b>Isang hex digit = 4 bits.</b> Palawakin ang bawat digit sa eksaktong apat na bit.':'<b>One hex digit = 4 bits.</b> Expand each digit into exactly four bits.'];
      if(from===8&&to===2)return['EXPAND 3',tl?'<b>Isang octal digit = 3 bits.</b> Palawakin ang bawat digit sa eksaktong tatlong bit.':'<b>One octal digit = 3 bits.</b> Expand each digit into exactly three bits.'];
      return['VIA BIN',tl?'<b>Dumaan sa binary.</b> Palawakin muna sa bits, tapos i-grupo ulit para sa bagong base.':'<b>Go through binary.</b> Expand into bits first, then regroup for the new base.'];
    };
    const digitTiles=(str,base,cls)=>{
      const clean=str.replace(/[\s_]/g,'');
      const size=base===2?4:base===8?3:0;
      let groups=[clean];
      if(size&&clean.length>size){
        groups=[];let rest=clean;
        while(rest.length>size){groups.unshift(rest.slice(-size));rest=rest.slice(0,-size)}
        groups.unshift(rest);
      }
      return `<span class="number-digit-groups">${groups.map(g=>`<span class="number-digit-group">${[...g].map(d=>`<span class="number-digit ${cls}">${esc(d)}</span>`).join('')}</span>`).join('')}</span>`;
    };
    const update=()=>{
      value=$('#convInput').value;
      prefs.tab='convert';prefs.from=from;prefs.to=to;prefs.value=value;savePrefs();
      $('#convLabel').textContent=`${BASE_NAME[from]} ${tl?'na numero':'number'}`;
      $('#convTag').textContent=baseTag[from];
      $('#convHint').textContent=from===2?(tl?'0 at 1 lang':'Only 0 and 1')
        :from===8?(tl?'Digits 0–7 lang':'Digits 0–7 only')
        :from===10?(tl?'Digits 0–9 lang':'Digits 0–9 only')
        :(tl?'0–9 at A–F':'0–9 and A–F');
      const [method,rule]=methodFor();
      setBench(baseTag[from],tl?'parehong value, bagong digits':'same value, new digits',`${from} → ${to}`,baseTag[to],rule);
      $('#nlStepsTitle').textContent=tl?'Hakbang-hakbang':'Step by step';
      $('#nlStepsNote').textContent=`${BASE_NAME[from]} → ${BASE_NAME[to]}`;
      const res=convertAll(value,from),field=$('#convInput').closest('.field');
      if(!res.ok){
        field.classList.add('invalid');
        const msg=res.error==='empty'?(tl?'Mag-type muna ng numero.':'Type a number first.')
          :(tl?`Ang "${res.error}" ay hindi valid na ${BASE_NAME[from]} digit.`:`"${res.error}" is not a valid ${BASE_NAME[from]} digit.`);
        $('#convError').textContent=msg;
        $('#nlInfo').innerHTML=infoCells([
          ['binary',tl?'MULA':'FROM',baseTag[from]],['arrow-right',tl?'PAPUNTA':'TO',baseTag[to]],
          ['terminal','DIGITS',0],['book-open',tl?'PARAAN':'METHOD',method]]);
        $('#nlCanvas').innerHTML=emptyState(msg);
        setNote('', '');
        $('#nlSteps').innerHTML=emptyState(tl?'Ayusin muna ang numero sa itaas.':'Fix the number above first.');
        $('#nlReadings').innerHTML=emptyState(tl?'Wala pang ma-convert.':'Nothing to convert yet.');
        icons();return;
      }
      field.classList.remove('invalid');
      const answer=res[to];
      $('#nlInfo').innerHTML=infoCells([
        ['binary',tl?'MULA':'FROM',baseTag[from]],['arrow-right',tl?'PAPUNTA':'TO',baseTag[to]],
        ['terminal','DIGITS',res.clean.length],['book-open',tl?'PARAAN':'METHOD',method]]);
      $('#nlCanvas').innerHTML=`
        <div class="number-convert-visual">
          <div class="number-visual-row"><span class="logic-row-tag">${baseTag[from]}</span>${digitTiles(res.clean,from,'')}</div>
          <div class="logic-op-divider"><span></span><em>${BASE_NAME[from]} → ${BASE_NAME[to]}</em><span></span></div>
          <div class="number-visual-row is-out"><span class="logic-row-tag">${baseTag[to]}</span>${digitTiles(answer,to,'is-out')}</div>
        </div>`;
      setNote(`${pxIcon('check')} ${tl?'SAGOT':'ANSWER'}`,
        `<b>${esc(res.clean)}</b> ${BASE_NAME[from]} = <b>${esc(to===2?group4(answer):answer)}</b> ${BASE_NAME[to]}${from!==10&&to!==10?` = <b>${esc(res[10])}</b> Decimal`:''}.`);
      $('#nlSteps').innerHTML=stepCards(conversionSteps(value,from,to));
      $('#nlReadings').innerHTML=BASES.map(b=>reading(
        BASE_NAME[b].toUpperCase()+(b===to?' · '+(tl?'SAGOT':'ANSWER'):''),
        b===2?group4(res[b]):res[b],
        b===10?(tl?'Ang value mismo':'The value itself'):`Base ${b}`,
        res[b],b===to?'is-target':'')).join('');
      icons();
    };
    bindSeg('fromSeg',v=>{from=Number(v);syncSeg('fromSeg',from);update()});
    bindSeg('toSeg',v=>{to=Number(v);syncSeg('toSeg',to);update()});
    $('#convInput').addEventListener('input',update);
    $('#swapBase').addEventListener('click',()=>{
      const current=convertAll($('#convInput').value,from);
      [from,to]=[to,from];
      if(current.ok)$('#convInput').value=current[from];
      syncSeg('fromSeg',from);syncSeg('toSeg',to);update();sfx('flip');
    });
    $$('#nlControls [data-ex]').forEach(b=>b.addEventListener('click',()=>{
      const[v,f,t2]=b.dataset.ex.split('|');from=+f;to=+t2;$('#convInput').value=v;
      syncSeg('fromSeg',from);syncSeg('toSeg',to);update();sfx('coin');
    }));
    update();
  }

  function drawArith(){
    let op=prefs.op==='sub'?'sub':'add';
    let width=[4,8,16,32].includes(prefs.arithWidth)?prefs.arithWidth:8;
    let step=0; // always start at the rightmost column; ignore any saved completed step
    const maxFor=w=>(1n<<BigInt(w))-1n;
    let aRaw=String(prefs.a??'45'),bRaw=String(prefs.b??'27');
    $('#nlControls').innerHTML=`
    <div class="pg-controls-bottom number-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('plus-minus')} ${tl?'Operation':'Operation'}</span>
        <span class="pg-control-note">${tl?'Bawat column, kanan pakaliwa':'Column by column, right to left'}</span></div>
        ${segCells('opSeg',[['add','+',tl?'ADDITION':'ADDITION'],['sub','−',tl?'SUBTRACTION':'SUBTRACTION']],op,'number-op-seg')}
        <div class="pg-control-head number-to-head"><span class="c-label">${pxIcon('binary')} ${t('width')}</span>
        <span class="pg-control-note">${tl?'Ilang bits bawat numero':'How many bits per number'}</span></div>
        ${widthSeg('arithW',width)}
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('terminal')} ${tl?'Mga numero (decimal)':'Numbers (decimal)'}</span>
        <span class="pg-control-note" id="arithRangeNote"></span></div>
        <div class="entry-grid number-entry-grid">
          <div class="field"><label for="arithA">A</label>
            <span class="pg-input-wrap"><span class="pg-input-tag">DEC</span>
            <input id="arithA" value="${esc(aRaw)}" inputmode="numeric" autocomplete="off" spellcheck="false"></span>
            <div class="error" id="arithAError" role="alert"></div></div>
          <div class="field"><label for="arithB">B</label>
            <span class="pg-input-wrap"><span class="pg-input-tag">DEC</span>
            <input id="arithB" value="${esc(bRaw)}" inputmode="numeric" autocomplete="off" spellcheck="false"></span>
            <div class="error" id="arithBError" role="alert"></div></div>
        </div>
        <div class="number-moves number-arith-moves">
          <button type="button" class="btn small number-move" id="arithRandom">${pxIcon('shuffle')}<span>${t('random')}</span></button>
          <button type="button" class="btn small number-move" id="arithSwap">${pxIcon('refresh')}<span>${tl?'Pagpalitin A/B':'Swap A/B'}</span></button>
        </div>
      </div>
    </div>`;
    icons();
    const parseVal=(raw)=>{
      const s=String(raw).trim();
      if(!/^\d+$/.test(s))return{ok:false};
      const v=BigInt(s);
      return v<=maxFor(width)?{ok:true,value:v}:{ok:false};
    };
    const update=()=>{
      aRaw=$('#arithA').value;bRaw=$('#arithB').value;
      prefs.tab='arith';prefs.op=op;prefs.arithWidth=width;prefs.a=aRaw;prefs.b=bRaw;prefs.arithStep=step;savePrefs();
      $('#arithRangeNote').textContent=`0 … ${fmtNum(maxFor(width))}`;
      const pa=parseVal(aRaw),pb=parseVal(bRaw);
      const fa=$('#arithA').closest('.field'),fb=$('#arithB').closest('.field');
      fa.classList.toggle('invalid',!pa.ok);fb.classList.toggle('invalid',!pb.ok);
      const errMsg=tl?`Buong numero mula 0 hanggang ${fmtNum(maxFor(width))}.`:`Whole number from 0 to ${fmtNum(maxFor(width))}.`;
      $('#arithAError').textContent=pa.ok?'':errMsg;
      $('#arithBError').textContent=pb.ok?'':errMsg;
      setBench('A '+(op==='add'?'+':'−')+' B',tl?'kanan pakaliwa':'right to left',width+'-BIT','OUT',
        op==='add'
          ?(tl?'<b>Kapag 1 + 1, isulat ang 0 at mag-carry ng 1</b> sa susunod na column sa kaliwa.':'<b>When 1 + 1, write 0 and carry 1</b> into the next column on the left.')
          :(tl?'<b>Kapag kulang ang bit, humiram ng 1</b> sa kaliwa — nagiging 2 ang column na ito.':'<b>When the bit is too small, borrow 1</b> from the left — this column becomes worth 2.'));
      $('#nlStepsTitle').textContent=tl?'Bawat column':'Column by column';
      $('#nlStepsNote').textContent=op==='add'?'carry':'borrow';
      if(!pa.ok||!pb.ok){
        $('#nlInfo').innerHTML=infoCells([
          ['plus-minus','OP',op==='add'?'ADD':'SUB'],['binary',t('width').toUpperCase(),width+'-BIT'],
          ['terminal','STEP','—'],['zap',op==='add'?'CARRY':'BORROW','—']]);
        $('#nlCanvas').innerHTML=emptyState(errMsg);
        setNote('','');
        $('#nlSteps').innerHTML=emptyState(tl?'Ayusin muna ang A at B sa itaas.':'Fix A and B above first.');
        $('#nlReadings').innerHTML=emptyState(tl?'Wala pang resulta.':'No result yet.');
        icons();return;
      }
      const A=pa.value,B=pb.value;
      const aBits=A.toString(2).padStart(width,'0').split('').map(Number);
      const bBits=B.toString(2).padStart(width,'0').split('').map(Number);
      const result=Array(width).fill(0),flag=Array(width).fill(0),notes=[];
      if(op==='add'){
        let carry=0;
        for(let i=width-1;i>=0;i--){
          const pos=width-1-i,total=aBits[i]+bBits[i]+carry;
          result[i]=total%2;flag[i]=total>1?1:0;
          notes[pos]=tl
            ?`Column ${pos}: ${aBits[i]} + ${bBits[i]}${carry?' + carry 1':''} = ${total} — isulat ang ${result[i]}${flag[i]?', mag-carry ng 1 pakaliwa':''}.`
            :`Column ${pos}: ${aBits[i]} + ${bBits[i]}${carry?' + carry 1':''} = ${total} — write ${result[i]}${flag[i]?', carry 1 left':''}.`;
          carry=flag[i];
        }
      }else{
        let borrow=0;
        for(let i=width-1;i>=0;i--){
          const pos=width-1-i,top=aBits[i]-borrow;
          if(top<bBits[i]){
            result[i]=top+2-bBits[i];flag[i]=1;
            notes[pos]=tl
              ?`Column ${pos}: ${aBits[i]}${borrow?' − borrow 1':''} ay kulang para sa ${bBits[i]} — humiram, kaya ${top+2} − ${bBits[i]} = ${result[i]}.`
              :`Column ${pos}: ${aBits[i]}${borrow?' − borrow 1':''} is too small for ${bBits[i]} — borrow, so ${top+2} − ${bBits[i]} = ${result[i]}.`;
            borrow=1;
          }else{
            result[i]=top-bBits[i];flag[i]=0;
            notes[pos]=tl
              ?`Column ${pos}: ${aBits[i]}${borrow?' − borrow 1':''} − ${bBits[i]} = ${result[i]}.`
              :`Column ${pos}: ${aBits[i]}${borrow?' − borrow 1':''} − ${bBits[i]} = ${result[i]}.`;
            borrow=0;
          }
        }
      }
      const shown=Math.max(0,Math.min(width,step));
      const pattern=BigInt('0b'+result.join(''));
      const dec=pattern,signed=signedFromPattern(pattern,width);
      const flagOut=flag[0];
      $('#nlInfo').innerHTML=infoCells([
        ['plus-minus','OP',op==='add'?'ADD':'SUB'],['binary',t('width').toUpperCase(),width+'-BIT'],
        ['terminal','STEP',shown+'/'+width],['zap',(op==='add'?'CARRY':'BORROW')+' OUT',flagOut]]);
      const byteRows=[];
      for(let hi=width-1;hi>=0;hi-=8){
        const lo=Math.max(0,hi-7);
        const idx=[];for(let pos=hi;pos>=lo;pos--)idx.push(width-1-pos);
        const row=(label,arr,cls,hideUnsolved)=>{
          const cells=idx.map(i=>{
            const pos=width-1-i,solved=pos<shown,current=pos===Math.max(0,shown-1);
            const val=hideUnsolved&&!solved?'·':arr[i];
            return `<span class="number-arith-cell ${solved?'is-solved':''} ${current?'is-current':''} ${arr[i]===1&&(!hideUnsolved||solved)?'is-on':''}">${val}</span>`;
          }).join('');
          return `<div class="number-arith-row ${cls}"><span class="number-arith-label">${label}</span><span class="number-arith-cells" style="--cols:${idx.length}">${cells}</span></div>`;
        };
        byteRows.push(`<div class="number-arith-byte">
          ${width>8?`<span class="logic-byte-label">bits ${hi}–${lo}</span>`:''}
          ${row(op==='add'?'CARRY':'BORROW',flag,'is-flag',true)}
          ${row('A',aBits,'',false)}
          ${row((op==='add'?'+ B':'− B'),bBits,'',false)}
          <div class="number-arith-line"></div>
          ${row('OUT',result,'is-out',true)}
        </div>`);
      }
      $('#nlCanvas').innerHTML=`
        <div class="number-arith-stage">${byteRows.join('')}</div>
        ${progressBar(width?shown/width*100:0,tl?'Mga column na tapos':'Columns solved')}
        <div class="number-step-actions">
          <button type="button" class="btn number-step-btn" id="arithPrev" ${shown===0?'disabled':''}><span>← ${tl?'Balik':'Back'}</span></button>
          <button type="button" class="btn primary number-step-btn" id="arithNext" ${shown>=width?'disabled':''}>${pxIcon('play')}<span>${shown===0?(tl?'Simulan':'Start'):(tl?'Susunod na column':'Next column')}</span></button>
          <button type="button" class="btn number-step-wide" id="arithAll">${pxIcon('check')}<span>${tl?'Ipakita lahat':'Show all'}</span></button>
        </div>`;
      const note=shown===0
        ?(tl?'Pindutin ang Start — sinosolve ang columns mula kanan pakaliwa.':'Press Start — columns solve from right to left.')
        :notes[shown-1];
      const wrapNote=shown>=width&&flagOut
        ?(op==='add'
          ?(tl?' May carry palabas ng register — overflow ito sa fixed width.':' A carry left the register — that is overflow in fixed width.')
          :(tl?' May borrow palabas — nag-wrap ang resulta, two’s complement negative territory.':' A borrow left the register — the result wraps, two’s complement negative territory.'))
        :'';
      setNote(`${pxIcon(shown>=width?'check':'terminal')} ${shown>=width?(tl?'TAPOS':'DONE'):'STEP '+shown+'/'+width}`,
        esc(note+wrapNote));
      $('#nlSteps').innerHTML=notes.map((n,i)=>`<div class="step-card number-step ${i<shown?'is-done':''} ${i===shown-1?'is-current':''}">
        <span class="step-n">${i+1}</span><div><h3>Column ${i}</h3><p class="mono-line">${esc(n)}</p></div></div>`).join('');
      const bin=result.join('');
      $('#nlReadings').innerHTML=[
        reading(tl?'RESULTA · BINARY':'RESULT · BINARY',group4(bin),`${width}-bit`,bin,'is-target'),
        reading('DECIMAL · UNSIGNED',fmtNum(dec),`${fmtNum(A)} ${op==='add'?'+':'−'} ${fmtNum(B)}`,dec.toString()),
        reading('DECIMAL · SIGNED',fmtNum(signed),tl?'Two’s complement na basa':'Two’s complement reading',signed.toString()),
        reading('HEXADECIMAL',pattern.toString(16).toUpperCase().padStart(Math.ceil(width/4),'0'),`Base 16`,pattern.toString(16).toUpperCase().padStart(Math.ceil(width/4),'0'))
      ].join('');
      $('#arithPrev').addEventListener('click',()=>{step=Math.max(0,shown-1);update();sfx('flip')});
      $('#arithNext').addEventListener('click',()=>{step=Math.min(width,shown+1);update();sfx(step>=width?'good':'flip')});
      $('#arithAll').addEventListener('click',()=>{step=width;update();sfx('coin')});
      icons();
    };
    bindSeg('opSeg',v=>{op=v;syncSeg('opSeg',op);step=0;update()});
    bindSeg('arithW',v=>{width=Number(v);syncSeg('arithW',width);step=0;update()});
    $('#arithA').addEventListener('input',()=>{step=0;update()});
    $('#arithB').addEventListener('input',()=>{step=0;update()});
    $('#arithRandom').addEventListener('click',()=>{
      const buf=new Uint32Array(2);crypto.getRandomValues(buf);
      $('#arithA').value=(BigInt(buf[0])&maxFor(width)).toString();
      $('#arithB').value=(BigInt(buf[1])&maxFor(width)).toString();
      step=0;update();sfx('coin');
    });
    $('#arithSwap').addEventListener('click',()=>{
      const tmp=$('#arithA').value;$('#arithA').value=$('#arithB').value;$('#arithB').value=tmp;
      step=0;update();sfx('flip');
    });
    update();
  }

  function drawTwos(){
    let width=[4,8,16,32].includes(prefs.twosWidth)?prefs.twosWidth:8;
    let valueRaw=String(prefs.twosValue??'-5');
    let decodeRaw=String(prefs.twosDecode??'11111011');
    $('#nlControls').innerHTML=`
    <div class="pg-controls-bottom number-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('binary')} ${t('width')}</span>
        <span class="pg-control-note" id="twRangeNote"></span></div>
        ${widthSeg('twW',width)}
        <div class="pg-control-head number-quick-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang value':'Quick values'}</span></div>
        <div class="number-moves" id="twMoves"></div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('plus-minus')} ${tl?'I-encode':'Encode'}</span>
        <span class="pg-control-note">${tl?'Decimal papuntang bits':'Decimal to bits'}</span></div>
        <div class="field number-field"><label for="twInput">${tl?'Decimal (positive o negative)':'Decimal (positive or negative)'}</label>
          <span class="pg-input-wrap"><span class="pg-input-tag">DEC</span>
          <input id="twInput" value="${esc(valueRaw)}" inputmode="numeric" autocomplete="off" spellcheck="false"></span>
          <div class="error" id="twError" role="alert"></div></div>
        <div class="pg-control-head number-quick-head"><span class="c-label">${pxIcon('binary')} ${tl?'I-decode':'Decode'}</span>
        <span class="pg-control-note">${tl?'Bits pabalik sa decimal':'Bits back to decimal'}</span></div>
        <div class="field number-field"><label for="twDecode">${tl?'Bits (4, 8, 16, o 32)':'Bits (4, 8, 16, or 32)'}</label>
          <span class="pg-input-wrap"><span class="pg-input-tag">BIN</span>
          <input id="twDecode" value="${esc(decodeRaw)}" autocomplete="off" spellcheck="false"></span>
          <div class="error" id="twDecError" role="alert"></div></div>
      </div>
    </div>`;
    icons();
    const update=(source='')=>{
      valueRaw=$('#twInput').value;decodeRaw=$('#twDecode').value;
      const range=rangeFor(width,true);
      $('#twRangeNote').textContent=`${fmtNum(range.min)} … ${fmtNum(range.max)}`;
      $('#twMoves').innerHTML=[range.min,-1n,0n,range.max].map(v=>
        `<button type="button" class="btn small number-move" data-tw-value="${v}"><span>${fmtNum(v)}</span></button>`).join('');
      $$('#twMoves [data-tw-value]').forEach(b=>b.addEventListener('click',()=>{
        $('#twInput').value=b.dataset.twValue;update('encode');sfx('coin');
      }));
      const raw=valueRaw.trim(),field=$('#twInput').closest('.field');
      const valid=/^-?\d+$/.test(raw)&&BigInt(raw)>=range.min&&BigInt(raw)<=range.max;
      field.classList.toggle('invalid',!valid);
      $('#twError').textContent=valid?'':(tl?`Buong numero mula ${fmtNum(range.min)} hanggang ${fmtNum(range.max)}.`:`Whole number from ${fmtNum(range.min)} to ${fmtNum(range.max)}.`);
      setBench('DEC',tl?'pindutin ang bits':'tap the bits',width+'-BIT','BIN',
        tl?'<b>Ang pinakakaliwang bit ang sign bit.</b> Negative ang place value niya — sa 8-bit, −128 siya, hindi +128.':'<b>The leftmost bit is the sign bit.</b> Its place value counts as negative — in 8-bit it is worth −128, not +128.');
      $('#nlStepsTitle').textContent=tl?'Paano i-encode':'How to encode';
      $('#nlStepsNote').textContent=`${width}-bit`;
      if(!valid){
        $('#nlInfo').innerHTML=infoCells([
          ['binary',t('width').toUpperCase(),width+'-BIT'],['plus-minus','MIN',fmtNum(range.min)],
          ['plus-minus','MAX',fmtNum(range.max)],['terminal','SIGN','—']]);
        $('#nlCanvas').innerHTML=emptyState($('#twError').textContent);
        setNote('','');
        $('#nlSteps').innerHTML=rangeTable(width);
        $('#nlReadings').innerHTML=emptyState(tl?'Wala pang pattern.':'No pattern yet.');
        icons();return;
      }
      const v=BigInt(raw),pattern=toPattern(v,width),bin=pattern.toString(2).padStart(width,'0');
      if(source!=='decode'){$('#twDecode').value=group4(bin);decodeRaw=group4(bin)}
      prefs.tab='twos';prefs.twosWidth=width;prefs.twosValue=raw;prefs.twosDecode=$('#twDecode').value;savePrefs();
      const decField=$('#twDecode').closest('.field');
      decField.classList.remove('invalid');$('#twDecError').textContent='';
      $('#nlInfo').innerHTML=infoCells([
        ['binary',t('width').toUpperCase(),width+'-BIT'],['plus-minus','MIN',fmtNum(range.min)],
        ['plus-minus','MAX',fmtNum(range.max)],['terminal','SIGN',bin[0]]]);
      $('#nlCanvas').innerHTML=`
        <div id="twRegister" data-width="${width}">${registerHTML(pattern,width,true,'nl-bit')}</div>
        <div class="sum-line number-sum" id="twSum">${sumHTML(pattern,width,true)}</div>`;
      bindRegister($('#twRegister'),'nl-bit',pos=>{
        const next=pattern^(1n<<BigInt(pos));
        $('#twInput').value=signedFromPattern(next,width).toString();
        update('encode');sfx('flip');
      });
      setNote(`${pxIcon('check')} ${tl?'PATTERN':'PATTERN'}`,
        `<b>${fmtNum(v)}</b> ${tl?'sa':'in'} ${width}-bit = <b>${esc(group4(bin))}</b>. ${tl?'Pindutin ang kahit anong bit para baguhin ang value.':'Tap any bit to change the value.'}`);
      let steps;
      if(v>=0)steps=[
        {label:tl?'Isulat sa binary':'Write it in binary',lines:[group4(bin)]},
        {label:tl?'Sign bit ay 0':'Sign bit is 0',lines:[tl?'Ang positive numbers ay may 0 sa kaliwa.':'Positive numbers keep a 0 on the left.']}];
      else{
        const pos=(-v).toString(2).padStart(width,'0');
        const inv=pos.split('').map(c=>c==='1'?'0':'1').join('');
        steps=[
          {label:tl?'Simulan sa positive value':'Start with the positive value',lines:[`${fmtNum(-v)} = ${group4(pos)}`]},
          {label:tl?'I-invert ang bawat bit':'Invert every bit',lines:[group4(inv)]},
          {label:tl?'Magdagdag ng 1':'Add 1',lines:[`${group4(inv)} + 1 = ${group4(bin)}`]},
          {label:tl?'I-check sa place values':'Check with place values',lines:[sumLine(pattern,width,true).replace(/<[^>]+>/g,'')]}];
      }
      $('#nlSteps').innerHTML=stepCards(steps)+rangeTable(width);
      const r=readings(pattern,width);
      $('#nlReadings').innerHTML=[
        reading(tl?'PATTERN · BINARY':'PATTERN · BINARY',group4(bin),`${width}-bit`,bin,'is-target'),
        reading('DECIMAL · SIGNED',fmtNum(v),tl?'Ang value mo':'Your value',v.toString()),
        reading('DECIMAL · UNSIGNED',fmtNum(r.unsigned),tl?'Parehong bits, walang sign':'Same bits, no sign',r.unsigned.toString()),
        reading('HEXADECIMAL',r.hex,'Base 16',r.hex)
      ].join('');
      icons();
    };
    const rangeTable=(current)=>`
      <div class="number-range-wrap">
        <div class="pg-card-head number-range-head"><h2>${tl?'Range bawat width':'Range by width'}</h2><span>signed</span></div>
        <div class="ref-scroll number-range-scroll"><table class="ref number-range-table">
          <thead><tr><th>WIDTH</th><th>SIGNED RANGE</th><th>VALUES</th></tr></thead>
          <tbody>${[4,8,16,32].map(w=>{const rg=rangeFor(w,true);return `<tr class="${w===current?'active-row':''}">
            <td>${w}-bit</td><td>${fmtNum(rg.min)} … ${fmtNum(rg.max)}</td><td>${fmtNum(1n<<BigInt(w))}</td></tr>`}).join('')}
          </tbody></table></div>
      </div>`;
    bindSeg('twW',v=>{width=Number(v);syncSeg('twW',width);update()});
    $('#twInput').addEventListener('input',()=>update('encode'));
    $('#twDecode').addEventListener('input',()=>{
      const clean=$('#twDecode').value.replace(/[\s_]/g,'');
      const field=$('#twDecode').closest('.field');
      if(/^[01]+$/.test(clean)&&[4,8,16,32].includes(clean.length)){
        width=clean.length;syncSeg('twW',width);
        $('#twInput').value=signedFromPattern(BigInt('0b'+clean),width).toString();
        update('decode');
      }else{
        field.classList.add('invalid');
        $('#twDecError').textContent=tl?'0 at 1 lang — eksaktong 4, 8, 16, o 32 bits.':'Only 0s and 1s — exactly 4, 8, 16, or 32 bits.';
      }
    });
    update();
  }

  function draw(){
    prefs.tab=tab;savePrefs();
    syncSeg('nlTabs',tab);
    tab==='convert'?drawConvert():tab==='arith'?drawArith():drawTwos();
    icons();
  }
  bindSeg('nlTabs',v=>{tab=v;draw()});
  draw();
}

/* ---------- Logic Lab ---------- */
function renderLogicLab(params){
  let op=(params&&params.get('op'))||'AND';op=op.toUpperCase();
  if(!['AND','OR','XOR','NOT','LEFT','RIGHT'].includes(op))op='AND';
  let width=8,shiftN=1,selected=0; // selected = bit index from the left
  let A=0b10101100,B=0b01101010;
  const tl=lang==='tl';
  const OPS={
    AND:{sym:'&',name:'AND',rule:tl?'1 lang kapag PAREHONG 1 ang dalawang bit.':'1 only when BOTH bits are 1.'},
    OR:{sym:'|',name:'OR',rule:tl?'1 kapag MAY ISA man lang na 1 sa dalawang bit.':'1 when AT LEAST ONE bit is 1.'},
    XOR:{sym:'^',name:'XOR',rule:tl?'1 lang kapag MAGKAIBA ang dalawang bit.':'1 only when the bits DIFFER.'},
    NOT:{sym:'~',name:'NOT',rule:tl?'I-flip lahat ng bit: ang 0 magiging 1, ang 1 magiging 0.':'Flip every bit: 0 becomes 1, 1 becomes 0.'},
    LEFT:{sym:'<<',name:'Left shift',rule:tl?'Gumalaw ang bits pakaliwa; 0 ang pumapasok sa kanan. Bawat shift, doble ang value.':'Move bits left; zeros enter on the right. Each shift doubles the value.'},
    RIGHT:{sym:'>>',name:'Right shift',rule:tl?'Gumalaw ang bits pakanan; 0 ang pumapasok sa kaliwa. Bawat shift, kalahati ang value.':'Move bits right; zeros enter on the left. Each shift halves the value.'}};
  const single=()=>['NOT','LEFT','RIGHT'].includes(op);
  const isShift=()=>op==='LEFT'||op==='RIGHT';
  $('#app').innerHTML=`
  <div class="page-head pg-head logic-head">
    <div class="pg-head-copy"><div class="kicker">Zibit · ${t('playgrounds')}</div>
    <h1>${t('logicLab')}</h1><p>${tl?'Dalawang row ng bits ang pumapasok, isang row ang lumalabas — iisang rule ang sinusunod ng bawat column. Pindutin ang kahit anong bit para i-flip, o ang column para inspeksyunin.':'Two rows of bits go in, one row comes out — every column follows the same rule. Tap any bit to flip it, tap a column to inspect it.'}</p></div>
    <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" src="${SPRITE_BOLT}" alt=""></span>
  </div>
  <section class="pg-controls logic-controls" aria-label="${tl?'Mga control ng Logic Lab':'Logic Lab controls'}">
    <div class="pg-ctl-group">
      <div class="pg-control-head"><span class="c-label">${pxIcon('git-branch')} Operation</span>
      <span class="pg-control-note">${tl?'Piliin ang rule ng bawat column':'Pick the rule every column follows'}</span></div>
      <div class="segmented logic-op-seg" id="logicOp" role="group" aria-label="Operation">
        ${Object.entries(OPS).map(([k,v])=>`<button type="button" data-v="${k}" class="${k===op?'active':''}" aria-pressed="${k===op}"><b>${esc(v.sym)}</b><small>${k}</small></button>`).join('')}
      </div>
    </div>
    <div class="pg-controls-bottom logic-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('binary')} ${t('width')}</span>
        <span class="pg-control-note">${tl?'Ilang bits bawat row':'How many bits per row'}</span></div>
        <div class="segmented pg-width-seg" id="logicW" role="group" aria-label="${t('width')}">
          ${[4,8,16,32].map(w=>`<button type="button" data-v="${w}" class="${w===width?'active':''}">${w}<small>bit</small></button>`).join('')}
        </div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang galaw':'Quick moves'}</span></div>
        <div class="logic-moves">
          <button type="button" class="btn small logic-random" id="logicRandom">${pxIcon('shuffle')}<span>${tl?'Random A/B':'Random A/B'}</span></button>
          <div class="logic-shift" id="shiftCtl" hidden>
            <span class="c-label">${tl?'I-shift ng':'Shift by'}</span>
            <div class="logic-stepper">
              <button type="button" id="shiftMinus" aria-label="${tl?'Bawasan ang shift':'Decrease shift'}">−</button><b id="shiftVal">1</b><button type="button" id="shiftPlus" aria-label="${tl?'Dagdagang ang shift':'Increase shift'}">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="levels-divider" aria-hidden="true"><span></span><i></i><em>${pxIcon('terminal')} LOGIC CANVAS</em><i></i><span></span></div>
  <section class="bench pg-bench logic-bench">
    <div class="bench-corners"><span class="corner-label">${t('msb')}</span><span class="bench-mid">${pxIcon('terminal')} ${t('tapBit')}</span><span class="pg-bench-width" id="logicBenchWidth"></span><span class="corner-label">${t('lsb')}</span></div>
    <div class="quest-box logic-rule-box"><span class="quest-label">${pxIcon('star')} RULE</span><span class="quest-goal" id="opExplain"></span></div>
    <div id="logicRows"></div>
    <div class="quest-box logic-column-box"><span class="quest-label" id="columnLabel"></span><span class="quest-goal" id="columnNote" role="status"></span></div>
  </section>
  <div class="logic-bottom2">
    <section class="logic-card">
      <div class="pg-card-head"><h2 id="truthTitle">${tl?'Truth table':'Truth table'}</h2><span id="truthNote"></span></div>
      <div id="truthTable"></div>
    </section>
    <section class="logic-card">
      <div class="pg-card-head"><h2>${tl?'Readings':'Readings'}</h2><span>${tl?'Pindutin para i-copy':'Tap to copy'}</span></div>
      <div class="readings logic-readings" id="logicReadings"></div>
    </section>
  </div>`;
  icons();
  const mask=()=>width===32?0xFFFFFFFF:2**width-1;
  const output=()=>{
    if(op==='AND')return (A&B)>>>0;if(op==='OR')return (A|B)>>>0;if(op==='XOR')return (A^B)>>>0;
    if(op==='NOT')return (~A)&mask()>>>0;if(op==='LEFT')return ((A<<shiftN)&mask())>>>0;
    return (A>>>shiftN)&mask();
  };
  const rowHTML=(label,name,val,attr,editable,isOut)=>{
    const bin=binStr(val,width),chunk=width===4?4:8;
    let bytes='';
    for(let r=0;r<width/chunk;r++){
      const hi=width-1-r*chunk,lo=hi-chunk+1;
      let nibbles='';
      for(let n=0;n<chunk/4;n++){
        let cells='';
        for(let j=0;j<4;j++){
          const pos=hi-n*4-j,i=width-1-pos,on=bin[i]==='1';
          cells+=`<span class="logic-bit-wrap">${label==='A'?`<span class="logic-pos" aria-hidden="true">${pos}</span>`:''}<button type="button" class="bit logic-bit2 ${on?'on':''} ${i===selected?'col-selected':''}" data-${attr}="${i}" ${editable?`aria-pressed="${on}"`:''} aria-label="${label} bit ${pos}, currently ${on?1:0}${editable?'. Tap to flip':''}"><span class="v">${on?1:0}</span></button></span>`;
        }
        nibbles+=`<span class="logic-nibble">${cells}</span>`;
      }
      bytes+=`<div class="logic-byte">${width>8?`<span class="logic-byte-label">bits ${hi}–${lo}</span>`:''}<div class="logic-byte-bits">${nibbles}</div></div>`;
    }
    return `<div class="logic-row2 ${isOut?'is-out':''}">
      <div class="logic-row-head"><span class="logic-row-tag">${label}</span><span class="logic-row-name">${name}</span><span class="logic-row-dec">= ${fmtNum(val)}</span></div>
      <div class="logic-register" data-width="${width}" role="group" aria-label="${name} register">${bytes}</div>
    </div>`;
  };
  const draw=()=>{
    A=(A&mask())>>>0;B=(B&mask())>>>0;const out=output();
    const meta=OPS[op];
    $('#opExplain').innerHTML=`<b>${meta.name} ${esc(meta.sym)}${isShift()?' '+shiftN:''}</b> — ${meta.rule}`;
    $('#logicBenchWidth').textContent=width+'-BIT';
    $('#shiftCtl').hidden=!isShift();
    $('#shiftVal').textContent=shiftN;
    $('#shiftMinus').disabled=shiftN<=1;
    $('#shiftPlus').disabled=shiftN>=width;
    $$('#logicOp button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===op)));
    const divider=`<div class="logic-op-divider" aria-hidden="true"><span></span><em>${esc(meta.sym)} ${meta.name.toUpperCase()}${isShift()?' '+shiftN:''}</em><span></span></div>`;
    $('#logicRows').innerHTML=
      rowHTML('A',tl?'Input A':'Input A',A,'la',true,false)+
      (single()?'':rowHTML('B','Input B',B,'lb',true,false))+
      divider+
      rowHTML('OUT',tl?'Resulta':'Result',out,'lo',false,true);
    const pos=width-1-selected;
    const aBit=binStr(A,width)[selected],bBit=binStr(B,width)[selected],oBit=binStr(out,width)[selected];
    $('#columnLabel').innerHTML=`${pxIcon('star')} COLUMN ${pos}`;
    $('#columnNote').innerHTML=single()
      ?(op==='NOT'
        ?`<b>A=${aBit} → OUT=${oBit}</b> — ${tl?'binaliktad ng NOT ang bit na ito.':'NOT flipped this bit.'}`
        :`<b>A=${aBit} → OUT=${oBit}</b> — ${(()=>{const src=op==='LEFT'?pos-shiftN:pos+shiftN;const entered=src<0||src>=width;return tl?(entered?`0 ito na pumasok sa ${op==='LEFT'?'kanan':'kaliwa'} pagkatapos gumalaw ang bits.`:`gumalaw ang bawat bit ng ${shiftN} ${op==='LEFT'?'pakaliwa':'pakanan'}; ang bit na ito ay galing sa column ${src}.`):(entered?`this is a zero that entered on the ${op==='LEFT'?'right':'left'} after the bits moved.`:`every bit moved ${shiftN} place${shiftN>1?'s':''} ${op==='LEFT'?'left':'right'}; this bit came from column ${src}.`)})()}`)
      :`<b>${aBit} ${op} ${bBit} = ${oBit}</b> — ${meta.rule}`;
    if(isShift()){
      $('#truthTitle').textContent=tl?'Paano gumagana ang shift':'How shifting works';
      $('#truthNote').textContent=tl?'Walang truth table — gumagalaw ang bits':'No truth table — the bits move';
      const dir=op==='LEFT'?(tl?'pakaliwa':'left'):(tl?'pakanan':'right');
      const enter=op==='LEFT'?(tl?'kanan':'right'):(tl?'kaliwa':'left');
      const steps=tl?[
        [`Gumalaw ang bawat bit ng ${shiftN} ${dir}`,`Halimbawa, ang bit sa column ${op==='LEFT'?0:width-1} ay mapupunta sa column ${op==='LEFT'?shiftN:width-1-shiftN}.`],
        [`0 ang pumapasok sa ${enter}`,`Walang bagong 1 na pumapasok — bakanteng puwesto ay 0.`],
        [`Nawawala ang lumampas sa gilid`,`Ang bits na lumampas sa ${width}-bit register ay tinatapon. Ang value ay ${op==='LEFT'?`minu-multiply sa ${2**shiftN}`:`dina-divide sa ${2**shiftN} (rounded down)`}.`]]
      :[
        [`Every bit moves ${shiftN} place${shiftN>1?'s':''} ${dir}`,`For example, the bit in column ${op==='LEFT'?0:width-1} lands in column ${op==='LEFT'?shiftN:width-1-shiftN}.`],
        [`Zeros enter on the ${enter}`,`No new 1s come in — empty spots fill with 0.`],
        [`Bits past the edge are lost`,`Anything pushed beyond the ${width}-bit register is dropped. The value is ${op==='LEFT'?`multiplied by ${2**shiftN}`:`divided by ${2**shiftN} (rounded down)`}.`]];
      $('#truthTable').innerHTML=`<ol class="read-steps logic-shift-steps">${steps.map(([h,p],i)=>`<li><span class="step-num">${i+1}</span><div><b>${h}</b><p>${p}</p></div></li>`).join('')}</ol>`;
    }else{
      $('#truthTitle').textContent='Truth table';
      $('#truthNote').textContent=tl?'Naka-highlight ang napiling column':'Highlighted row = selected column';
      const rows=single()?[[0,1],[1,0]]:[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>[x,y,op==='AND'?x&y:op==='OR'?x|y:x^y]);
      $('#truthTable').innerHTML=`<div class="ref-scroll logic-truth-scroll"><table class="ref logic-truth"><thead><tr>${single()?'<th>A</th><th>NOT A</th>':`<th>A</th><th>B</th><th>A ${esc(meta.sym)} B</th>`}</tr></thead>
      <tbody>${rows.map(r=>`<tr class="${(!single()&&r[0]==+aBit&&r[1]==+bBit)||(single()&&r[0]==+aBit)?'active-row':''}">${r.map((v,i)=>`<td class="${i===r.length-1?'out-cell':''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p class="logic-truth-note">${tl?'Iisang table ang sinusunod ng bawat column — kaya column by column ang pagbasa.':'Every column follows this same table — that is why you read it column by column.'}</p>`;
    }
    $('#logicReadings').innerHTML=[['A',A],...(single()?[]:[['B',B]]),['OUT',out]].map(([l,v])=>{
      const bin=binStr(v,width);
      return `<button type="button" class="reading" data-copy="${bin}" aria-label="${l} binary ${bin}. ${t('tapCopy')}">
        <span class="r-top"><span class="r-label">${l} · ${t('binary').toUpperCase()}</span><span class="r-copy" aria-hidden="true">${pxIcon('copy')}</span></span>
        <span class="r-value">${group4(bin)}</span>
        <span class="r-note">dec ${fmtNum(v)} · hex ${v.toString(16).toUpperCase().padStart(Math.ceil(width/4),'0')}</span></button>`;
    }).join('');
    icons();
  };
  bindSeg('logicOp',v=>{op=v;draw()});
  bindSeg('logicW',v=>{width=Number(v);selected=Math.min(selected,width-1);shiftN=Math.min(shiftN,width);draw()});
  $('#logicRows').addEventListener('click',e=>{
    const btn=e.target.closest('.logic-bit2');if(!btn)return;
    const attr=btn.dataset.la!==undefined?'la':btn.dataset.lb!==undefined?'lb':'lo';
    const i=Number(btn.dataset[attr]);selected=i;
    const pos=width-1-i,hadFocus=document.activeElement===btn;
    if(attr==='la'){A=(A^(1<<pos))>>>0;sfx('flip')}
    if(attr==='lb'){B=(B^(1<<pos))>>>0;sfx('flip')}
    draw();
    if(hadFocus){const next=$(`#logicRows [data-${attr}="${i}"]`);if(next)next.focus({preventScroll:true})}
  });
  $('#logicRows').addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    const btn=e.target.closest('.logic-bit2');if(!btn)return;
    const attr=btn.dataset.la!==undefined?'la':btn.dataset.lb!==undefined?'lb':'lo';
    const bits=$$('#logicRows [data-'+attr+']');
    const idx=bits.indexOf(btn);if(idx<0)return;
    e.preventDefault();
    const next=bits[idx+(e.key==='ArrowRight'?1:-1)];
    if(next)next.focus();
  });
  $('#shiftMinus').addEventListener('click',()=>{shiftN=Math.max(1,shiftN-1);draw()});
  $('#shiftPlus').addEventListener('click',()=>{shiftN=Math.min(width,shiftN+1);draw()});
  $('#logicRandom').addEventListener('click',()=>{
    const buf=new Uint32Array(2);crypto.getRandomValues(buf);
    A=(buf[0]&mask())>>>0;B=(buf[1]&mask())>>>0;draw();sfx('coin');
  });
  $('#logicReadings').addEventListener('click',e=>{
    const b=e.target.closest('[data-copy]');if(b)copyText(b.dataset.copy);
  });
  draw();
}

/* ---------- Text Lab ---------- */
function renderTextLab(params){
  let mode=(params&&params.get('mode'))==='decode'?'decode':'encode';
  let fmt=(params&&params.get('fmt'))==='hex'?'hex':'binary';
  let textVal=(params&&params.get('text'))||'Hi Zibi!';
  let decBin='01001000 01101001',decHex='48 69';
  const tl=lang==='tl';
  const charName=ch=>ch===' '?'␣':ch==='\n'?'↵':ch==='\t'?'⇥':ch;
  const charSub=ch=>ch===' '?(tl?'space':'space'):ch==='\n'?'newline':ch==='\t'?'tab':'';
  const byteCard=(ch,code,bad)=>{
    const bin=bad?'????????':binStr(code,8);
    const bits=[...bin].map(b=>`<span class="text-bit ${b==='1'?'on':''}">${b}</span>`).join('');
    return `<div class="text-byte ${bad?'is-bad':''}">
      <div class="text-byte-head"><span class="text-char">${esc(charName(ch))}</span>
      <span class="text-byte-meta"><b>${code}</b><small>${bad?'??':code.toString(16).toUpperCase().padStart(2,'0')} hex${charSub(ch)?' · '+charSub(ch):''}</small></span></div>
      <div class="text-bits" aria-hidden="true"><span class="text-nibble">${bits.slice(0,0)}${[...bin.slice(0,4)].map(b=>`<span class="text-bit ${b==='1'?'on':''}">${b}</span>`).join('')}</span><span class="text-nibble">${[...bin.slice(4)].map(b=>`<span class="text-bit ${b==='1'?'on':''}">${b}</span>`).join('')}</span></div>
    </div>`;
  };
  const infoCells=cells=>`<div class="level-hud-cells text-info">${cells.map(([icon,label,val,done])=>`
    <div class="hud-cell ${done?'is-done':''}"><span class="hud-cell-top">${pxIcon(icon)}<small>${label}</small></span><b>${val}</b></div>`).join('')}</div>`;
  const reading=(label,value,note,copy,raw=false)=>`<button type="button" class="reading" data-copy="${esc(copy)}" aria-label="${esc(label)}. ${t('tapCopy')}">
    <span class="r-top"><span class="r-label">${label}</span><span class="r-copy" aria-hidden="true">${pxIcon('copy')}</span></span>
    <span class="r-value">${raw?value:esc(value)}</span>${note?`<span class="r-note">${note}</span>`:''}</button>`;

  $('#app').innerHTML=`
  <div class="page-head pg-head text-head">
    <div class="pg-head-copy"><div class="kicker">Zibit · ${t('playgrounds')}</div>
    <h1>${t('textLab')}</h1><p>${tl?'Ang bawat letra ay numero, at ang bawat numero ay isang byte ng bits. Mag-type ng text para makita ang bytes niya, o mag-paste ng binary/hex para i-decode pabalik.':'Every letter is a number, and every number is one byte of bits. Type text to see its bytes, or paste binary/hex to decode it back.'}</p></div>
    <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" src="${SPRITE_KEY}" alt=""></span>
  </div>
  <section class="pg-controls text-controls" aria-label="${tl?'Mga control ng Text Lab':'Text Lab controls'}">
    <div class="pg-ctl-group">
      <div class="pg-control-head"><span class="c-label">${pxIcon('file-text')} ${tl?'Mode':'Mode'}</span>
      <span class="pg-control-note">${tl?'Text papuntang bytes, o bytes pabalik sa text':'Text to bytes, or bytes back to text'}</span></div>
      <div class="segmented text-mode-seg" id="textMode" role="group" aria-label="Mode">
        <button type="button" data-v="encode" class="${mode==='encode'?'active':''}" aria-pressed="${mode==='encode'}"><b>Aa → 01</b><small>ENCODE</small></button>
        <button type="button" data-v="decode" class="${mode==='decode'?'active':''}" aria-pressed="${mode==='decode'}"><b>01 → Aa</b><small>DECODE</small></button>
      </div>
    </div>
    <div id="textControls"></div>
  </section>
  <div class="levels-divider" aria-hidden="true"><span></span><i></i><em>${pxIcon('terminal')} TEXT CANVAS</em><i></i><span></span></div>
  <section class="bench pg-bench text-bench">
    <div class="bench-corners"><span class="corner-label" id="textCornerL">TEXT</span><span class="bench-mid">${pxIcon('terminal')} <span id="textBenchMid"></span></span><span class="pg-bench-width" id="textBenchBadge"></span><span class="corner-label" id="textCornerR">BYTES</span></div>
    <div class="quest-box text-rule-box"><span class="quest-label">${pxIcon('star')} RULE</span><span class="quest-goal" id="textRule"></span></div>
    <div id="textInfo"></div>
    <div id="textCanvas"></div>
    <div class="quest-box text-note-box" id="textNoteBox" hidden><span class="quest-label" id="textNoteLabel"></span><span class="quest-goal" id="textNote" role="status"></span></div>
  </section>
  <div class="logic-bottom2 text-bottom2">
    <section class="logic-card">
      <div class="pg-card-head"><h2 id="textTableTitle"></h2><span id="textTableNote"></span></div>
      <div id="textTable"></div>
      <p class="ascii-table-link"><a href="#cheat-sheet?section=ascii">${tl?'Buksan ang kumpletong ASCII table (0–127)':'Open the complete ASCII table (0–127)'} →</a></p>
    </section>
    <section class="logic-card">
      <div class="pg-card-head"><h2>Readings</h2><span>${tl?'Pindutin para i-copy':'Tap to copy'}</span></div>
      <div class="readings logic-readings text-readings" id="textReadings"></div>
    </section>
  </div>`;
  icons();

  function drawEncode(){
    $('#textControls').innerHTML=`
    <div class="pg-controls-bottom text-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('file-text')} ${tl?'Text mo':'Your text'}</span>
        <span class="pg-control-note" id="textCount"></span></div>
        <div class="field text-field"><label class="sr-only" for="textInput">${tl?'Text mo':'Your text'}</label>
        <textarea id="textInput" rows="3" maxlength="120" autocomplete="off" spellcheck="false" placeholder="${tl?'Mag-type dito…':'Type here…'}">${esc(textVal)}</textarea></div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang galaw':'Quick moves'}</span></div>
        <div class="text-moves">
          ${['Hi Zibi!','Hello','Zibit','Bits!'].map(w=>`<button type="button" class="btn small text-move" data-example="${esc(w)}">${esc(w)}</button>`).join('')}
          <button type="button" class="btn small text-move text-move-wide" id="textClear">${pxIcon('eraser')}<span>${t('clear')}</span></button>
        </div>
      </div>
    </div>`;
    icons();
    const update=()=>{
      textVal=$('#textInput').value;
      const rows=[...textVal].map(ch=>({ch,code:ch.codePointAt(0),bad:ch.codePointAt(0)>127}));
      const bad=rows.filter(r=>r.bad);
      $('#textCount').textContent=`${rows.length} / 120`;
      $('#textCornerL').textContent='TEXT';$('#textCornerR').textContent='BYTES';
      $('#textBenchMid').textContent=tl?'1 byte / letra':'1 byte / character';
      $('#textBenchBadge').textContent=rows.length+(rows.length===1?' BYTE':' BYTES');
      $('#textRule').innerHTML=tl?'<b>1 character = 1 byte = 8 bits.</b> Ang ASCII code ng letra ang numero, at ang binary ng numerong yun ang iniimbak.':'<b>1 character = 1 byte = 8 bits.</b> The letter’s ASCII code is the number, and the binary of that number is what gets stored.';
      $('#textInfo').innerHTML=infoCells([
        ['file-text',tl?'LETRA':'CHARS',rows.length],
        ['binary','BYTES',rows.length],
        ['terminal','BITS',rows.length*8],
        ['check','ASCII',bad.length?(tl?'HINDI':'NO'):(tl?'OO':'YES'),!bad.length&&rows.length>0]]);
      const shown=rows.slice(0,32);
      $('#textCanvas').innerHTML=rows.length
        ?`<div class="text-byte-grid">${shown.map(r=>byteCard(r.ch,r.code,r.bad)).join('')}</div>${rows.length>shown.length?`<p class="text-more">+${rows.length-shown.length} ${tl?'pang byte sa table sa ibaba':'more bytes in the table below'}</p>`:''}`
        :`<p class="text-empty">${tl?'Mag-type ng text sa itaas — lalabas dito ang bawat byte.':'Type some text above — every byte will appear here.'}</p>`;
      const noteBox=$('#textNoteBox');
      if(rows.length){
        noteBox.hidden=false;
        $('#textNoteLabel').innerHTML=`${pxIcon(bad.length?'square-alert':'check')} ${bad.length?(tl?'LABAS SA ASCII':'OUTSIDE ASCII'):(tl?'LAHAT ASCII':'ALL ASCII')}`;
        $('#textNote').innerHTML=bad.length
          ?`${bad.map(r=>`<b>${esc(r.ch)}</b>`).join(', ')} ${tl?'ay labas sa ASCII (0–127), kaya sa totoong system ay UTF-8 multi-byte ang gamit dito.':'is outside ASCII (0–127), so real systems store it as UTF-8 multi-byte instead.'}`
          :(tl?'Bawat letra sa itaas ay kasya sa isang ASCII byte.':'Every character above fits in one ASCII byte.');
      }else noteBox.hidden=true;
      $('#textTableTitle').textContent=tl?'Bawat letra':'Each character';
      $('#textTableNote').textContent='dec · hex · binary';
      $('#textTable').innerHTML=rows.length?`<div class="ref-scroll tall text-table-scroll"><table class="ref text-table">
        <thead><tr><th>CHAR</th><th>DEC</th><th>HEX</th><th>BINARY</th></tr></thead>
        <tbody>${rows.map(r=>`<tr class="${r.bad?'bad-row':''}"><td class="text-td-char">${esc(charName(r.ch))}${charSub(r.ch)?` <small>${charSub(r.ch)}</small>`:''}</td><td>${r.code}</td><td>${r.bad?'??':r.code.toString(16).toUpperCase().padStart(2,'0')}</td><td class="text-td-bin">${r.bad?'not ASCII':group4(binStr(r.code,8))}</td></tr>`).join('')}</tbody></table></div>`
        :`<p class="text-empty">${tl?'Wala pang letra.':'No characters yet.'}</p>`;
      const binCopy=rows.map(r=>r.bad?'????????':binStr(r.code,8)).join(' ');
      const hexCopy=rows.map(r=>r.bad?'??':r.code.toString(16).toUpperCase().padStart(2,'0')).join(' ');
      $('#textReadings').innerHTML=rows.length?[
        reading('BINARY BYTES',rows.map(r=>`<span class="text-chunk">${r.bad?'???? ????':group4(binStr(r.code,8))}</span>`).join(' '),`${rows.length} ${tl?'byte':'bytes'} · ${rows.length*8} bits`,binCopy,true),
        reading(tl?'HEX PAIRS':'HEX PAIRS',hexCopy,tl?'Isang pair bawat byte':'One pair per byte',hexCopy),
        reading(tl?'DECIMAL CODES':'DECIMAL CODES',rows.map(r=>r.code).join(' '),tl?'ASCII code ng bawat letra':'ASCII code of each character',rows.map(r=>r.code).join(' '))
      ].join(''):`<p class="text-empty">${tl?'Mag-type muna ng text.':'Type some text first.'}</p>`;
      icons();
    };
    $('#textInput').addEventListener('input',update);
    $$('#textControls [data-example]').forEach(b=>b.addEventListener('click',()=>{
      $('#textInput').value=b.dataset.example;update();sfx('coin');
    }));
    $('#textClear').addEventListener('click',()=>{$('#textInput').value='';update();$('#textInput').focus()});
    update();
  }

  function drawDecode(){
    $('#textControls').innerHTML=`
    <div class="pg-controls-bottom text-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('binary')} ${tl?'Format ng bytes':'Byte format'}</span>
        <span class="pg-control-note">${tl?'Binary na grupo ng 8, o hex pairs':'Binary in groups of 8, or hex pairs'}</span></div>
        <div class="segmented text-fmt-seg" id="decFmt" role="group" aria-label="${tl?'Format ng bytes':'Byte format'}">
          <button type="button" data-v="binary" class="${fmt==='binary'?'active':''}" aria-pressed="${fmt==='binary'}"><b>0100 1000</b><small>BINARY</small></button>
          <button type="button" data-v="hex" class="${fmt==='hex'?'active':''}" aria-pressed="${fmt==='hex'}"><b>48 69</b><small>HEX</small></button>
        </div>
        <div class="field text-field text-dec-field"><label for="decInput">${tl?'I-paste ang bytes':'Paste bytes'}</label>
        <textarea id="decInput" rows="3" autocomplete="off" spellcheck="false">${esc(fmt==='binary'?decBin:decHex)}</textarea>
        <div class="error" id="decError" role="alert"></div></div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang galaw':'Quick moves'}</span></div>
        <div class="text-moves">
          <button type="button" class="btn small text-move" id="decExample">${pxIcon('sparkles')}<span>${tl?'Halimbawa · Zibi':'Example · Zibi'}</span></button>
          <button type="button" class="btn small text-move" id="decHello">${pxIcon('sparkles')}<span>${tl?'Halimbawa · Hello':'Example · Hello'}</span></button>
          <button type="button" class="btn small text-move text-move-wide" id="decClear">${pxIcon('eraser')}<span>${t('clear')}</span></button>
        </div>
      </div>
    </div>`;
    icons();
    const update=()=>{
      const raw=$('#decInput').value;
      if(fmt==='binary')decBin=raw;else decHex=raw;
      const field=$('#decInput').closest('.field');
      let bytes=[],err='';
      if(fmt==='binary'){
        const clean=raw.replace(/[\s_,]/g,'');
        if(!clean)err=tl?'Mag-paste muna ng binary bytes.':'Paste some binary bytes first.';
        else if(/[^01]/.test(clean))err=tl?'0 at 1 lang ang puwede sa binary.':'Binary can only contain 0 and 1.';
        else if(clean.length%8!==0)err=tl?`${clean.length} bits ay hindi buong bytes — i-grupo ng 8.`:`${clean.length} bits is not a whole number of bytes — group by 8.`;
        else for(let i=0;i<clean.length;i+=8)bytes.push(parseInt(clean.slice(i,i+8),2));
      }else{
        const clean=raw.replace(/0x/gi,'').replace(/[\s_,]/g,'');
        if(!clean)err=tl?'Mag-paste muna ng hex pairs, gaya ng 48 69.':'Paste hex pairs first, like 48 69.';
        else if(/[^0-9a-fA-F]/.test(clean))err=tl?'0–9 at A–F lang ang puwede sa hex.':'Hex can only contain 0–9 and A–F.';
        else if(clean.length%2!==0)err=tl?'Pairs ng digits ang hex — isang pair bawat byte.':'Hex needs pairs of digits — one pair per byte.';
        else for(let i=0;i<clean.length;i+=2)bytes.push(parseInt(clean.slice(i,i+2),16));
      }
      $('#textCornerL').textContent='BYTES';$('#textCornerR').textContent='TEXT';
      $('#textBenchMid').textContent=tl?'1 letra / byte':'1 character / byte';
      $('#textRule').innerHTML=fmt==='binary'
        ?(tl?'<b>I-grupo ang bits ng 8.</b> Bawat grupo ay isang byte, bawat byte ay isang ASCII code, bawat code ay isang letra.':'<b>Group the bits by 8.</b> Each group is one byte, each byte is one ASCII code, each code is one character.')
        :(tl?'<b>Isang hex pair = isang byte.</b> I-convert ang pair sa decimal, tapos hanapin ang letrang may ASCII code na yun.':'<b>One hex pair = one byte.</b> Convert the pair to decimal, then find the character with that ASCII code.');
      if(err){
        field.classList.add('invalid');$('#decError').textContent=err;
        $('#textBenchBadge').textContent='—';
        $('#textInfo').innerHTML=infoCells([['binary','BYTES',0],['terminal','BITS',0],['file-text',tl?'LETRA':'CHARS',0],['check','ASCII','—']]);
        $('#textCanvas').innerHTML=`<p class="text-empty">${esc(err)}</p>`;
        $('#textNoteBox').hidden=true;
        $('#textTableTitle').textContent=tl?'Bawat byte':'Each byte';
        $('#textTableNote').textContent='dec · hex · char';
        $('#textTable').innerHTML=`<p class="text-empty">${tl?'Ayusin muna ang bytes sa itaas.':'Fix the bytes above first.'}</p>`;
        $('#textReadings').innerHTML=`<p class="text-empty">${tl?'Wala pang ma-decode.':'Nothing to decode yet.'}</p>`;
        icons();return;
      }
      field.classList.remove('invalid');
      const printable=bytes.filter(b=>b>=32&&b<=126).length;
      const text=bytes.map(b=>b>=32&&b<=126?String.fromCharCode(b):'�').join('');
      $('#textBenchBadge').textContent=bytes.length+(bytes.length===1?' BYTE':' BYTES');
      $('#textInfo').innerHTML=infoCells([
        ['binary','BYTES',bytes.length],
        ['terminal','BITS',bytes.length*8],
        ['file-text',tl?'LETRA':'CHARS',bytes.length],
        ['check',tl?'NAKIKITA':'READABLE',printable+'/'+bytes.length,printable===bytes.length]]);
      const shown=bytes.slice(0,32);
      $('#textCanvas').innerHTML=`<div class="text-byte-grid">${shown.map(b=>byteCard(b>=32&&b<=126?String.fromCharCode(b):'�',b,false)).join('')}</div>${bytes.length>shown.length?`<p class="text-more">+${bytes.length-shown.length} ${tl?'pang byte sa table sa ibaba':'more bytes in the table below'}</p>`:''}`;
      const noteBox=$('#textNoteBox');noteBox.hidden=false;
      $('#textNoteLabel').innerHTML=`${pxIcon('check')} ${tl?'NA-DECODE':'DECODED'}`;
      $('#textNote').innerHTML=printable===bytes.length
        ?(tl?`Bawat byte ay naging isang letra: <b>${esc(text)}</b>`:`Every byte became one character: <b>${esc(text)}</b>`)
        :(tl?`May ${bytes.length-printable} byte na control/non-printable, kaya � ang pinakita para sa kanila.`:`${bytes.length-printable} byte(s) are control/non-printable, shown as �.`);
      $('#textTableTitle').textContent=tl?'Bawat byte':'Each byte';
      $('#textTableNote').textContent='dec · hex · char';
      $('#textTable').innerHTML=`<div class="ref-scroll tall text-table-scroll"><table class="ref text-table text-table-decode">
        <thead><tr><th>BYTE</th><th>DEC</th><th>HEX</th><th>CHAR</th></tr></thead>
        <tbody>${bytes.map(b=>`<tr><td class="text-td-bin">${group4(binStr(b,8))}</td><td>${b}</td><td>${b.toString(16).toUpperCase().padStart(2,'0')}</td><td class="text-td-char">${b>=32&&b<=126?esc(charName(String.fromCharCode(b))):'(control)'}</td></tr>`).join('')}</tbody></table></div>`;
      const binCopy=bytes.map(b=>binStr(b,8)).join(' ');
      const hexCopy=bytes.map(b=>b.toString(16).toUpperCase().padStart(2,'0')).join(' ');
      $('#textReadings').innerHTML=[
        reading(tl?'NA-DECODE NA TEXT':'DECODED TEXT',text,`${bytes.length} ${tl?'letra':'characters'}`,text),
        reading('BINARY BYTES',bytes.map(b=>`<span class="text-chunk">${group4(binStr(b,8))}</span>`).join(' '),`${bytes.length*8} bits`,binCopy,true),
        reading('HEX PAIRS',hexCopy,tl?'Isang pair bawat byte':'One pair per byte',hexCopy)
      ].join('');
      icons();
    };
    bindSeg('decFmt',v=>{
      fmt=v;
      $$('#decFmt button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===fmt)));
      $('#decInput').value=fmt==='binary'?decBin:decHex;update();
    });
    $('#decInput').addEventListener('input',update);
    const setExample=(bin,hex)=>{$('#decInput').value=fmt==='binary'?bin:hex;update();sfx('coin')};
    $('#decExample').addEventListener('click',()=>setExample('01011010 01101001 01100010 01101001','5A 69 62 69'));
    $('#decHello').addEventListener('click',()=>setExample('01001000 01100101 01101100 01101100 01101111','48 65 6C 6C 6F'));
    $('#decClear').addEventListener('click',()=>{$('#decInput').value='';update();$('#decInput').focus()});
    update();
  }

  bindSeg('textMode',v=>{
    mode=v;
    $$('#textMode button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===mode)));
    mode==='encode'?drawEncode():drawDecode();
  });
  $('#textReadings').addEventListener('click',e=>{
    const b=e.target.closest('[data-copy]');if(b)copyText(b.dataset.copy);
  });
  mode==='encode'?drawEncode():drawDecode();
}

/* ---------- challenge generator (shared: Arena + Endless + Boss) ----------
   Local procedural generator (no API needed): wide value pools, 14 question
   kinds, varied phrasing, and a persisted recent-question memory so the same
   question does not repeat back-to-back or within the last ~90 questions. */
let recentQ=store.get('zibit_v2_recent_q',[]);
if(!Array.isArray(recentQ))recentQ=[];
function rememberQ(key){recentQ.push(key);if(recentQ.length>90)recentQ=recentQ.slice(-90);store.set('zibit_v2_recent_q',recentQ)}
function fresh(scope,gen,keyFn,tries=80,avoid=null){
  let last,lastKey='';
  for(let i=0;i<tries;i++){last=gen();lastKey=scope+':'+keyFn(last);
    if(!recentQ.includes(lastKey)&&!(avoid&&avoid.has(lastKey))){
      rememberQ(lastKey);if(avoid)avoid.add(lastKey);return last}}
  /* Only reached when a tiny pool is genuinely exhausted (e.g. every
     4-bit place value already asked this session). */
  rememberQ(lastKey);if(avoid)avoid.add(lastKey);return last;
}
function genQuestion(type='mixed',diff='easy'){
  const width=diff==='easy'?4:diff==='medium'?8:16;
  const max=2**width-1;
  const types=['guess','flip','convert','arith','logic','ascii','hex','place','shift','not','count','compare','twos','byte'];
  const kind=type==='mixed'?pick(types):type;
  if(kind==='guess'){const v=ri(1,max);
    const prompt=pick([`What is <b>${group4(binStr(v,width))}</b> in decimal?`,
      `Read the register: <b>${group4(binStr(v,width))}</b>. Decimal value?`,
      `These ${width} bits are on/off: <b>${group4(binStr(v,width))}</b>. What number is that?`]);
    return{kind,prompt,answer:String(v),
    why:`Add the place values of the 1 bits: ${binStr(v,width).split('').map((b,i)=>b==='1'?2**(width-1-i):null).filter(Boolean).join(' + ')||'0'} = ${v}.`,input:'number'}}
  if(kind==='flip'){const v=ri(1,max);
    const prompt=pick([`Flip the switches to make <b>${v}</b>.`,`Build <b>${v}</b> with the bit switches.`,`Set the register to <b>${v}</b>.`]);
    return{kind,prompt,target:v,width,why:`${v} in binary is ${group4(binStr(v,width))}.`,input:'bits'}}
  if(kind==='convert'){const from=pick(BASES),to=pick(BASES.filter(b=>b!==from)),v=ri(2,Math.min(max,4095));
    const shown=formatBase(BigInt(v),from);
    return{kind,prompt:`Convert <b>${shown}</b> (${BASE_NAME[from]}) to ${BASE_NAME[to]}.`,answer:formatBase(BigInt(v),to),
    why:`${shown} ${BASE_NAME[from]} = ${v} decimal = ${formatBase(BigInt(v),to)} ${BASE_NAME[to]}.`,input:'text'}}
  if(kind==='arith'){const ob=diff==='easy'?4:diff==='medium'?8:12,om=2**ob-1;
    let a=ri(1,om),b=ri(1,om);const add=Math.random()<.5;
    if(!add&&b>a)[a,b]=[b,a];
    const ans=add?a+b:a-b;
    return{kind,prompt:`Binary ${add?'addition':'subtraction'}: <b>${group4(binStr(a,ob))} ${add?'+':'−'} ${group4(binStr(b,ob))}</b> = ? (decimal)`,answer:String(ans),
    why:`${a} ${add?'+':'−'} ${b} = ${ans}.`,input:'number'}}
  if(kind==='logic'){const lw=diff==='easy'?4:diff==='medium'?8:12,lm=2**lw-1;
    const op=pick(['AND','OR','XOR']),a=ri(0,lm),b=ri(0,lm);
    const ans=op==='AND'?a&b:op==='OR'?a|b:a^b;
    return{kind,prompt:`<b>${group4(binStr(a,lw))} ${op} ${group4(binStr(b,lw))}</b> = ? (decimal)`,answer:String(ans),
    why:`Column by column: ${group4(binStr(ans,lw))} = ${ans}.`,input:'number'}}
  if(kind==='hex'){const v=ri(16,diff==='hard'?4095:255);
    const prompt=pick([`Hex <b>${v.toString(16).toUpperCase()}</b> in decimal?`,
      `A memory address ends in <b>${v.toString(16).toUpperCase()}</b> (hex). Decimal?`]);
    return{kind,prompt,answer:String(v),
    why:`${v.toString(16).toUpperCase()} = ${Math.floor(v/16)}×16 + ${v%16} = ${v}.`,input:'number'}}
  if(kind==='place'){const pos=ri(0,width-1),variant=pick(['worth','which','double','half','pair','sign']);
    if(variant==='which')return{kind,prompt:`Which bit position is worth <b>${2**pos}</b>? (rightmost is bit 0)`,answer:String(pos),
      why:`${2**pos} = 2^${pos}, so it is bit ${pos}.`,input:'number'};
    if(variant==='double'&&pos<width-1)return{kind,prompt:`Bit ${pos} is worth ${2**pos}. What is <b>bit ${pos+1}</b> worth?`,answer:String(2**(pos+1)),
      why:`Each step left doubles: ${2**pos} × 2 = ${2**(pos+1)}.`,input:'number'};
    if(variant==='half'&&pos>0)return{kind,prompt:`Bit ${pos} is worth ${2**pos}. What is <b>bit ${pos-1}</b> worth?`,answer:String(2**(pos-1)),
      why:`Each step right halves: ${2**pos} ÷ 2 = ${2**(pos-1)}.`,input:'number'};
    if(variant==='pair'){const other=ri(0,width-1);if(other!==pos){
      const hi=Math.max(pos,other),lo=Math.min(pos,other);
      return{kind,prompt:`Bits ${hi} and ${lo} are ON, the rest OFF. Decimal value?`,answer:String(2**hi+2**lo),
        why:`${2**hi} + ${2**lo} = ${2**hi+2**lo}.`,input:'number'}}}
    if(variant==='sign')return{kind,prompt:`In a signed ${width}-bit register, what does the <b>leftmost bit</b> count as?`,answer:String(-(2**(width-1))),
      why:`The sign bit counts negative: −2^${width-1} = −${2**(width-1)}.`,input:'number'};
    return{kind,prompt:`In a ${width}-bit register, what is <b>bit ${pos}</b> worth?`,answer:String(2**pos),
      why:`Bit ${pos} is worth 2^${pos} = ${2**pos}.`,input:'number'}}
  if(kind==='shift'){const left=Math.random()<.5,v=ri(2,diff==='hard'?400:60),sh=ri(1,4);
    const ans=left?v*(2**sh):Math.floor(v/(2**sh));
    return{kind,prompt:`<b>${v} ${left?'<<':'>>'} ${sh}</b> = ?`,answer:String(ans),
    why:left?`Each left shift doubles: ${v} × ${2**sh} = ${ans}.`:`Each right shift halves: ${v} ÷ ${2**sh} = ${ans} (remainder dropped).`,input:'number'}}
  if(kind==='not'){const nw=diff==='easy'?4:8,nm=2**nw-1,v=ri(0,nm),ans=nm-v;
    return{kind,prompt:`<b>NOT ${group4(binStr(v,nw))}</b> (${nw}-bit) = ? (decimal)`,answer:String(ans),
    why:`Flip every bit: ${group4(binStr(ans,nw))} = ${ans}.`,input:'number'}}
  if(kind==='count'){const v=ri(1,max),c=binStr(v,width).split('').filter(x=>x==='1').length;
    return{kind,prompt:`How many <b>1 bits</b> are in <b>${group4(binStr(v,width))}</b>?`,answer:String(c),
    why:`Count the ON switches: ${c}.`,input:'number'}}
  if(kind==='compare'){let a=ri(1,max),b=ri(1,max);if(a===b)b=a===max?a-1:a+1;
    const ans=Math.max(a,b);
    return{kind,prompt:`Which is bigger, <b>${group4(binStr(a,width))}</b> or <b>${group4(binStr(b,width))}</b>? Type the bigger one in decimal.`,answer:String(ans),
    why:`${group4(binStr(a,width))} = ${a} and ${group4(binStr(b,width))} = ${b}, so ${ans} wins.`,input:'number'}}
  if(kind==='twos'){const v=-ri(1,127),bin=binStr(256+v,8);
    return{kind,prompt:`Encode <b>${v}</b> in 8-bit two’s complement. Type the 8 bits.`,answer:bin,
    why:`Invert ${group4(binStr(Math.abs(v),8))} then add 1 → ${group4(bin)}.`,input:'text'}}
  if(kind==='byte'){const variant=pick(['bits','bytes','max','count']);
    if(variant==='bits'){const n=ri(2,16);return{kind,prompt:`How many <b>bits</b> are in <b>${n} bytes</b>?`,answer:String(n*8),
      why:`1 byte = 8 bits, so ${n} × 8 = ${n*8}.`,input:'number'}}
    if(variant==='bytes'){const n=pick([16,24,32,40,48,56,64,96,128,256]);return{kind,prompt:`How many <b>bytes</b> are in <b>${n} bits</b>?`,answer:String(n/8),
      why:`${n} ÷ 8 = ${n/8} bytes.`,input:'number'}}
    if(variant==='max'){const w=pick([4,8,16]);return{kind,prompt:`Biggest unsigned value in <b>${w} bits</b>?`,answer:String(2**w-1),
      why:`All ones: 2^${w} − 1 = ${2**w-1}.`,input:'number'}}
    const w=pick([4,8,16]);return{kind,prompt:`How many different values can <b>${w} bits</b> hold?`,answer:String(2**w),
      why:`Each bit doubles the choices: 2^${w} = ${2**w}.`,input:'number'}}
  const pool='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!?@#%&*+-=';
  const ch=pick(pool.split(''));
  const code=ch.charCodeAt(0);
  const prompt=pick([`ASCII code of <b>"${ch}"</b> is ${code}. Type its 8-bit binary.`,
    `The character <b>"${ch}"</b> is stored as ASCII ${code}. Write it as 8 bits.`]);
  return{kind:'ascii',prompt,answer:binStr(code,8),
    why:`${code} = ${group4(binStr(code,8))}.`,input:'text'};
}
function makeQuestion(type='mixed',diff='easy',avoid=null){
  return fresh('q',()=>genQuestion(type,diff),q=>{
    const bold=[...q.prompt.matchAll(/<b>(.*?)<\/b>/g)].map(m=>m[1].replace(/<[^>]+>/g,''));
    return q.kind+'|'+(bold.join('|')||q.prompt.replace(/<[^>]+>/g,''))+'|'+(q.answer||q.target||'');
  },80,avoid);
}
function questionHTML(q){
  if(q.input==='bits')return `<div class="bench stage-bench q-bench">
    <div class="bench-corners"><span class="corner-label">MSB</span><span class="bench-mid">${pxIcon('terminal')} Tap any bit</span><span class="pg-bench-width">${q.width}-BIT</span><span class="corner-label">LSB</span></div>
    <div id="qRegister" data-width="${q.width}">${registerHTML(0n,q.width,false,'q-bit')}</div>
    <div class="sum-line" id="qSum">${sumHTML(0n,q.width,false)}</div></div>`;
  const hint=q.kind==='twos'||q.kind==='ascii'?'Type exactly 8 bits — spaces are okay.'
    :q.kind==='convert'?'Type the value only — no 0x or base prefix needed.'
    :q.input==='number'?'Type a decimal number.':'Type your answer.';
  return `<div class="field answer-field"><label for="qAnswer">YOUR ANSWER</label>
    <input id="qAnswer" autocomplete="off" spellcheck="false" placeholder="Type your answer" ${q.input==='number'?'inputmode="numeric"':''}>
    <span class="pg-field-hint">${hint}</span></div>`;
}
function bindQuestion(panel,q,onAnswer){
  if(q.input==='bits'){
    let pattern=0n,done=false;
    bindRegister(panel.querySelector('#qRegister'),'q-bit',pos=>{
      if(done)return;pattern^=(1n<<BigInt(pos));sfx('flip');
      panel.querySelector('#qRegister').innerHTML=registerHTML(pattern,q.width,false,'q-bit',true);
      panel.querySelector('#qSum').innerHTML=sumHTML(pattern,q.width,false);
      if(Number(pattern)===q.target){done=true;onAnswer(true)}
    });
    return;
  }
  const input=panel.querySelector('#qAnswer');
  let locked=false;
  const submit=()=>{
    if(locked)return;
    if(!input.value.trim()){input.focus();input.classList.add('is-empty');
      setTimeout(()=>input.classList.remove('is-empty'),700);return}
    locked=true;
    let given=input.value.trim().toUpperCase().replace(/[\s_]/g,'').replace(/^#/,'').replace(/^0X/,'');
    let want=q.answer.toUpperCase().replace(/[\s_]/g,'');
    if(q.kind==='convert'){given=given.replace(/^0+(?=.)/,'');want=want.replace(/^0+(?=.)/,'')}
    const ok=given===want||(q.input==='number'&&/^-?\d+$/.test(given)&&Number(given)===Number(want));
    input.disabled=true;
    const btn=panel.querySelector('#qSubmit');if(btn)btn.disabled=true;
    onAnswer(ok,input.value.trim());
  };
  panel.querySelector('#qSubmit').addEventListener('click',submit);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
  if(matchMedia('(min-width:760px) and (pointer:fine)').matches)input.focus();
}

let arenaCleanup=null;
function renderChallenges(){
  const tl=lang==='tl';
  const prefs=store.get('zibit_v2_arena_prefs',{});
  let type=['mixed','guess','flip','convert','arith','logic','ascii','hex'].includes(prefs.type)?prefs.type:'mixed';
  let diff=['easy','medium','hard'].includes(prefs.diff)?prefs.diff:'easy';
  let timed=prefs.timed!==false,session=null;
  const savePrefs=()=>store.set('zibit_v2_arena_prefs',{type,diff,timed});
  const TYPES=[['mixed','Mixed','all kinds'],['guess','Guess','read the bits'],['flip','Flip','build target'],
    ['convert','Convert','change base'],['arith','Arithmetic','add / subtract'],['logic','Bitwise','AND OR XOR'],
    ['ascii','ASCII','letters = bytes'],['hex','Hex','base 16']];
  const typeName=()=>TYPES.find(x=>x[0]===type)[1];
  const diffName=()=>diff==='easy'?'Easy · 4-bit':diff==='medium'?'Medium · 8-bit':'Hard · 16-bit';
  $('#app').innerHTML=pageHead('Zibit · '+t('practice'),t('challenges'),
    tl?'Sampung random na tanong bawat run — hulaan, i-flip, i-convert, kwentahin. May paliwanag agad, at hindi nauulit ang tanong sa isang session.'
      :'Ten random questions every run — guess, flip, convert, compute. Instant explanations, and no question repeats inside a session.',
    SPRITE_SWORD)+`
  <section class="pg-controls arena-controls" id="arenaSetup" aria-label="${tl?'Mga control ng Challenge Arena':'Challenge Arena controls'}">
    <div class="pg-ctl-group">
      <div class="pg-control-head"><span class="c-label">${pxIcon('trophy')} ${tl?'Uri ng tanong':'Question type'}</span>
      <span class="pg-control-note">${tl?'Mixed = lahat ng uri, random':'Mixed shuffles every kind'}</span></div>
      <div class="segmented arena-type-seg" id="arenaType" role="group" aria-label="${tl?'Uri ng tanong':'Question type'}">
        ${TYPES.map(([v,l,sub])=>`<button type="button" data-v="${v}" class="${v===type?'active':''}" aria-pressed="${v===type}"><b>${l}</b><small>${sub}</small></button>`).join('')}
      </div>
    </div>
    <div class="pg-controls-bottom arena-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${tl?'Hirap':'Difficulty'}</span>
        <span class="pg-control-note">${tl?'Mas malapad, mas malaking numero':'Wider bits, bigger numbers'}</span></div>
        <div class="segmented arena-diff-seg" id="arenaDiff" role="group" aria-label="${tl?'Hirap':'Difficulty'}">
          ${[['easy','Easy','4-bit'],['medium','Medium','8-bit'],['hard','Hard','16-bit']].map(([v,l,sub])=>
            `<button type="button" data-v="${v}" class="${v===diff?'active':''}" aria-pressed="${v===diff}"><b>${l}</b><small>${sub}</small></button>`).join('')}
        </div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('terminal')} Timer</span>
        <span class="pg-control-note">${tl?'Buong session ang oras':'One clock for all 10'}</span></div>
        <div class="segmented arena-timer-seg" id="arenaTimer" role="group" aria-label="Timer">
          <button type="button" data-v="timed" class="${timed?'active':''}" aria-pressed="${timed}"><b>60s</b><small>${tl?'may oras':'timed'}</small></button>
          <button type="button" data-v="untimed" class="${timed?'':'active'}" aria-pressed="${!timed}"><b>∞</b><small>${tl?'walang oras':'no timer'}</small></button>
        </div>
      </div>
    </div>
    <button type="button" class="btn primary big-btn arena-start" id="arenaStart">${pxIcon('play')}<span>${tl?'Simulan ang 10 tanong':'Start 10 questions'}</span></button>
  </section>
  ${canvasDivider('ARENA CANVAS')}
  <section class="stage-panel arena-stage" id="arenaStage"></section>`;
  icons();
  const statsHTML=()=>{
    const pr=progressData();
    return infoCells([
      ['check',tl?'NASAGOT':'ANSWERED',pr.answered||0],
      ['star',tl?'TAMA':'CORRECT',pr.correct||0],
      ['zap','ACCURACY',(pr.answered?Math.round(100*pr.correct/pr.answered):0)+'%'],
      ['fire','STREAK',pr.best||0]],'arena-stats');
  };
  function showReady(){
    $('#arenaStage').innerHTML=`
    <div class="arena-ready">
      <span class="stage-sprite-tile"><img class="stage-sprite" src="${SPRITE_SWORD}" alt=""></span>
      <div class="arena-ready-copy"><h2>${tl?'Handa na ang arena':'Your arena is ready'}</h2>
      <p>${tl?'Sampung tanong, paliwanag pagkatapos ng bawat sagot. Ang maling sagot ay babalikan sa review sa dulo.'
        :'Ten questions, an explanation after every answer, and a review of your misses at the end.'}</p></div>
    </div>
    ${infoCells([
      ['trophy',tl?'URI':'TYPE',typeName()],
      ['zap',tl?'HIRAP':'LEVEL',diffName().split(' · ')[0]],
      ['binary','BITS',diffName().split(' · ')[1]],
      ['terminal','TIMER',timed?'60s':'∞']],'arena-ready-info')}
    <div class="quest-box arena-rule-box"><span class="quest-label">${pxIcon('star')} ${tl?'PATAKARAN':'RULE'}</span>
      <span class="quest-goal">${tl?'Hindi nauulit ang tanong sa loob ng session, at iniiwasan din ang mga huling tanong mo sa Arena, Boss at Endless.'
        :'No question repeats inside a session, and your recent Arena, Boss and Endless questions are avoided too.'}</span></div>
    <div class="pg-card-head arena-life-head"><h2>${tl?'Lifetime stats':'Lifetime stats'}</h2><span>${tl?'Sa device na ito':'Saved on this device'}</span></div>
    ${statsHTML()}`;
    icons();
  }
  showReady();
  const seg=(id,fn)=>{const el=document.getElementById(id);el.addEventListener('click',e=>{
    const b=e.target.closest('[data-v]');if(!b)return;
    [...el.children].forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});
    sfx('flip');fn(b.dataset.v,b,e);if(!session)showReady();
  })};
  seg('arenaType',v=>{type=v;savePrefs()});seg('arenaDiff',v=>{diff=v;savePrefs()});seg('arenaTimer',v=>{timed=v==='timed';savePrefs()});
  function stopTimers(s){
    if(!s)return;clearInterval(s.timer);clearTimeout(s.timeout);s.timer=null;s.timeout=null;
  }
  function startClock(){
    if(!timed||!session)return;
    const mine=session;
    mine.deadline=Date.now()+mine.time*1000;
    clearInterval(mine.timer);
    mine.timer=setInterval(()=>{
      if(session!==mine)return;
      mine.time=Math.max(0,Math.ceil((mine.deadline-Date.now())/1000));
      const el=$('#arenaTimeVal');if(el)el.textContent=mine.time+'s';
      const cell=$('#arenaTimeCell');if(cell)cell.classList.toggle('is-urgent',mine.time<=10);
      if(mine.time<=0)finish(true);
    },250);
  }
  function startSession(){
    if(session)stopTimers(session);
    session={i:0,score:0,correct:0,streak:0,best:0,time:60,missed:[],timer:null,timeout:null,
      seen:new Set(),answered:false,currentQ:null,deadline:0};
    const mine=session;
    arenaCleanup=()=>{if(session===mine){stopTimers(mine);session=null}};
    $('#arenaSetup').hidden=true;
    startClock();
    ask();sfx('coin');
    $('#arenaStage').scrollIntoView({behavior:settings.motion==='full'?'smooth':'instant',block:'start'});
  }
  $('#arenaStart').addEventListener('click',startSession);
  function finish(timeUp=false){
    if(!session)return;stopTimers(session);
    const s=session;session=null;arenaCleanup=null;
    if(timeUp&&s.currentQ&&!s.answered&&s.i<10)s.missed.push(s.currentQ);
    const acc=Math.round(100*s.correct/Math.max(1,s.i));
    $('#arenaStage').innerHTML=`
    <div class="arena-end">
      <span class="stage-sprite-tile arena-end-tile"><img class="stage-sprite" data-zibi src="${SPRITE_ZIBI_CELEBRATE}" alt=""></span>
      <div class="arena-ready-copy"><h2>${timeUp?(tl?'Ubusan ng oras':'Time up'):(tl?'Tapos ang session':'Session complete')}</h2>
      <p>${!timeUp&&s.correct===10?(tl?'Perpektong run — walang mali!':'Perfect run — no misses!')
        :tl?'Balikan ang mga mali sa ibaba, tapos bagong set naman.':'Review the misses below, then run a fresh set.'}</p></div>
    </div>
    ${infoCells([
      ['trophy','SCORE',s.score],['check',tl?'TAMA':'CORRECT',s.correct+'/10'],
      ['terminal',tl?'NASAGOT':'ANSWERED',s.i+'/10'],['fire','BEST',s.best]],'arena-end-info')}
    <p class="arena-end-note">${tl?'Accuracy':'Accuracy'} ${acc}% · ${typeName()} · ${diffName()} · ${timed?'60s':(tl?'walang timer':'no timer')}${timeUp?' · '+(tl?'ubusan ng oras':'time up'):''}</p>
    ${s.missed.length?`<div class="review-list"><div class="pg-card-head"><h2>${tl?'Balikan ang mga mali':'Review your misses'}</h2><span>${s.missed.length} ${tl?'tanong':'question'+(s.missed.length===1?'':'s')}</span></div>
      ${s.missed.map((m,i)=>`<div class="review-row"><span class="quest-label">${pxIcon('star')} QUESTION ${i+1}</span>
        <span class="review-q">${m.prompt}</span><b>${esc(m.why)}</b></div>`).join('')}</div>`:''}
    <div class="arena-end-actions">
      <button type="button" class="btn primary" id="arenaAgain">${pxIcon('shuffle')}<span>${tl?'Maglaro ulit — bagong tanong':'Play again — new questions'}</span></button>
      <button type="button" class="btn" id="arenaBack">${pxIcon('settings-cog')}<span>${tl?'Baguhin ang setup':'Change setup'}</span></button>
    </div>`;
    icons();if(s.correct>=7)confetti();sfx('win');
    $('#arenaAgain').addEventListener('click',startSession);
    $('#arenaBack').addEventListener('click',()=>{
      $('#arenaSetup').hidden=false;showReady();
      $('#arenaSetup').scrollIntoView({behavior:settings.motion==='full'?'smooth':'instant',block:'start'});
    });
  }
  function ask(){
    if(!session)return;
    if(session.i>=10){finish();return}
    session.answered=false;
    const q=makeQuestion(type,diff,session.seen);session.currentQ=q;
    const kindLabel=q.kind==='twos'?"TWO'S COMPLEMENT":q.kind.toUpperCase();
    $('#arenaStage').innerHTML=`
    ${infoCells([
      ['star','QUESTION',(session.i+1)+'/10'],
      ['terminal','TIME',`<span id="arenaTimeVal">${timed?session.time+'s':'∞'}</span>`],
      ['trophy','SCORE',session.score],
      ['fire','STREAK',session.streak]],'arena-hud')}
    ${progressBar(session.i*10,tl?'Progress ng session':'Session progress')}
    <div class="boss-q arena-q"><span class="quest-label">${pxIcon('star')} QUESTION ${session.i+1}/10 · ${kindLabel}</span>
      <span class="boss-q-text">${q.prompt}</span></div>
    ${questionHTML(q)}
    ${q.input==='bits'?'':'<button type="button" class="btn primary q-submit" id="qSubmit">'+pxIcon('check')+'<span>'+(tl?'I-check ang sagot':'Check answer')+'</span></button>'}
    <p class="quest-feedback arena-feedback" id="qFeedback" role="status"></p>
    <button type="button" class="btn arena-quit" id="arenaQuit">${pxIcon('settings-cog')}<span>${tl?'Huminto at baguhin ang setup':'Quit and change setup'}</span></button>`;
    const timeCell=$('#arenaStage .arena-hud .hud-cell:nth-child(2)');
    if(timeCell){timeCell.id='arenaTimeCell';timeCell.classList.toggle('is-urgent',timed&&session.time<=10)}
    icons();
    $('#arenaQuit').addEventListener('click',()=>{
      if(session)stopTimers(session);session=null;arenaCleanup=null;
      $('#arenaSetup').hidden=false;showReady();
      $('#arenaSetup').scrollIntoView({behavior:settings.motion==='full'?'smooth':'instant',block:'start'});
    });
    bindQuestion($('#arenaStage'),q,(ok,given)=>{
      if(!session||session.answered)return;session.answered=true;
      const mine=session;
      /* Pause the clock while the explanation is on screen. */
      if(timed){mine.time=Math.max(0,Math.ceil((mine.deadline-Date.now())/1000));clearInterval(mine.timer);mine.timer=null}
      session.i++;recordAnswer(ok,ok?session.streak+1:session.streak);
      if(ok){session.correct++;session.streak++;session.best=Math.max(session.best,session.streak);
        session.score+=100+session.streak*10;
        feedback($('#qFeedback'),true,(tl?'Tama! ':'Correct! ')+q.why)}
      else{session.streak=0;session.missed.push(q);
        feedback($('#qFeedback'),false,(tl?'Hindi pa':'Not quite')+(given?` — ${tl?'sagot mo':'you said'} ${given}`:'')+'. '+q.why)}
      const fb=$('#qFeedback');
      const nextBtn=document.createElement('button');
      nextBtn.type='button';nextBtn.className='btn primary arena-next';
      nextBtn.innerHTML=pxIcon('arrow-right')+'<span>'+(mine.i>=10?(tl?'Tingnan ang resulta':'See results'):(tl?'Susunod na tanong':'Next question'))+'</span>';
      fb.after(nextBtn);icons();
      const goNext=()=>{if(session!==mine)return;clearTimeout(mine.timeout);startClock();ask()};
      nextBtn.addEventListener('click',goNext);
      mine.timeout=setTimeout(goNext,ok?2600:5200);
    });
  }
}

/* ---------- Learn ---------- */
const LESSONS=[
 {id:'number-systems',title:'Number systems',mins:3,sprite:()=>SPRITE_COIN,outcome:'Read binary, octal, decimal and hex as the same value in different clothes.',
  body:[['One value, four writings','Decimal uses 10 digits, binary 2, octal 8, hex 16. The value does not change — only the symbols. 42 decimal = 101010 binary = 52 octal = 2A hex.'],['Why computers use binary','A transistor is reliably on or off. Two states means two digits, so everything inside a computer is built from 0s and 1s. Hex is just a short way to write groups of 4 bits.']],
  mistake:'Thinking hex letters are values over 255. A–F are just digits worth 10–15.',try:'#number-lab?tab=convert&from=10&to=16&value=42',tryLabel:'Convert 42'},
 {id:'binary',title:'Understanding binary',mins:3,sprite:()=>SPRITE_CHIP,outcome:'Flip bits and predict the decimal value before you look.',
  body:[['Bits and bytes','One bit holds 0 or 1. Eight bits make a byte, which can hold 256 different values, 0 to 255.'],['Reading a byte','10101010 means the 128, 32, 8 and 2 switches are on: 128+32+8+2 = 170.']],
  mistake:'Reading binary left-to-right as biggest-last. The leftmost bit is worth the most.',try:'#playground?bits=8&value=170',tryLabel:'Open 170'},
 {id:'bin-to-dec',title:'Binary to decimal',mins:4,sprite:()=>SPRITE_BOLT,outcome:'Convert any byte to decimal using place values.',
  body:[['Place values double','From the right: 1, 2, 4, 8, 16, 32, 64, 128. Each position is worth double its right neighbour.'],['Add the ones','1101 = 8+4+0+1 = 13. Ignore the zeros, add the rest.']],
  mistake:'Counting positions from 1 instead of 0. The rightmost bit is bit 0, worth 2^0 = 1.',try:'#levels?level=2',tryLabel:'Place values'},
 {id:'dec-to-hex',title:'Decimal to hexadecimal',mins:4,sprite:()=>SPRITE_GEM,outcome:'Convert decimal to hex and back without a calculator.',
  body:[['Hex digits','0–9 then A=10, B=11, C=12, D=13, E=14, F=15. One hex digit is exactly 4 bits.'],['Repeated division','Divide by 16, keep remainders, read them bottom-up. 255 ÷ 16 = 15 r15 → FF.']],
  mistake:'Writing 10 instead of A. In hex, 10 means sixteen.',try:'#number-lab?tab=convert&from=10&to=16&value=255',tryLabel:'255 to hex'},
 {id:'arithmetic',title:'Binary arithmetic',mins:5,sprite:()=>SPRITE_CALC,outcome:'Add and subtract in binary with carries and borrows.',
  body:[['Addition rules','0+0=0, 0+1=1, 1+1=10 (write 0, carry 1), 1+1+1=11 (write 1, carry 1). Solve right to left.'],['Subtraction','Borrow from the left neighbour when a column cannot pay, exactly like decimal subtraction.']],
  mistake:'Forgetting the carry into the next column — it changes every column after it.',try:'#number-lab?tab=arith',tryLabel:'Carry columns'},
 {id:'signed',title:'Signed and unsigned',mins:4,sprite:()=>SPRITE_SHIELD,outcome:'Explain why 11111111 can mean 255 or −1.',
  body:[['Unsigned','Every bit adds value. 8-bit range: 0 to 255.'],['Signed','The leftmost bit is the sign bit and counts negative. 8-bit range: −128 to 127. Same bits, different reading.']],
  mistake:'Assuming a byte has one true value. The type decides the meaning.',try:'#playground?bits=8&value=255&signed=1',tryLabel:'255 → −1'},
 {id:'twos',title:"Two's complement",mins:5,sprite:()=>SPRITE_KEY,outcome:'Encode and decode negative numbers in any width.',
  body:[['Encode','Write the positive value, invert every bit, add 1. −5 in 8-bit: 00000101 → 11111010 → 11111011.'],['Decode','If the sign bit is 1, its place value is negative: −128+64+32+16+8+0+2+1 = −5.']],
  mistake:'Inverting without adding 1 — that is one\u2019s complement, a different (older) system.',try:'#number-lab?tab=twos',tryLabel:'Encode −5'},
 {id:'bitwise',title:'Bitwise operations',mins:5,sprite:()=>SPRITE_FLASK,outcome:'Predict AND, OR, XOR, NOT and shift results column by column.',
  body:[['AND OR XOR','AND needs both 1. OR needs at least one 1. XOR needs them different. Each column is independent.'],['Shifts','Left shift doubles, right shift halves. Bits that fall off the end are lost.']],
  mistake:'Confusing bitwise AND (&) with logical AND (&&) in code. One works per-bit, the other per-boolean.',try:'#logic-lab?op=XOR',tryLabel:'XOR columns'},
 {id:'ascii',title:'ASCII representation',mins:3,sprite:()=>SPRITE_BOOK,outcome:'Encode text as bytes and decode bytes back to text.',
  body:[['Letters are numbers','A=65, B=66, a=97, space=32, 0=48. Each character is one byte in ASCII.'],['Beyond ASCII','Emoji and most world scripts need UTF-8, which uses 2–4 bytes per character while staying compatible with ASCII.']],
  mistake:'Thinking "5" the character equals 5 the number. Character 5 is code 53.',try:'#text-lab?mode=encode&text=Zibi',tryLabel:'Encode name'},
];
const LESSON_SHORT={'number-systems':'Number systems','binary':'Binary','bin-to-dec':'Binary → decimal','dec-to-hex':'Decimal → hex','arithmetic':'Binary arithmetic','signed':'Signed / unsigned','twos':"Two's complement",'bitwise':'Bitwise ops','ascii':'ASCII'};
const shortTitle=l=>LESSON_SHORT[l.id]||l.title;
function renderLearn(params){
  const tl=lang==='tl';
  const id=params&&params.get('lesson');
  const lesson=LESSONS.find(l=>l.id===id);
  const p=progressData();
  const doneCount=p.lessonsDone.length;
  const totalMins=LESSONS.reduce((a,l)=>a+l.mins,0);
  const nextLesson=LESSONS.find(l=>!p.lessonsDone.includes(l.id));
  if(!lesson){
    $('#app').innerHTML=pageHead('Zibit · '+t('practice'),t('learn'),
      tl?'Siyam na maiikling lesson. Bawat isa ay may Try It Yourself na nagbubukas ng totoong tool na may sample na.'
        :'Nine short lessons. Each one ends with a Try It Yourself that opens the real tool with a sample loaded.',
      SPRITE_BOOK)+`
    <section class="pg-controls learn-summary" aria-label="${tl?'Progress sa lessons':'Lesson progress'}">
      <div class="pg-control-head"><span class="c-label">${pxIcon('book-open')} ${tl?'Progress mo':'Your progress'}</span>
      <span class="pg-control-note">${doneCount}/9 ${tl?'tapos':'complete'}</span></div>
      ${infoCells([
        ['check',tl?'TAPOS':'DONE',doneCount+'/9',doneCount===9?'is-done':''],
        ['zap',tl?'PORSYENTO':'COMPLETE',Math.round(100*doneCount/9)+'%'],
        ['terminal',tl?'ORAS':'TIME',totalMins+' min'],
        ['star',tl?'SUSUNOD':'NEXT',nextLesson?'L'+(LESSONS.indexOf(nextLesson)+1):'★']],'learn-summary-info')}
      ${progressBar(100*doneCount/9,tl?'Progress sa lessons':'Lesson progress')}
      <a class="btn primary learn-continue" href="#learn?lesson=${(nextLesson||LESSONS[0]).id}">${pxIcon('play')}<span>${
        nextLesson?(doneCount?(tl?'Ituloy: ':'Continue: '):(tl?'Simulan: ':'Start: '))+shortTitle(nextLesson)
          :(tl?'Balikan: Lesson 1':'Review: Lesson 1')}</span>${pxIcon('arrow-right')}</a>
    </section>
    ${canvasDivider(tl?'MAPA NG LESSONS':'LESSON MAP')}
    <div class="lesson-list">${LESSONS.map((l,i)=>{
      const done=p.lessonsDone.includes(l.id);
      return `<a class="lesson-row ${done?'done':''}" href="#learn?lesson=${l.id}" aria-label="${tl?'Lesson':'Lesson'} ${i+1}: ${l.title}${done?', '+(tl?'tapos na':'completed'):''}">
        <span class="lesson-sprite-tile"><img class="lesson-sprite" src="${l.sprite()}" alt=""></span>
        <span class="lesson-main"><span class="lesson-kicker">LESSON ${i+1} · ${l.mins} MIN</span>
        <h3>${l.title}</h3><p>${l.outcome}</p></span>
        <span class="lesson-state ${done?'done':''}">${done?'★ '+(tl?'TAPOS':'DONE'):(tl?'SIMULA':'START')}</span>
        <span class="t-arrow-wrap">${pxIcon('arrow-right',' t-arrow')}</span></a>`}).join('')}</div>`;
    icons();
    if(id)toast(tl?'Walang lesson na “'+id+'” — ito ang lahat.':'No lesson called “'+id+'” — here are all nine.');
    return;
  }
  const idx=LESSONS.indexOf(lesson),done=p.lessonsDone.includes(lesson.id);
  const EXAMPLES={
    'number-systems':'42₁₀ = 101010₂ = 52₈ = 2A₁₆',
    'binary':'10101010₂ = 128 + 32 + 8 + 2 = 170',
    'bin-to-dec':'1101₂ = 8 + 4 + 0 + 1 = 13',
    'dec-to-hex':'255 ÷ 16 = 15 r15  →  FF₁₆',
    'arithmetic':'1011 + 0110 = 10001  (11 + 6 = 17)',
    'signed':'11111111 = 255 unsigned · −1 signed',
    'twos':'−5 → 00000101 → 11111010 → 11111011',
    'bitwise':'1010 XOR 1100 = 0110',
    'ascii':'“A” = 65 = 0100 0001'};
  $('#app').innerHTML=pageHead(`Zibit · ${t('learn')} · ${tl?'Lesson':'Lesson'} ${idx+1}/9`,lesson.title,lesson.outcome,lesson.sprite())+`
  <a class="btn learn-all-top" href="#learn">${pxIcon('book-open')}<span>${tl?'Lahat ng lessons':'All lessons'}</span></a>
  ${infoCells([
    ['book-open','LESSON',(idx+1)+'/9'],
    ['terminal',tl?'ORAS':'TIME',lesson.mins+' min'],
    ['check','STATUS',done?'★ '+(tl?'TAPOS':'DONE'):(tl?'BUKAS':'OPEN'),done?'is-done':''],
    ['arrow-right',tl?'SUSUNOD':'NEXT',idx<LESSONS.length-1?'L'+(idx+2):'★']],'learn-lesson-info')}
  ${progressBar(100*(idx+1)/9,tl?'Posisyon sa lessons':'Position in lessons')}
  ${canvasDivider(tl?'CANVAS NG LESSON':'LESSON CANVAS')}
  <article class="lesson-body">
    <div class="quest-box lesson-key-box"><span class="quest-label">${pxIcon('star')} ${tl?'PANGUNAHING IDEA':'KEY IDEA'}</span>
      <span class="quest-goal">${lesson.outcome}</span></div>
    ${lesson.body.map(([h,b],i)=>`<section class="lesson-card">
      <div class="lesson-card-head"><span class="idx-chip">${String(i+1).padStart(2,'0')}</span><h2>${h}</h2></div>
      <p>${b}</p></section>`).join('')}
    <section class="lesson-example"><span class="quest-label">${pxIcon('terminal')} ${tl?'HALIMBAWA':'WORKED EXAMPLE'}</span>
      <b>${EXAMPLES[lesson.id]||''}</b></section>
    <div class="mistake-box"><span class="quest-label">${pxIcon('square-alert')} ${tl?'MADALAS NA MALI':'COMMON MISTAKE'}</span><p>${lesson.mistake}</p></div>
    ${lesson.id==='ascii'?`<section class="ref-box"><h2>${tl?'Kumpletong ASCII reference':'Complete ASCII reference'}</h2>
      <p>${tl?'128 codes ang ASCII, 0–127: 33 control codes (0–31 at 127) at 95 printable characters (32–126). Nasa Cheat Sheet ang buong table — hindi kailangang kabisaduhin, hanapin lang ang code.'
        :'ASCII is 128 codes, 0–127: 33 control codes (0–31 and 127) plus 95 printable characters (32–126). The full table lives in the Cheat Sheet — no need to memorize it, just look codes up.'}</p>
      <div class="ref-actions">
        <a class="btn primary" href="#cheat-sheet?section=ascii">${pxIcon('bulletlist')}<span>ASCII table (0–127)</span></a>
        <a class="btn" href="https://developer.mozilla.org/en-US/docs/Glossary/ASCII" target="_blank" rel="noopener"><span>MDN: ASCII ↗</span></a>
        <a class="btn" href="http://www.unicode.org/Public/UCD/latest/charts/nameslist/0000/" target="_blank" rel="noopener"><span>Unicode chart ↗</span></a>
      </div></section>`:''}
    <section class="lesson-actions" aria-label="${tl?'Mga aksyon sa lesson':'Lesson actions'}">
      <a class="btn primary lesson-try" href="${lesson.try}">${pxIcon('play')}<span>${tl?'Subukan':'Try it'}: ${lesson.tryLabel}</span>${pxIcon('arrow-right')}</a>
      <button type="button" class="btn lesson-done-btn ${done?'is-done':''}" id="lessonDone" aria-pressed="${done}">
        ${pxIcon('check')}<span>${done?(tl?'Tapos — bawiin':'Completed — undo'):(tl?'Markahang tapos':'Mark complete')}</span></button>
    </section>
    <nav class="lesson-nav" aria-label="${tl?'Navigation ng lessons':'Lesson navigation'}">
      ${idx<LESSONS.length-1
        ?`<a class="btn primary lesson-next" href="#learn?lesson=${LESSONS[idx+1].id}"><span>${tl?'Susunod':'Next'}: ${shortTitle(LESSONS[idx+1])}</span>${pxIcon('arrow-right')}</a>`
        :`<a class="btn primary lesson-next" href="#learn">${pxIcon('book-open')}<span>${tl?'Tapos — lahat ng lessons':'All done — lessons'}</span></a>`}
      <div class="lesson-nav-row">
        ${idx>0?`<a class="btn" href="#learn?lesson=${LESSONS[idx-1].id}" aria-label="${tl?'Nakaraang lesson':'Previous lesson'}: ${LESSONS[idx-1].title}"><span>← ${tl?'Nakaraan':'Previous'}</span></a>`
          :`<span class="btn is-disabled" aria-hidden="true"><span>← ${tl?'Simula':'Start'}</span></span>`}
        <a class="btn" href="#learn">${pxIcon('book-open')}<span>${tl?'Lahat':'All lessons'}</span></a>
      </div>
    </nav>
  </article>`;
  icons();
  $('#lessonDone').addEventListener('click',e=>{
    const pr=progressData();
    const at=pr.lessonsDone.indexOf(lesson.id);
    if(at>=0){pr.lessonsDone.splice(at,1);saveProgress(pr);toast(tl?'Minarkahang hindi pa tapos':'Marked not complete')}
    else{pr.lessonsDone.push(lesson.id);saveProgress(pr);confetti();sfx('win');
      toast(tl?'Lesson tapos!':'Lesson complete!')}
    renderLearn(new URLSearchParams('lesson='+lesson.id));
  });
}

/* ---------- Cheat Sheet ---------- */
function renderCheatSheet(params){
  const tl=lang==='tl';
  const ASCII_CTRL=['NUL','SOH','STX','ETX','EOT','ENQ','ACK','BEL','BS','HT','LF','VT','FF','CR','SO','SI','DLE','DC1','DC2','DC3','DC4','NAK','SYN','ETB','CAN','EM','SUB','ESC','FS','GS','RS','US'];
  const asciiChar=c=>c<32?ASCII_CTRL[c]:c===32?'␣':c===127?'DEL':String.fromCharCode(c);
  const ASCII_WORDS={0:'nul null',7:'bel bell',8:'bs backspace',9:'ht tab horizontal',10:'lf newline line feed enter',
    13:'cr carriage return enter',27:'esc escape',32:'space blank',48:'zero digit',65:'capital a letter',
    97:'lowercase a letter',127:'del delete'};
  const asciiRows=Array.from({length:128},(_,c)=>`<tr data-ascii="${esc((asciiChar(c)+' '+c+' '+c.toString(16)+' '+binStr(c,8)+' '+(ASCII_WORDS[c]||'')).toLowerCase())}">
    <td>${esc(asciiChar(c))}</td><td>${c}</td><td>${c.toString(16).toUpperCase().padStart(2,'0')}</td><td>${group4(binStr(c,8))}</td></tr>`).join('');
  const placeTable=(bits,worth,signed)=>`<div class="ref-scroll cheat-table-wrap"><table class="ref cheat-table cheat-place">
    <thead><tr><th>${tl?'Bit':'Bit'}</th>${bits.map(b=>`<th>${b}</th>`).join('')}</tr></thead>
    <tbody><tr><td>${tl?'Halaga':'Worth'}</td>${worth.map(v=>`<td>${v}</td>`).join('')}</tr>
    <tr><td>Signed</td>${signed.map(v=>`<td>${v}</td>`).join('')}</tr></tbody></table></div>`;
  const ruleRows=rows=>`<div class="cheat-rules">${rows.map(([label,text])=>
    `<div class="cheat-rule"><span class="cheat-rule-label">${label}</span><p>${text}</p></div>`).join('')}</div>`;
  const secHead=(n,title,sub)=>`<div class="cheat-sec-head"><span class="idx-chip">${n}</span>
    <div><h2>${title}</h2><p>${sub}</p></div></div>`;
  const sections=[
    ['Place values','place values powers two 128 64 32 16 8 4 2 1 signed 255 byte max'],
    ['0–15 table','table decimal binary octal hex 0 15 f fifteen'],
    ['Conversions','conversion methods group divide expand binary hex octal decimal'],
    ['Arithmetic','arithmetic addition subtraction carry borrow rules overflow'],
    ["Two's complement",'twos complement negative signed range invert add one encode decode'],
    ['Truth tables','truth tables and or xor not bitwise'],
    ['ASCII','ascii character codes letters numbers control nul del complete 0 127 newline space tab escape']];
  $('#app').innerHTML=pageHead('Zibit · '+t('practice'),t('cheat'),
    tl?'Lahat para sa exam sa isang page. Hanapin, i-print, o kopyahin ang kailangan mo.'
      :'Everything for the exam on one page. Search it, print it, copy from it.',SPRITE_CHEST)+`
  <section class="pg-controls cheat-controls" aria-label="${tl?'Mga control ng Cheat Sheet':'Cheat Sheet controls'}">
    <div class="pg-controls-bottom cheat-controls-bottom">
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('file-text')} ${tl?'Hanapin sa sheet':'Search the sheet'}</span>
        <span class="pg-control-note" id="cheatCount" role="status"></span></div>
        <div class="field cheat-search"><label class="sr-only" for="cheatSearch">${tl?'Hanapin sa sheet':'Search the sheet'}</label>
        <input id="cheatSearch" placeholder="${tl?'subukan: carry, XOR, A, 255…':'try: carry, XOR, A, 255…'}" autocomplete="off"></div>
      </div>
      <div class="pg-ctl-group">
        <div class="pg-control-head"><span class="c-label">${pxIcon('zap')} ${tl?'Mabilisang galaw':'Quick moves'}</span></div>
        <div class="cheat-quick">
          <button type="button" class="btn" id="cheatPrint">${pxIcon('file-text')}<span>${tl?'I-print ang sheet':'Print sheet'}</span></button>
          <button type="button" class="btn" id="cheatClear">${pxIcon('eraser')}<span>${tl?'I-clear ang hanap':'Clear search'}</span></button>
        </div>
      </div>
    </div>
    <div class="pg-ctl-group cheat-jump-group">
      <div class="pg-control-head"><span class="c-label">${pxIcon('bulletlist')} ${tl?'Tumalon sa section':'Jump to a section'}</span></div>
      <div class="cheat-chips">${sections.map(([label],i)=>
        `<button type="button" class="chip-btn" data-cheat-jump="${i}">${label}</button>`).join('')}</div>
    </div>
  </section>
  ${canvasDivider(tl?'CANVAS NG REFERENCE':'REFERENCE CANVAS')}
  <div id="cheatSections">
  <section class="cheat-sec" data-search="${sections[0][1]}">
    ${secHead('01',tl?'Place values (8-bit)':'Place values (8-bit)',
      tl?'Dumodoble ang halaga sa bawat hakbang pakaliwa. Sa signed, negative ang pinakakaliwang bit.'
        :'Each step left doubles the worth. In signed reading, the leftmost bit counts negative.')}
    ${placeTable([7,6,5,4,3,2,1,0],[128,64,32,16,8,4,2,1],['−128',64,32,16,8,4,2,1])}
  </section>
  <section class="cheat-sec" data-search="${sections[1][1]}">
    ${secHead('02',tl?'0–15 sa apat na sistema':'0–15 in four systems',
      tl?'Parehong value, apat na sulat. Ang isang hex digit ay eksaktong 4 bits.'
        :'The same value written four ways. One hex digit is exactly 4 bits.')}
    <div class="ref-scroll cheat-table-wrap"><table class="ref cheat-table cheat-16">
      <thead><tr><th>DEC</th><th>BIN</th><th>OCT</th><th>HEX</th></tr></thead>
      <tbody>${Array.from({length:16},(_,n)=>`<tr><td>${n}</td><td>${binStr(n,4)}</td><td>${n.toString(8)}</td><td>${n.toString(16).toUpperCase()}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="cheat-sec" data-search="${sections[2][1]}">
    ${secHead('03',tl?'Mga paraan ng conversion':'Conversion methods',
      tl?'Piliin ang pinakamabilis na daan: grouping para sa binary/hex/octal, division papuntang ibang base.'
        :'Pick the shortest route: grouping for binary/hex/octal, repeated division out of decimal.')}
    ${ruleRows([
      ['BIN → HEX',tl?'I-group ang bits by 4 mula sa kanan; bawat group ay isang hex digit. <b>101101 → 0010 1101 → 2D</b>'
        :'Group bits by 4 from the right; each group is one hex digit. <b>101101 → 0010 1101 → 2D</b>'],
      ['BIN → OCT',tl?'I-group ang bits by 3 mula sa kanan. <b>101101 → 101 101 → 55</b>'
        :'Group bits by 3 from the right. <b>101101 → 101 101 → 55</b>'],
      ['HEX/OCT → BIN',tl?'I-expand ang bawat digit: 4 bits sa hex, 3 bits sa octal. <b>2D → 0010 1101</b>'
        :'Expand each digit: 4 bits for hex, 3 for octal. <b>2D → 0010 1101</b>'],
      ['→ DECIMAL',tl?'Positional expansion: digit × base^position, tapos pagsamahin. <b>2D = 2×16 + 13 = 45</b>'
        :'Positional expansion: digit × base^position, then add. <b>2D = 2×16 + 13 = 45</b>'],
      ['DECIMAL →',tl?'Repeated division sa base; ang remainders ay basahin bottom-up. <b>45 ÷ 16 = 2 r13 → 2D</b>'
        :'Repeated division by the base; read remainders bottom-up. <b>45 ÷ 16 = 2 r13 → 2D</b>'],
      ['HEX ↔ OCT',tl?'Dumaan sa binary — yun ang tulay ng dalawa.'
        :'Go through binary — it is the bridge between the two.']])}
  </section>
  <section class="cheat-sec" data-search="${sections[3][1]}">
    ${secHead('04',tl?'Mga patakaran sa binary arithmetic':'Binary arithmetic rules',
      tl?'Column by column mula sa kanan, gaya ng decimal — pero 0 at 1 lang ang digits.'
        :'Column by column from the right, exactly like decimal — with only 0 and 1.')}
    ${ruleRows([
      [tl?'ADD':'ADD','0+0=0 · 0+1=1 · <b>1+1=10</b> (write 0, carry 1) · <b>1+1+1=11</b> (write 1, carry 1).'],
      [tl?'SUBTRACT':'SUBTRACT',tl?'Mag-borrow ng 1 mula sa kaliwa kapag hindi kayang magbayad ng column; ang hiniram na 1 ay worth 2 dito.'
        :'Borrow 1 from the left when a column cannot pay; the borrowed 1 is worth 2 here.'],
      ['OVERFLOW',tl?'Ang carry-out ay unsigned wrap. Ang signed overflow ay kapag mali ang sign ng sagot — hal. 0111 + 0001 = 1000 (−8) sa signed 4-bit.'
        :'Carry-out is unsigned wrap. Signed overflow is when the sign comes out wrong — e.g. 0111 + 0001 = 1000 (−8) in signed 4-bit.']])}
  </section>
  <section class="cheat-sec" data-search="${sections[4][1]}">
    ${secHead('05',"Two's complement",
      tl?'Ganito iniimbak ang negative numbers sa parehong bits.'
        :'How negative numbers live in the same bits.')}
    ${ruleRows([
      ['ENCODE',tl?'Positive binary → i-invert ang bits → mag-add ng 1. <b>−5: 00000101 → 11111010 → 11111011</b>'
        :'Positive binary → invert the bits → add 1. <b>−5: 00000101 → 11111010 → 11111011</b>'],
      ['DECODE',tl?'Ang sign bit ay negative ang bilang (−128 sa 8-bit); normal ang ibang bits.'
        :'The sign bit counts negative (−128 in 8-bit); the other bits are normal.']])}
    <div class="ref-scroll cheat-table-wrap"><table class="ref cheat-table cheat-ranges">
      <thead><tr><th>${tl?'WIDTH':'WIDTH'}</th><th>UNSIGNED</th><th>SIGNED</th></tr></thead>
      <tbody>${[[4,'0 … 15','−8 … 7'],[8,'0 … 255','−128 … 127'],[16,'0 … 65,535','−32,768 … 32,767'],
        [32,'0 … 4,294,967,295','−2,147,483,648 … 2,147,483,647']]
        .map(([w,u,sg])=>`<tr><td>${w}-bit</td><td>${u}</td><td>${sg}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="cheat-sec" data-search="${sections[5][1]}">
    ${secHead('06',tl?'Bitwise truth tables':'Bitwise truth tables',
      tl?'Bawat column ay independent — iisang rule lang ang sinusunod.'
        :'Every column is independent — one rule, applied per column.')}
    <div class="ref-scroll cheat-table-wrap"><table class="ref cheat-table cheat-truth">
      <thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>NOT A</th></tr></thead>
      <tbody>${[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td><td>${a&b}</td><td>${a|b}</td><td>${a^b}</td><td>${a?0:1}</td></tr>`).join('')}</tbody>
    </table></div>
  </section>
  <section class="cheat-sec" id="cheatAscii" data-search="${sections[6][1]}">
    ${secHead('07',tl?'Kumpletong ASCII reference (0–127)':'Complete ASCII reference (0–127)',
      tl?'Control codes 0–31, printable 32–126 (␣ = space), DEL sa 127. Ang 128+ ay hindi ASCII.'
        :'Control codes 0–31, printable characters 32–126 (␣ = space), DEL at 127. Codes 128+ are not ASCII.')}
    <p class="ascii-source-note">${tl?'Mga source:':'Sources:'}
    <a href="https://developer.mozilla.org/en-US/docs/Glossary/ASCII" target="_blank" rel="noopener">MDN ASCII glossary</a> ·
    <a href="http://www.unicode.org/Public/UCD/latest/charts/nameslist/0000/" target="_blank" rel="noopener">Unicode C0 Controls &amp; Basic Latin (U+0000–U+007F)</a> ·
    <a href="https://manpages.debian.org/stretch/manpages/ascii.7.en.html" target="_blank" rel="noopener">ascii(7) man page</a></p>
    <div class="ref-scroll tall cheat-table-wrap"><table class="ref text-table ascii-table cheat-ascii-table">
      <thead><tr><th>CHAR</th><th>DEC</th><th>HEX</th><th>BINARY</th></tr></thead>
      <tbody>${asciiRows}</tbody></table></div>
  </section>
  <section class="cheat-empty" id="cheatEmpty" hidden>
    <span class="stage-sprite-tile"><img class="stage-sprite" src="${SPRITE_ZIBI_BLINK}" alt=""></span>
    <h2>${tl?'Walang nahanap':'Nothing matched'}</h2>
    <p>${tl?'Subukan ang “carry”, “XOR”, isang letra, o isang numero gaya ng 255.'
      :'Try “carry”, “XOR”, a single letter, or a number like 255.'}</p>
    <button type="button" class="btn primary" id="cheatEmptyClear">${pxIcon('eraser')}<span>${tl?'I-clear ang hanap':'Clear search'}</span></button>
  </section>
  </div>`;
  icons();
  const searchEl=$('#cheatSearch'),countEl=$('#cheatCount');
  const norm=v=>String(v).toLowerCase().replace(/[’‘]/g,"'").replace(/−/g,'-')
    .replace(/two'?s/g,'twos').replace(/[^a-z0-9+#-]+/g,' ').trim();
  function applySearch(){
    const q=norm(searchEl.value);
    const tokens=q?q.split(' ').filter(Boolean):[];
    let shown=0;
    $$('.cheat-sec').forEach(sec=>{
      const hay=norm(sec.dataset.search+' '+sec.textContent);
      let hit=!tokens.length||tokens.every(tok=>hay.includes(tok));
      if(sec.id==='cheatAscii'&&tokens.length){
        let rows=0;
        sec.querySelectorAll('[data-ascii]').forEach(tr=>{
          const rowHay=norm(tr.dataset.ascii);
          const match=tokens.every(tok=>rowHay.split(' ').includes(tok)||rowHay.includes(tok));
          tr.style.display=match?'':'none';if(match)rows++;
        });
        const sectionHit=tokens.every(tok=>norm(sec.dataset.search).includes(tok));
        if(sectionHit)sec.querySelectorAll('[data-ascii]').forEach(tr=>tr.style.display='');
        hit=sectionHit||rows>0;
      }
      sec.style.display=hit?'':'none';if(hit)shown++;
    });
    $('#cheatEmpty').hidden=shown>0;
    countEl.textContent=q?shown+' / 7 '+(tl?'section':'sections'):'7 '+(tl?'section':'sections');
  }
  searchEl.addEventListener('input',applySearch);
  searchEl.addEventListener('keydown',e=>{if(e.key==='Escape'&&searchEl.value){searchEl.value='';applySearch()}});
  const clearSearch=()=>{searchEl.value='';applySearch();searchEl.focus()};
  $('#cheatClear').addEventListener('click',clearSearch);
  $('#cheatEmptyClear').addEventListener('click',clearSearch);
  applySearch();
  $$('[data-cheat-jump]').forEach(b=>b.addEventListener('click',()=>{
    if(searchEl.value){searchEl.value='';applySearch()}
    const sec=$$('.cheat-sec')[Number(b.dataset.cheatJump)];
    if(sec)sec.scrollIntoView({behavior:settings.motion==='full'?'smooth':'instant',block:'start'});
  }));
  $('#cheatPrint').addEventListener('click',()=>window.print());
  if(params&&params.get('section')==='ascii'){
    setTimeout(()=>{const sec=$('#cheatAscii');
      if(sec)sec.scrollIntoView({behavior:settings.motion==='full'?'smooth':'instant',block:'start'})},60);
  }
}

/* ---------- Settings ---------- */
function renderSettings(){
  const tl=lang==='tl';
  const theme=document.documentElement.dataset.theme||'dark';
  const pr=progressData(),pl=playerLevel();
  const seg=(id,items,active)=>`<div class="segmented settings-seg seg-${items.length}" id="${id}" role="group">
    ${items.map(([v,l])=>`<button type="button" data-v="${v}" class="${String(v)===String(active)?'active':''}" aria-pressed="${String(v)===String(active)}">${l}</button>`).join('')}</div>`;
  const row=(icon,title,desc,control,cls='')=>`<div class="setting-row ${cls}">
    <span class="setting-icon" aria-hidden="true">${pxIcon(icon)}</span>
    <div class="setting-copy"><h3>${title}</h3><p>${desc}</p></div>
    <div class="setting-control">${control}</div></div>`;
  $('#app').innerHTML=pageHead('Zibit · Settings',t('settings'),
    tl?'Theme, language, sound, animation at ang saved progress mo — lahat nasa device na ito lang.'
      :'Theme, language, sound, animation and your saved progress — everything stays on this device.',SPRITE_GEM)+`
  ${infoCells([
    ['sun','THEME',theme==='light'?'LIGHT':'DARK'],
    ['file-text','LANGUAGE',lang==='tl'?'TAGALOG':'ENGLISH'],
    ['zap','SFX',game.sound?'ON':'OFF'],
    ['sparkles','MOTION',settings.motion.toUpperCase()]],'settings-summary')}
  ${canvasDivider(tl?'CANVAS NG SETTINGS':'SETTINGS CANVAS')}
  <section class="settings-group" aria-label="${tl?'Display':'Display'}">
    <div class="pg-card-head"><h2>${tl?'Display':'Display'}</h2><span>${tl?'Hitsura at salita':'Look and language'}</span></div>
    ${row('sun','Theme',tl?'Dark ang arcade cabinet. Light ang paper manual.':'Dark is the arcade cabinet. Light is the paper manual.',
      seg('setTheme',[['dark','Dark'],['light','Light']],theme))}
    ${row('file-text',tl?'Language':'Language',tl?'Salita ng interface. English pa rin ang technical terms.':'Interface language. Technical terms stay English.',
      seg('setLang',[['en','English'],['tl','Tagalog']],lang))}
  </section>
  <section class="settings-group" aria-label="${tl?'Sound at animation':'Sound and animation'}">
    <div class="pg-card-head"><h2>${tl?'Sound at animation':'Sound & motion'}</h2><span>${tl?'Blips, galaw, confetti':'Blips, movement, confetti'}</span></div>
    ${row('zap',tl?'Sound effects':'Sound effects',tl?'8-bit blips sa flips, panalo at coins.':'8-bit blips for flips, wins and coins.',
      seg('setSound',[['on','SFX on'],['off',tl?'Naka-mute':'Muted']],game.sound?'on':'off'))}
    ${row('sparkles','Animation',tl?'Sprite frames, confetti at transitions. Reduced/Off kung ayaw mo ng galaw.'
      :'Sprite frames, confetti and transitions. Reduced or Off if movement distracts you.',
      seg('setMotion',[['full','Full'],['reduced','Reduced'],['off','Off']],settings.motion))}
  </section>
  <section class="settings-group" aria-label="${tl?'Progress':'Progress'}">
    <div class="pg-card-head"><h2>${tl?'Progress mo':'Your progress'}</h2><span>LV.${pl.level} · ${pl.current}/${pl.need} XP</span></div>
    ${infoCells([
      ['star','PLAYER','LV.'+pl.level],
      ['book-open','LESSONS',pr.lessonsDone.length+'/9',pr.lessonsDone.length===9?'is-done':''],
      ['check',tl?'NASAGOT':'ANSWERED',pr.answered||0],
      ['zap','ACCURACY',(pr.answered?Math.round(100*pr.correct/pr.answered):0)+'%']],'settings-progress-info')}
    ${progressBar(100*pl.current/pl.need,'XP progress')}
    ${row('copy',tl?'Progress backup':'Progress backup',
      tl?'I-export o i-import ang XP, lessons, streaks at stats bilang JSON. Kasama ang theme at language.'
        :'Export or import XP, lessons, streaks and stats as JSON. Theme and language are included.',
      `<span class="settings-actions">
        <button type="button" class="btn" id="exportBtn">${pxIcon('copy')}<span>Export</span></button>
        <label class="btn file-btn" id="importLabel" tabindex="0" role="button" aria-label="Import progress backup">${pxIcon('file-text')}<span>Import</span><input type="file" id="importFile" accept="application/json,.json" hidden></label>
      </span>`)}
    ${row('square-alert',tl?'I-reset ang progress':'Reset progress',
      tl?'Buburahin ang XP, level clears, lessons, streaks at stats sa device na ito.'
        :'Deletes XP, level clears, lessons, streaks and stats on this device.',
      `<button type="button" class="btn danger-btn settings-reset" id="resetBtn">${pxIcon('eraser')}<span>Reset…</span></button>`,'danger-row')}
  </section>
  <section class="settings-group" aria-label="About">
    <div class="pg-card-head"><h2>About</h2><span>Zibit v60</span></div>
    <div class="setting-row about-row">
      <span class="setting-icon" aria-hidden="true">${pxIcon('github')}</span>
      <div class="setting-copy"><h3>Zibit</h3>
      <p>${tl?'Play with bits. Understand computing. Libre, walang account, open source. Nasa browser mo lang ang data — walang tracking o analytics.'
        :'Play with bits. Understand computing. Free, no account, open source. Your data stays in this browser — no tracking or analytics.'}</p></div>
    </div>
    <div class="settings-links">
      <a class="btn" href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">${pxIcon('star')}<span>Star on GitHub</span></a>
      <a class="btn" href="https://github.com/MikeyMadeIt/zibit/issues/new" target="_blank" rel="noopener">${pxIcon('square-alert')}<span>${tl?'Mag-report ng issue':'Report an issue'}</span></a>
      <a class="btn" href="https://github.com/MikeyMadeIt/zibit/discussions" target="_blank" rel="noopener">${pxIcon('sparkles')}<span>${tl?'Makipag-usap':'Discuss ideas'}</span></a>
      <a class="btn" href="#privacy">${pxIcon('file-text')}<span>${t('privacy')}</span></a>
      <a class="btn" href="#terms">${pxIcon('file-text')}<span>${t('terms')}</span></a>
    </div>
  </section>
  <div class="modal-backdrop" id="resetModal" hidden><div class="modal" role="dialog" aria-modal="true" aria-labelledby="resetTitle" aria-describedby="resetDesc">
    <img class="modal-sprite" src="${SPRITE_ZIBI_BLINK}" alt="">
    <h2 id="resetTitle">${tl?'I-reset lahat ng progress?':'Reset all progress?'}</h2>
    <p id="resetDesc">${tl?'Buburahin ang XP, cleared levels, lessons, daily streak at challenge stats sa device na ito. Hindi ito mababawi. Mananatili ang theme, language, sound at animation settings mo.'
      :'XP, cleared levels, lessons, daily streak and challenge stats will be deleted from this device. This cannot be undone. Your theme, language, sound and animation settings stay.'}</p>
    <div class="modal-actions">
      <button type="button" class="btn" id="resetCancel">${tl?'Huwag, itago ang progress ko':'Keep my progress'}</button>
      <button type="button" class="btn primary danger-solid" id="resetConfirm">${pxIcon('eraser')}<span>${tl?'Oo, i-reset lahat':'Yes, reset everything'}</span></button>
    </div>
  </div></div>`;
  icons();
  const bind=(id,fn)=>{const el=document.getElementById(id);el.addEventListener('click',e=>{
    const b=e.target.closest('[data-v]');if(!b)return;
    [...el.children].forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});
    fn(b.dataset.v,b,e);
  })};
  bind('setTheme',(v,el,e)=>{applyTheme(v,el,e);sfx('flip')});
  bind('setLang',v=>{lang=v;store.setRaw('zibit_v2_lang',lang);sfx('flip');route()});
  bind('setSound',v=>{
    game.sound=v==='on';settings.sound=game.sound;saveGame();applySettings();
    const cell=$('.settings-summary .hud-cell:nth-child(3) b');if(cell)cell.textContent=game.sound?'ON':'OFF';
    if(game.sound)sfx('coin');else toast(tl?'Naka-mute ang SFX':'SFX muted');
  });
  bind('setMotion',v=>{
    settings.motion=v;applySettings();sfx('flip');
    const cell=$('.settings-summary .hud-cell:nth-child(4) b');if(cell)cell.textContent=v.toUpperCase();
    toast(tl?'Animation: ':'Animation: '+v);
  });
  $('#exportBtn').addEventListener('click',()=>{
    const data={app:'zibit',version:44,exportedAt:new Date().toISOString(),
      theme:document.documentElement.dataset.theme||'dark',lang,
      game,progress:progressData(),daily:store.get('zibit_v2_daily',{}),
      playground:{width:pg.width,value:pgPattern.toString(),signed:pgSigned},recentQ,settings};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='zibit-progress-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    toast(tl?'Na-export ang progress':'Progress exported');
  });
  const num=(v,f=0)=>Number.isFinite(Number(v))?Number(v):f;
  const cleanGame=g=>g&&typeof g==='object'?{
    xp:Math.max(0,num(g.xp)),completed:Array.isArray(g.completed)?[...new Set(g.completed.map(Number).filter(n=>n>=1&&n<=12))]:[],
    sound:g.sound!==false,bestEndless:Math.max(0,num(g.bestEndless))}:null;
  const cleanProgress=p=>{if(!p||typeof p!=='object')return null;
    const answered=Math.max(0,num(p.answered));
    return{lessonsDone:Array.isArray(p.lessonsDone)?[...new Set(p.lessonsDone.filter(id=>LESSONS.some(l=>l.id===id)))]:[],
    answered,correct:Math.min(answered,Math.max(0,num(p.correct))),best:Math.max(0,num(p.best))}};
  const importLabel=$('#importLabel');
  importLabel.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#importFile').click()}
  });
  $('#importFile').addEventListener('change',async e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    try{
      if(file.size>1024*1024)throw new Error('too big');
      const data=JSON.parse(await file.text());
      if(!data||data.app!=='zibit')throw new Error('not zibit');
      const previewGame=cleanGame(data.game),previewProgress=cleanProgress(data.progress);
      const oldPreview=document.getElementById('importPreview');if(oldPreview)oldPreview.remove();
      const preview=document.createElement('div');
      preview.className='import-preview';preview.id='importPreview';
      preview.innerHTML=`<h3>${tl?'I-import ang backup na ito?':'Import this backup?'}</h3>
        <p>${previewGame?'XP '+previewGame.xp+' · '+previewGame.completed.length+'/12 '+(tl?'level clear':'levels clear'):'—'}
        ${previewProgress?' · '+previewProgress.lessonsDone.length+'/9 lessons · '+previewProgress.answered+' '+(tl?'nasagot':'answered'):''}
        ${data.exportedAt?' · '+esc(String(data.exportedAt).slice(0,10)):''}<br>
        ${tl?'Papaltan nito ang progress na nasa device na ito.':'This replaces the progress currently on this device.'}</p>
        <div class="import-preview-actions">
          <button type="button" class="btn" id="importCancel">${tl?'Huwag muna':'Cancel'}</button>
          <button type="button" class="btn primary" id="importApply">${pxIcon('check')}<span>${tl?'Oo, i-import':'Yes, import'}</span></button>
        </div>`;
      importLabel.closest('.setting-row').after(preview);icons();
      const confirmed=await new Promise(resolve=>{
        preview.querySelector('#importCancel').addEventListener('click',()=>resolve(false));
        preview.querySelector('#importApply').addEventListener('click',()=>resolve(true));
        preview.querySelector('#importCancel').focus();
      });
      preview.remove();
      if(!confirmed){toast(tl?'Kinansela ang import':'Import cancelled');return}
      const g=cleanGame(data.game);if(g){game=g;saveGame()}
      const p=cleanProgress(data.progress);if(p)saveProgress(p);
      if(data.daily&&typeof data.daily==='object')store.set('zibit_v2_daily',{
        date:String(data.daily.date||''),done:!!data.daily.done,streak:Math.max(0,num(data.daily.streak))});
      if(data.playground&&typeof data.playground==='object'&&[4,8,16,32].includes(data.playground.width)){
        pg={width:data.playground.width,value:String(data.playground.value||'42'),signed:!!data.playground.signed};
        try{pgPattern=toPattern(BigInt(pg.value),pg.width)}catch(err){pgPattern=42n;pg.value='42'}
        pgSigned=pg.signed;savePg();
      }
      if(Array.isArray(data.recentQ)){recentQ=data.recentQ.filter(x=>typeof x==='string').slice(-90);
        store.set('zibit_v2_recent_q',recentQ)}
      if(data.settings&&typeof data.settings==='object'){
        settings={sound:data.settings.sound!==false,
          motion:['full','reduced','off'].includes(data.settings.motion)?data.settings.motion:'full'};
        if(g)settings.sound=game.sound;
        applySettings();
      }
      if(data.theme==='light'||data.theme==='dark'){
        document.documentElement.dataset.theme=data.theme;store.setRaw('zibit_v2_theme',data.theme);setThemeIcon();
      }
      if(data.lang==='en'||data.lang==='tl'){lang=data.lang;store.setRaw('zibit_v2_lang',lang)}
      toast(lang==='tl'?'Na-import ang progress':'Progress imported');route();
    }catch(err){toast(tl?'Hindi Zibit backup ang file na yan':'That file is not a Zibit backup')}
  });
  const modal=$('#resetModal'),resetBtn=$('#resetBtn');
  const closeModal=()=>{modal.hidden=true;resetBtn.focus()};
  resetBtn.addEventListener('click',()=>{modal.hidden=false;$('#resetCancel').focus()});
  $('#resetCancel').addEventListener('click',closeModal);
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
  modal.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();closeModal();return}
    if(e.key!=='Tab')return;
    const focusable=[$('#resetCancel'),$('#resetConfirm')];
    const i=focusable.indexOf(document.activeElement);
    e.preventDefault();
    focusable[(i+(e.shiftKey?-1:1)+focusable.length)%focusable.length].focus();
  });
  $('#resetConfirm').addEventListener('click',()=>{
    ['zibit_v2_game','zibit_v2_progress','zibit_v2_daily','zibit_progress'].forEach(k=>localStorage.removeItem(k));
    game={xp:0,completed:[],sound:game.sound,bestEndless:0};saveGame();
    modal.hidden=true;toast(tl?'Na-reset ang progress':'Progress reset');route();
  });
}

/* ---------- game levels: 12 quests + endless arcade ---------- */
const LEVELS=[
 {n:1,name:'Bits & Bytes',concept:'Switches: 0 is off, 1 is on. Eight bits make one byte.',sprite:()=>SPRITE_CHIP,xp:20},
 {n:2,name:'Place Values',concept:'Every bit position is worth double the one on its right.',sprite:()=>SPRITE_CART,xp:20},
 {n:3,name:'Decimal → Binary',concept:'Build a decimal number out of place values, biggest first.',sprite:()=>SPRITE_BOLT,xp:30},
 {n:4,name:'Letters = Numbers',concept:'ASCII: every letter is stored as a number, then as bits.',sprite:()=>SPRITE_KEY,xp:30},
 {n:5,name:'Pixel Art Bytes',concept:'Each row of an 8×8 picture is one byte. 1 = pixel on.',sprite:()=>SPRITE_POTION,xp:40},
 {n:6,name:'Hex Hunt',concept:'One hex digit is exactly 4 bits. Hunt the value.',sprite:()=>SPRITE_GEM,xp:40},
 {n:7,name:'Octal Orbit',concept:'Octal groups bits by 3. Same value, smaller digits.',sprite:()=>SPRITE_COIN,xp:40},
 {n:8,name:'Carry Castle',concept:'Binary addition: 1 + 1 writes 0 and carries 1.',sprite:()=>SPRITE_CALC,xp:50},
 {n:9,name:'Negative Zone',concept:"Two's complement stores negative numbers in the same bits.",sprite:()=>SPRITE_SHIELD,xp:50},
 {n:10,name:'Logic Gates',concept:'AND, OR and XOR decide each column independently.',sprite:()=>SPRITE_FLASK,xp:50},
 {n:11,name:'Shift Speedway',concept:'Left shift doubles. Right shift halves.',sprite:()=>SPRITE_SWORD,xp:50},
 {n:12,name:'BOSS: Bit Quiz',concept:'Timed quiz. Five random questions, three hearts.',sprite:()=>SPRITE_CROWN,xp:80}
];
const TOTAL_XP=LEVELS.reduce((a,l)=>a+l.xp,0);
const XP_PER_LEVEL=TOTAL_XP; /* 500: clearing all 12 quests = one full bar */
function playerLevel(){const total=Math.max(0,game.xp||0);
  return{level:Math.floor(total/XP_PER_LEVEL)+1,current:total%XP_PER_LEVEL,need:XP_PER_LEVEL,total}}
function addXP(amount){const before=playerLevel().level;game.xp=(game.xp||0)+amount;saveGame();refreshHeroStatus();
  const after=playerLevel().level;return after>before?after:0}
let game=store.get('zibit_v2_game',{xp:0,completed:[],sound:true,bestEndless:0});
if(!game||typeof game!=='object'||Array.isArray(game))game={xp:0,completed:[],sound:true,bestEndless:0};
game.xp=Math.max(0,Number(game.xp)||0);
game.completed=Array.isArray(game.completed)?[...new Set(game.completed.map(Number).filter(n=>n>=1&&n<=12))]:[];
game.sound=game.sound!==false;game.bestEndless=Math.max(0,Number(game.bestEndless)||0);
if(!Array.isArray(game.completed))game.completed=[];
const saveGame=()=>store.set('zibit_v2_game',game);
let audioCtx=null;
function sfx(kind){
  if(!game.sound)return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended')audioCtx.resume();
    const notes={flip:[660],good:[523,784],bad:[196,147],win:[523,659,784,1047],coin:[988,1319]}[kind]||[440];
    notes.forEach((f,i)=>{
      const o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type='square';o.frequency.value=f;
      const t0=audioCtx.currentTime+i*0.09;
      g.gain.setValueAtTime(0.05,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+0.09);
      o.connect(g).connect(audioCtx.destination);o.start(t0);o.stop(t0+0.1);
    });
  }catch(e){}
}
function confetti(){
  if(settings.motion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const colors=['#2ee6d6','#ffd166','#ff6b81','#57e389','#5ea2ff','#fff3d6'];
  const box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');
  for(let i=0;i<70;i++){
    const s=document.createElement('i');
    s.style.left=Math.random()*100+'%';
    s.style.background=colors[i%colors.length];
    s.style.animationDelay=(Math.random()*0.35)+'s';
    s.style.animationDuration=(1.1+Math.random()*0.9)+'s';
    box.appendChild(s);
  }
  document.body.appendChild(box);setTimeout(()=>box.remove(),2600);
}
function awardLevel(n){
  const lv=LEVELS[n-1];let up=0;
  if(!game.completed.includes(n)){
    game.completed.push(n);up=addXP(lv.xp);
    toast(`LEVEL ${n} CLEAR! +${lv.xp} XP`+(up?` · PLAYER LV.${up}! XP bar restarted`:'' ));
  }else{up=addXP(5);toast(`LEVEL ${n} CLEAR AGAIN! +5 XP`+(up?` · PLAYER LV.${up}! XP bar restarted`:''))}
  sfx('win');confetti();
}
function heartsHTML(lives=3,label=false){
  return `<span class="hearts-wrap">${label?'<span class="hud-mini-label">'+pxIcon('heart')+' LIVES</span>':''}<span class="hearts" aria-label="${lives} lives">${[0,1,2].map(i=>
    `<img class="heart-sprite ${i<lives?'':'lost'}" src="${SPRITE_HEART}" alt="">`).join('')}</span></span>`;
}
function xpHTML(){
  const pl=playerLevel();
  const pct=Math.round(100*pl.current/pl.need);
  return `<div class="xp-wrap"><span class="xp-level" title="Player level">LV.${pl.level}</span>
    <span class="xp-label xp-main">${pxIcon('star')}<span>XP ${pl.current}/${pl.need}</span></span>
    <span class="xp-bar" role="img" aria-label="Player level ${pl.level}, ${pl.current} of ${pl.need} XP, ${pct}% to next level"><i style="width:${pct}%"></i></span>
    <span class="xp-label">${game.completed.length}/12 CLEAR</span></div>`;
}
function stageInfoHTML(items){
  return `<div class="stage-info">${items.map(([icon,label,value,cls])=>
    `<span class="stage-info-cell ${cls||''}"><span class="stage-info-top">${pxIcon(icon)}<small>${label}</small></span><b>${value}</b></span>`).join('')}</div>`;
}
function levelMapHTML(){
  const pl=playerLevel();const pct=Math.round(100*pl.current/pl.need);
  return `<section class="level-map">
    <div class="section-head home-head"><span class="idx-chip">★</span><h2>Level Map</h2></div>
    <p class="section-sub">12 quests, one concept each — every replay is a new random round.</p>
    <div class="level-hud">
      <div class="level-hud-cells">
        <span class="hud-cell"><span class="hud-cell-top">${pxIcon('zap')}<small>PLAYER</small></span><b>LV.${pl.level}</b></span>
        <span class="hud-cell"><span class="hud-cell-top">${pxIcon('star')}<small>XP</small></span><b>${pl.current}/${pl.need}</b></span>
        <span class="hud-cell${game.completed.length===12?' is-done':''}"><span class="hud-cell-top">${pxIcon('check')}<small>CLEAR</small></span><b>${game.completed.length}/12</b></span>
        <span class="hud-cell"><span class="hud-cell-top">${pxIcon('heart')}<small>LIVES</small></span><span class="hud-hearts" aria-label="3 lives">${[0,1,2].map(()=>`<img class="heart-sprite" src="${SPRITE_HEART}" alt="">`).join('')}</span></span>
      </div>
      <div class="level-hud-bar"><span class="level-hud-next">NEXT LV.${pl.level+1}</span>
        <span class="xp-bar" role="img" aria-label="Player level ${pl.level}, ${pl.current} of ${pl.need} XP, ${pct}% to next level"><i style="width:${pct}%"></i></span>
        <span class="level-hud-pct">${pct}%</span></div>
    </div>
    <div class="level-path">
      ${LEVELS.map(lv=>`<a class="level-node ${game.completed.includes(lv.n)?'done':''}" href="#levels?level=${lv.n}">
        <span class="level-sprite-tile"><img class="level-sprite" src="${lv.sprite()}" alt=""></span>
        <span class="level-num">LV.${lv.n}</span>
        <span class="level-name">${lv.name}</span>
        <span class="level-state">${game.completed.includes(lv.n)?'★ CLEAR':'+'+lv.xp+' XP'}</span></a>`).join('')}
    </div>
    <a class="endless-banner" href="#levels?level=endless">
      <span class="endless-sprite"><img src="${SPRITE_CHEST}" alt=""></span>
      <span class="endless-text"><span class="level-num">ENDLESS</span><span class="endless-name">Arcade Generator</span><span class="endless-sub">${lang==='tl'?'Random questions, walang katapusan.':'Random questions, no finish line.'}</span></span>
      <span class="endless-best">BEST <b>${game.bestEndless||0}</b></span>
      <span class="t-arrow-wrap">${pxIcon('arrow-right',' t-arrow')}</span></a>
  </section>`;
}
const PRESETS={
  heart:['01100110','11111111','11111111','11111111','01111110','00111100','00011000','00000000'],
  smiley:['00111100','01000010','10100101','10000001','10100101','10011001','01000010','00111100'],
  invader:['00100100','00011000','01111110','11011011','11111111','00100100','01011010','10100101'],
  star:['00011000','00011000','01111110','11111111','01111110','00111100','01100110','11000011'],
  ghost:['00111100','01111110','11011011','11111111','11111111','11111111','11111111','10100101'],
  rocket:['00011000','00111100','00111100','01111110','01111110','11111111','10111101','10011001']
};
function levelCardInner(lv){
  const done=game.completed.includes(lv.n);
  return `<span class="level-card-sprite"><img class="tab-sprite" src="${lv.sprite()}" alt=""></span>
    <span class="level-card-num">LV.${lv.n}</span>
    <span class="level-card-name">${lv.name}</span>
    <span class="level-card-state ${done?'done':''}">${done?'★ CLEAR':'+'+lv.xp+' XP'}</span>`;
}
function renderLevels(params){
  const raw=params&&params.get('level');
  const start=raw==='endless'?'endless':Math.min(12,Math.max(1,Number(raw)||1));
  $('#app').innerHTML=`
  <div class="page-head pg-head levels-head">
    <div class="pg-head-copy"><div class="kicker">Zibit · ${t('practice')}</div>
    <h1>${t('levels')}</h1><p>${lang==='tl'?'Labindalawang quest, isang concept bawat isa, plus endless generator. Bawat replay, bagong random round — hindi paulit-ulit ang tanong.':'Twelve quests, one concept each, plus an endless generator. Every replay is a new random round — questions do not repeat.'}</p></div>
    <span class="pg-sprite-tile"><img class="zibi-img pg-sprite" data-zibi src="${SPRITE_ZIBI_WAVE}" alt="Zibi, the Zibit pixel bit-bot"></span>
  </div>
  <div class="game-hud" aria-label="Game status">
    ${xpHTML()}${heartsHTML(3,true)}
    <button type="button" class="btn small sfx-btn ${game.sound?'on':''}" id="soundBtn" aria-pressed="${game.sound}">${pxIcon('zap')}<span>SFX ${game.sound?'ON':'OFF'}</span></button>
  </div>
  <div class="section-head home-head levels-cards-head"><span class="idx-chip">★</span><h2>${lang==='tl'?'Pumili ng quest':'Choose a quest'}</h2></div>
  <p class="section-sub">${lang==='tl'?'I-tap ang card para maglaro. ★ = clear na, puwede pa ring i-replay para sa +5 XP.':'Tap a card to play. ★ means cleared — replay any quest for +5 XP with fresh numbers.'}</p>
  <div class="level-tabs" role="tablist" aria-label="Levels">
    ${LEVELS.map(lv=>`<button type="button" role="tab" data-level="${lv.n}" aria-label="Level ${lv.n}: ${lv.name}" class="level-card ${game.completed.includes(lv.n)?'done':''} ${lv.n===start?'active':''}">${levelCardInner(lv)}</button>`).join('')}
    <button type="button" role="tab" data-level="endless" aria-label="Endless Arcade Generator" class="level-card endless-card ${start==='endless'?'active':''}">
      <span class="level-card-sprite"><img class="tab-sprite" src="${SPRITE_CHEST}" alt=""></span>
      <span class="endless-card-copy"><span class="level-card-num">ENDLESS</span>
      <span class="level-card-name">Arcade Generator</span>
      <span class="endless-card-sub">${lang==='tl'?'Random tanong, walang katapusan.':'Random questions, no finish line.'}</span></span>
      <span class="endless-best">BEST <b>${game.bestEndless||0}</b></span>
      <span class="t-arrow-wrap">${pxIcon('arrow-right',' t-arrow')}</span></button>
  </div>
  <div class="levels-divider" aria-hidden="true"><span></span><i></i><em>${pxIcon('terminal')} QUEST CANVAS</em><i></i><span></span></div>
  <section class="stage-panel" id="stagePanel"></section>`;
  icons();
  $('#soundBtn').addEventListener('click',e=>{
    game.sound=!game.sound;settings.sound=game.sound;saveGame();applySettings();
    e.currentTarget.innerHTML=pxIcon('zap')+`<span>SFX ${game.sound?'ON':'OFF'}</span>`;
    e.currentTarget.classList.toggle('on',game.sound);
    e.currentTarget.setAttribute('aria-pressed',String(game.sound));
    icons();
    if(game.sound)sfx('coin');
  });
  const show=n=>{
    $$('.level-tabs button').forEach(b=>{
      const on=String(b.dataset.level)===String(n);
      b.classList.toggle('active',on);
      if(on)b.scrollIntoView({block:'nearest',inline:'nearest'});
    });
    if(n==='endless')renderEndless();else renderStage(Number(n));
  };
  $('.level-tabs').addEventListener('click',e=>{
    const b=e.target.closest('[data-level]');if(b){sfx('flip');show(b.dataset.level)}
  });
  show(start);
}
function stageHead(lv,goal){
  const done=game.completed.includes(lv.n);
  return `<div class="stage-head">
    <span class="stage-sprite-tile"><img class="stage-sprite" src="${lv.sprite()}" alt=""></span>
    <div class="stage-head-copy"><h2>${lv.name}</h2><p>${lv.concept}</p></div>
    <button type="button" class="btn small replay-btn" id="replayBtn">${pxIcon('shuffle')}<span>New round</span></button></div>
    ${stageInfoHTML([['zap','LEVEL',lv.n],['star','REWARD','+'+lv.xp+' XP'],
      ['check','STATUS',done?'★ CLEAR':'OPEN',done?'is-done':''],['shuffle','REPLAY','+5 XP']])}
    <div class="quest-box"><span class="quest-label">${pxIcon('star')} QUESTION</span><span class="quest-goal">${goal}</span></div>`;
}
function feedback(el,ok,msg){
  if(!el)return;el.className='quest-feedback '+(ok?'good':'bad');el.textContent=msg;
  sfx(ok?'good':'bad');
}
function showClearActions(panel,n){
  if(!panel||panel.querySelector('.clear-actions'))return;
  const row=document.createElement('div');row.className='clear-actions';
  row.innerHTML=(n<12?`<button type="button" class="btn primary" id="nextLevelBtn"><span>Next: LV.${n+1} ${LEVELS[n].name}</span>${pxIcon('arrow-right')}</button>`:'')
    +`<button type="button" class="btn" id="againBtn">${pxIcon('shuffle')}<span>New round</span></button>`;
  panel.appendChild(row);icons();
  const nx=row.querySelector('#nextLevelBtn');
  if(nx)nx.addEventListener('click',()=>{sfx('coin');
    $$('.level-tabs button').forEach(b=>b.classList.toggle('active',String(b.dataset.level)===String(n+1)));
    renderStage(n+1);
    const sp=$('#stagePanel');if(sp)sp.scrollIntoView({behavior:'smooth',block:'start'});});
  row.querySelector('#againBtn').addEventListener('click',()=>{sfx('coin');renderStage(n)});
}
function refreshTabs(){
  $$('.level-tabs button').forEach(b=>{
    if(b.dataset.level==='endless')return;
    const n=Number(b.dataset.level);
    b.classList.toggle('done',game.completed.includes(n));
    b.innerHTML=levelCardInner(LEVELS[n-1]);
  });
  const hud=$('.game-hud .xp-wrap');if(hud)hud.outerHTML=xpHTML();
  icons();
}
function choiceQuest(panel,lv,goal,choices,correct,why,canvas=''){
  const letters=['A','B','C','D'];
  panel.innerHTML=stageHead(lv,goal)+(canvas?`<div class="quest-canvas">${canvas}</div>`:'')+`
    <div class="choice-grid" role="group" aria-label="Answer choices">${choices.map((c,i)=>
      `<button type="button" class="btn choice-btn" data-choice="${i}"><span class="choice-letter">${letters[i]}</span><span class="choice-value">${c}</span></button>`).join('')}</div>
    <p class="quest-feedback" id="lvFeedback" role="status"></p>`;
  icons();bindReplay(lv.n);
  let done=false;
  panel.querySelector('.choice-grid').addEventListener('click',e=>{
    const b=e.target.closest('[data-choice]');if(!b||done)return;
    if(Number(b.dataset.choice)===correct){done=true;b.classList.add('correct');
      feedback($('#lvFeedback'),true,'Correct! '+why);awardLevel(lv.n);refreshTabs();showClearActions(panel,lv.n)}
    else{b.classList.add('wrong');b.disabled=true;feedback($('#lvFeedback'),false,'Not that one — try another. Hint: '+why)}
  });
}
function bindReplay(n){
  const b=$('#replayBtn');if(b)b.addEventListener('click',()=>{sfx('coin');renderStage(n)});
}
function renderStage(n){
  const lv=LEVELS[n-1],panel=$('#stagePanel');
  if(n===1||n===2||n===3){
    const width=n===2?pick([8,8,16]):pick([4,8,8,16]);
    const range=width===4?[3,15]:width===8?[9,250]:[257,4095];
    const placeGoal=n===2?pick(width===8?[8,16,32,64,128]:[16,64,256,1024,2048]):0;
    const round=fresh('lv'+n,()=>{
      let target=ri(range[0],range[1]);
      if(n===2)target|=placeGoal;
      return{width,target,placeGoal};
    },r=>r.width+'|'+r.target+'|'+r.placeGoal);
    const target=round.target;
    const goal=n===1?`Flip the switches to make the ${width}-bit register worth <b>${target}</b>.`
      :n===2?`First tap the bit worth <b>${placeGoal}</b>, then finish the register: make <b>${target}</b>.`
      :`Convert decimal <b>${target}</b> to ${width}-bit binary with the switches.`;
    let pattern=0n,step=n===2?1:2,done=false;
    panel.innerHTML=stageHead(lv,goal)+`
      <div class="bench stage-bench">
        <div class="bench-corners"><span class="corner-label">MSB</span><span class="bench-mid">${pxIcon('terminal')} Tap any bit</span><span class="pg-bench-width">${width}-BIT</span><span class="corner-label">LSB</span></div>
        <div id="lvRegister" data-width="${width}"></div><div class="sum-line" id="lvSum"></div>
      </div><p class="quest-feedback" id="lvFeedback" role="status"></p>`;
    icons();bindReplay(n);
    const draw=()=>{$('#lvRegister').innerHTML=registerHTML(pattern,width,false,'lv-bit');
      $('#lvSum').innerHTML=sumHTML(pattern,width,false)};
    draw();
    bindRegister($('#lvRegister'),'lv-bit',pos=>{
      if(done)return;
      const fb=$('#lvFeedback');
      if(step===1){
        if(2**pos===placeGoal){step=2;pattern^=(1n<<BigInt(pos));draw();
          feedback(fb,true,`Yes — bit ${pos} is worth ${placeGoal}. Now finish ${target}.`)}
        else feedback(fb,false,`That bit is worth ${2**pos}. Look at the small numbers — find ${placeGoal}.`);
        return;
      }
      pattern^=(1n<<BigInt(pos));draw();sfx('flip');
      const v=Number(pattern);
      if(v===target){done=true;feedback(fb,true,`Register = ${v} = ${group4(binStr(v,width))}. Quest complete!`);awardLevel(n);refreshTabs();showClearActions(panel,n)}
      else feedback(fb,false,`Register = ${v}. Target ${target} — ${v<target?'add '+(target-v)+' more':'take away '+(v-target)}.`);
    });
    return;
  }
  if(n===4){
    const ch=fresh('lv4',()=>pick('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('')),c=>c);
    const code=ch.charCodeAt(0);
    const choices=shuffle([ch,...shuffle('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('').filter(c=>c!==ch)).slice(0,3)]);
    panel.innerHTML=stageHead(lv,`The byte <b>${group4(binStr(code,8))}</b> is a letter. Which one?`)+`
      <div class="ascii-stage"><div class="ascii-card">
        <span class="ascii-label">BINARY</span><span class="ascii-value">${group4(binStr(code,8))}</span>
        <span class="ascii-label">DECIMAL</span><span class="ascii-value">${code}</span></div>
        <div class="ascii-choices">${choices.map(c=>`<button type="button" class="btn ascii-choice" data-letter="${c}">${c}</button>`).join('')}</div>
      </div><p class="quest-feedback" id="lvFeedback" role="status"></p>
      <div class="ascii-try"><label for="asciiInput">Try any letter:</label>
        <input id="asciiInput" maxlength="1" value="Z" autocomplete="off"><span class="ascii-out" id="asciiOut"></span></div>`;
    icons();bindReplay(n);
    const showAscii=c=>{const cd=c.charCodeAt(0);
      $('#asciiOut').innerHTML=`<b>${esc(c)}</b> = ${cd} = ${group4(binStr(cd,8))}`};
    showAscii('Z');
    $('#asciiInput').addEventListener('input',e=>{if(e.target.value)showAscii(e.target.value[0])});
    panel.querySelector('.ascii-choices').addEventListener('click',e=>{
      const b=e.target.closest('[data-letter]');if(!b)return;
      if(b.dataset.letter===ch){feedback($('#lvFeedback'),true,`${ch} = ${code} = ${group4(binStr(code,8))}. Letters are just numbers!`);awardLevel(4);refreshTabs();showClearActions(panel,4)}
      else feedback($('#lvFeedback'),false,`Not ${b.dataset.letter}. A is 65, a is 97 — count from there to ${code}.`);
    });
    return;
  }
  if(n===5){
    const presetName=fresh('lv5preset',()=>pick(Object.keys(PRESETS)),k=>k);
    let grid=PRESETS[presetName].map(r=>r.split('').map(Number));
    let mode='draw';
    panel.innerHTML=stageHead(lv,'Load a preset, copy a random picture, or draw your own. Each row is one byte.')+`
      <div class="pixel-lab">
        <div><div class="pixel-grid" id="pixelGrid" role="group" aria-label="8 by 8 pixel grid"></div>
        <div class="target-picture" id="targetPicture" hidden></div></div>
        <div class="pixel-side">
          <div class="pixel-presets">
            ${Object.keys(PRESETS).map(k=>`<button type="button" class="btn small" data-preset="${k}">${k}</button>`).join('')}
            <button type="button" class="btn small" id="pixelClear">clear</button>
            <button type="button" class="btn small" id="pixelRandom">${pxIcon('shuffle')}<span>random art</span></button>
            <button type="button" class="btn small" id="pixelCopyQuest">copy quest</button>
          </div>
          <div class="pixel-bytes" id="pixelBytes"></div>
          <button type="button" class="btn primary" id="pixelDone">${pxIcon('check')}<span>Looks good — clear level</span></button>
        </div>
      </div><p class="quest-feedback" id="lvFeedback" role="status"></p>`;
    icons();bindReplay(n);
    let targetGrid=null;
    const draw=()=>{
      $('#pixelGrid').innerHTML=grid.map((row,y)=>row.map((v,x)=>
        `<button type="button" class="px-cell ${v?'on':''}" data-x="${x}" data-y="${y}" aria-pressed="${!!v}" aria-label="Pixel row ${y+1} column ${x+1}"></button>`).join('')).join('');
      $('#pixelBytes').innerHTML=grid.map(row=>{const bin=row.join('');
        return `<div><span>${bin}</span><b>${parseInt(bin,2)}</b></div>`}).join('');
    };
    draw();
    $('#pixelGrid').addEventListener('click',e=>{
      const c=e.target.closest('.px-cell');if(!c)return;
      grid[Number(c.dataset.y)][Number(c.dataset.x)]^=1;sfx('flip');draw();
      if(mode==='copy'&&targetGrid&&JSON.stringify(grid)===JSON.stringify(targetGrid)){
        feedback($('#lvFeedback'),true,'Perfect copy — picture stored as 8 bytes!');awardLevel(5);refreshTabs();showClearActions(panel,5);mode='draw'}
    });
    panel.addEventListener('click',e=>{
      const p=e.target.closest('[data-preset]');
      if(p){grid=PRESETS[p.dataset.preset].map(r=>r.split('').map(Number));mode='draw';sfx('coin');draw();
        feedback($('#lvFeedback'),true,`${p.dataset.preset} loaded — read each row as a byte.`)}
    });
    $('#pixelClear').addEventListener('click',()=>{grid=Array.from({length:8},()=>Array(8).fill(0));draw()});
    $('#pixelRandom').addEventListener('click',()=>{
      grid=Array.from({length:8},(_,y)=>Array.from({length:8},(_,x)=>{
        const mirror=x<4?Math.random()<.42:grid[y][7-x];return mirror?1:0}));
      draw();sfx('coin');feedback($('#lvFeedback'),true,'Random symmetric art generated — its bytes are on the side.');
    });
    $('#pixelCopyQuest').addEventListener('click',()=>{
      mode='copy';
      targetGrid=Array.from({length:8},()=>Array.from({length:8},()=>Math.random()<.32?1:0));
      grid=Array.from({length:8},()=>Array(8).fill(0));draw();
      const tp=$('#targetPicture');tp.hidden=false;
      tp.innerHTML='<span class="mini-label">COPY THIS</span><div class="mini-grid">'+
        targetGrid.flat().map(v=>`<i class="${v?'on':''}"></i>`).join('')+'</div>';
      feedback($('#lvFeedback'),true,'Copy quest: match the small picture exactly.');
    });
    $('#pixelDone').addEventListener('click',()=>{
      const on=grid.flat().reduce((a,b)=>a+b,0);
      if(on<4){feedback($('#lvFeedback'),false,'Draw at least a few pixels first — or load a preset.');return}
      feedback($('#lvFeedback'),true,'Picture stored as 8 bytes. Quest complete!');
      awardLevel(5);refreshTabs();showClearActions(panel,5);
    });
    return;
  }
  if(n===6||n===7){
    const v=fresh('lv'+n,()=>ri(17,250),x=>String(x)),base=n===6?16:8,name=n===6?'hex':'octal';
    const shown=formatBase(BigInt(v),base);
    const wrong=shuffle([v+ri(1,20),Math.max(1,v-ri(1,20)),v+16,v-16].filter((x,i,a)=>x>0&&x!==v&&a.indexOf(x)===i)).slice(0,3);
    const choices=shuffle([v,...wrong]);
    const digits=shown.split('').map(d=>`<span class="q-digit">${d}</span>`).join('');
    const canvas=`<span class="q-canvas-label">${name.toUpperCase()} VALUE</span><span class="q-digits">${digits}</span>
      <span class="q-canvas-note">${n===6?'Each hex digit is exactly 4 bits.':'Each octal digit is exactly 3 bits.'}</span>`;
    choiceQuest(panel,lv,`What is ${name} <b>${shown}</b> in decimal?`,choices,choices.indexOf(v),
      n===6?`${shown} = ${Math.floor(v/16)}×16 + ${v%16} = ${v}.`:`${shown} octal expands by place values of 8: it equals ${v}.`,canvas);
    return;
  }
  if(n===8){
    const pair=fresh('lv8',()=>[ri(9,120),ri(9,120)],p=>p.join('+'));
    const[a,b]=pair,ans=a+b;
    const choices=shuffle([ans,ans+1,ans-1,ans+16]);
    const canvas=`<span class="q-canvas-label">BINARY ADDITION</span>
      <span class="q-stack"><span>${group4(binStr(a,8))}</span><span><i>+</i>${group4(binStr(b,8))}</span><span class="q-stack-line"></span><span class="q-stack-q">? ? ? ? ? ? ? ?</span></span>
      <span class="q-canvas-note">1 + 1 writes 0 and carries 1 to the left.</span>`;
    choiceQuest(panel,lv,`<b>${group4(binStr(a,8))} + ${group4(binStr(b,8))}</b> = ? (decimal)`,choices,choices.indexOf(ans),
      `${a} + ${b} = ${ans} = ${group4(binStr(ans,8))}. Carries ripple left.`,canvas);
    return;
  }
  if(n===9){
    const v=fresh('lv9',()=>-ri(1,120),x=>String(x)),pattern=toPattern(BigInt(v),8),bin=pattern.toString(2).padStart(8,'0');
    const wrong=shuffle([binStr(Math.abs(v),8),bin.split('').map(c=>c==='1'?'0':'1').join(''),binStr(256+v-1,8)]);
    const choices=shuffle([group4(bin),...wrong.map(group4)]);
    const canvas=`<span class="q-canvas-label">ENCODE ${v} · 8-BIT</span>
      <span class="q-steps"><span><b>1</b> Write ${Math.abs(v)}: ${group4(binStr(Math.abs(v),8))}</span>
      <span><b>2</b> Invert every bit</span><span><b>3</b> Add 1</span></span>`;
    choiceQuest(panel,lv,`Encode <b>${v}</b> in 8-bit two’s complement.`,choices,choices.indexOf(group4(bin)),
      `Invert ${group4(binStr(Math.abs(v),8))} then add 1 → ${group4(bin)}.`,canvas);
    return;
  }
  if(n===10){
    const triple=fresh('lv10',()=>[pick(['AND','OR','XOR']),ri(0,15),ri(0,15)],p=>p.join('|'));
    const[op,a,b]=triple;
    const ans=op==='AND'?a&b:op==='OR'?a|b:a^b;
    const choices=shuffle([ans,...shuffle([a&b,a|b,a^b,15-ans].filter((x,i,arr)=>x!==ans&&arr.indexOf(x)===i)).slice(0,3)]);
    const row=(label,val)=>`<span class="q-row"><i>${label}</i>${binStr(val,4).split('').map(bit=>`<b class="${bit==='1'?'on':''}">${bit}</b>`).join('')}</span>`;
    const canvas=`<span class="q-canvas-label">${op} · COLUMN BY COLUMN</span>
      <span class="q-rows">${row('A',a)}${row('B',b)}<span class="q-row q-row-op"><i>${op}</i><em>decide each column</em></span></span>`;
    choiceQuest(panel,lv,`<b>${binStr(a,4)} ${op} ${binStr(b,4)}</b> = ? (decimal)`,choices,choices.indexOf(ans),
      `Column by column gives ${binStr(ans,4)} = ${ans}.`,canvas);
    return;
  }
  if(n===11){
    const round=fresh('lv11',()=>[Math.random()<.5,pick([3,5,6,9,10,12,17,20,25,33,40,50,65,80]),ri(1,3)],p=>p.join('|'));
    const[left,v,sh]=round;
    const ans=left?v*(2**sh):Math.floor(v/(2**sh));
    const choices=shuffle([ans,left?v+sh:v-sh,left?v*(2**(sh+1)):Math.floor(v/(2**(sh+1))),ans+1].filter((x,i,a)=>a.indexOf(x)===i));
    const canvas=`<span class="q-canvas-label">SHIFT ${left?'LEFT':'RIGHT'} × ${sh}</span>
      <span class="q-shift"><span>${group4(binStr(v,8))}</span><b>${left?'<<':'>>'} ${sh}</b><span class="q-shift-q">? ? ? ? ? ? ? ?</span></span>
      <span class="q-canvas-note">${left?'Every left shift doubles the value.':'Every right shift halves it (remainder dropped).'}</span>`;
    choiceQuest(panel,lv,`<b>${v} ${left?'<<':'>>'} ${sh}</b> = ?`,choices,choices.indexOf(ans),
      left?`Each left shift doubles: ${v} × ${2**sh} = ${ans}.`:`Each right shift halves: ${v} ÷ ${2**sh} = ${ans} (remainder dropped).`,canvas);
    return;
  }
  /* boss: random questions */
  panel.innerHTML=stageHead(lv,'Answer 5 random questions before the timer ends. Wrong answer = lose a heart. Questions never repeat.')+`
    <div class="boss-hud"><span class="hud-chip-stat" id="bossTimer">TIME 60</span><span class="hud-chip-stat" id="bossScore">SCORE 0</span><span class="hud-chip-stat" id="bossQ">Q 0/5</span><span class="hud-chip-stat" id="bossHearts">${heartsHTML(3)}</span></div>
    <div id="bossBody"><button type="button" class="btn primary big-btn full-btn" id="bossStart">${pxIcon('play')}<span>START BOSS FIGHT</span></button></div>
    <p class="quest-feedback" id="lvFeedback" role="status"></p>`;
  icons();bindReplay(n);
  $('#bossStart').addEventListener('click',()=>{
    let qi=0,score=0,lives=3,time=60;
    const timer=setInterval(()=>{time--;const el=$('#bossTimer');
      if(!el){clearInterval(timer);return}el.textContent='TIME '+time;
      if(time<=0)end(false,'Time up! The boss wins this round.')},1000);
    const end=(won,msg)=>{
      clearInterval(timer);
      $('#bossBody').innerHTML=`<div class="boss-end"><img class="end-sprite" data-zibi src="${won?SPRITE_ZIBI_CELEBRATE:SPRITE_ZIBI_BLINK}" alt="">
        <p>${msg}</p><p class="boss-final">SCORE ${score}</p>
        <button type="button" class="btn full-btn" id="bossRetry">${pxIcon('shuffle')}<span>Play again (new questions)</span></button></div>`;
      $('#bossRetry').addEventListener('click',()=>renderStage(12));
      if(won){awardLevel(12);refreshTabs()}
    };
    const ask=()=>{
      if(qi>=5){end(lives>0,'BOSS DEFEATED! You know your bits.');return}
      const q=makeQuestion('mixed',qi<2?'easy':'medium');
      const bq=$('#bossQ');if(bq)bq.textContent='Q '+(qi+1)+'/5';
      $('#bossScore').textContent='SCORE '+score;
      $('#bossHearts').innerHTML=heartsHTML(lives);
      $('#bossBody').innerHTML=`<div class="boss-q"><span class="quest-label">${pxIcon('star')} QUESTION ${qi+1}/5</span><span class="boss-q-text">${q.prompt}</span></div>${questionHTML(q)}
        ${q.input==='bits'?'':'<button type="button" class="btn primary q-submit" id="qSubmit">'+pxIcon('check')+'<span>Check answer</span></button>'}`;
      icons();
      bindQuestion($('#bossBody'),q,(ok,given)=>{
        recordAnswer(ok,0);
        if(ok){score+=100+time;feedback($('#lvFeedback'),true,'Correct! '+q.why)}
        else{lives--;feedback($('#lvFeedback'),false,'Ouch! '+q.why);
          $('#bossHearts').innerHTML=heartsHTML(Math.max(0,lives))}
        qi++;
        setTimeout(()=>{if(lives<=0)end(false,'Out of hearts! The boss wins this round.');else ask()},ok?800:1600);
      });
    };
    sfx('coin');ask();
  });
}
function renderEndless(){
  const panel=$('#stagePanel');
  let streak=0,score=0,lives=3,diff='easy';
  panel.innerHTML=`
  <div class="stage-head">
    <span class="stage-sprite-tile"><img class="stage-sprite" src="${SPRITE_CHEST}" alt=""></span>
    <div class="stage-head-copy"><h2>Arcade Generator</h2><p>Fresh questions every run — the generator remembers recent ones so they do not repeat. Difficulty rises with your streak. Three hearts: how far can you go?</p></div>
    <button type="button" class="btn small replay-btn" id="endRestart">${pxIcon('shuffle')}<span>New run</span></button></div>
  ${stageInfoHTML([['zap','MODE','ENDLESS'],['star','REWARD','+2 XP'],
    ['trophy','BEST',game.bestEndless||0],['heart','LIVES','3']])}
  <div class="quest-box"><span class="quest-label">${pxIcon('zap')} ENDLESS</span><span class="quest-goal">Answer, build streak, earn <b>+2 XP</b> per correct answer.</span></div>
  <div class="boss-hud"><span class="hud-chip-stat" id="endScore">SCORE 0</span><span class="hud-chip-stat" id="endStreak">STREAK 0</span>
  <span class="hud-chip-stat" id="endDiff">EASY</span><span class="hud-chip-stat" id="endHearts">${heartsHTML(3)}</span></div>
  <div id="endBody"></div><p class="quest-feedback" id="endFeedback" role="status"></p>`;
  icons();
  $('#endRestart').addEventListener('click',()=>{sfx('coin');renderEndless()});
  const ask=()=>{
    diff=streak>=8?'hard':streak>=4?'medium':'easy';
    $('#endScore').textContent='SCORE '+score;
    $('#endStreak').textContent='STREAK '+streak;
    $('#endDiff').textContent=diff.toUpperCase()+(diff==='easy'?' · 4-BIT':diff==='medium'?' · 8-BIT':' · 16-BIT');
    $('#endHearts').innerHTML=heartsHTML(lives);
    const q=makeQuestion('mixed',diff);
    $('#endBody').innerHTML=`<div class="boss-q"><span class="quest-label">${pxIcon('zap')} QUESTION</span><span class="boss-q-text">${q.prompt}</span></div>${questionHTML(q)}
      ${q.input==='bits'?'':'<button type="button" class="btn primary q-submit" id="qSubmit">'+pxIcon('check')+'<span>Check answer</span></button>'}`;
    icons();
    bindQuestion($('#endBody'),q,(ok,given)=>{
      recordAnswer(ok,streak+(ok?1:0));
      if(ok){streak++;score+=100+streak*10;const up=addXP(2);refreshTabs();
        feedback($('#endFeedback'),true,'Correct! '+q.why+' (+2 XP)'+(up?` PLAYER LV.${up}! XP bar restarted.`:''))}
      else{lives--;streak=0;feedback($('#endFeedback'),false,'Ouch! '+q.why)}
      if(score>(game.bestEndless||0)){game.bestEndless=score;saveGame()}
      setTimeout(()=>{
        if(lives<=0){
          $('#endBody').innerHTML=`<div class="boss-end"><img class="end-sprite" data-zibi src="${SPRITE_ZIBI_BLINK}" alt="">
          <p>Game over — final score ${score}. Best: ${game.bestEndless}.</p>
          <button type="button" class="btn primary full-btn" id="endRetry">${pxIcon('play')}<span>New endless run</span></button></div>`;
          icons();
          $('#endRetry').addEventListener('click',renderEndless);sfx('bad');
        }else ask();
      },ok?800:1700);
    });
  };
  ask();
}

/* ---------- legal ---------- */
function renderLegal(route){
  const privacy=route==='privacy',tl=lang==='tl';
  const updated='2026-12-31';
  const sections=privacy?[
    ['home',tl?'Buod':'The short version',tl
      ?'Gumagana ang Zibit sa browser mo. Walang account, walang ads, walang analytics o tracking script, at hindi nagse-set ng cookies ang Zibit. Hindi ipinapadala sa server ng Zibit ang progress o mga tinatype mo.'
      :'Zibit runs in your browser. There are no accounts, ads, analytics or tracking scripts, and Zibit does not set cookies. Your progress and anything you type are not sent to a Zibit server.'],
    ['copy',tl?'Ano ang naka-save sa device mo':'What is saved on your device',tl
      ?'Gumagamit ang Zibit ng localStorage ng browser para maalala ang theme, language, sound at animation settings; ang huling Bit Playground at Number Lab state; XP, cleared levels, lessons, daily streak, challenge stats, Arena preferences at recent-question history para hindi paulit-ulit ang tanong. Nananatili ang mga ito sa browser at device na ito.'
      :'Zibit uses your browser\u2019s localStorage to remember theme, language, sound and animation settings; your last Bit Playground and Number Lab state; XP, cleared levels, lessons, daily streak, challenge stats, Arena preferences and recent-question history so questions do not repeat. These stay in this browser on this device.'],
    ['file-text',tl?'Export, import at pagbura':'Export, import and deleting data',tl
      ?'Kapag nag-export ka sa Settings, gagawa ang browser mo ng JSON backup file na ikaw ang magse-save. Kapag nag-import ka, binabasa ng Zibit ang file na pinili mo sa device mo; hindi ito ina-upload. Maaari mong i-reset ang progress sa Settings, o burahin ang site data ng Zibit sa browser settings para alisin lahat ng localStorage nito. Kapag binura mo ang browser data, mawawala rin ang progress na walang backup.'
      :'When you export in Settings, your browser creates a JSON backup file for you to save. When you import, Zibit reads the file you choose on your device; it is not uploaded. You can reset progress in Settings, or clear Zibit\u2019s site data in your browser settings to remove all of its localStorage. Clearing browser data also removes progress that has no backup.'],
    ['terminal',tl?'Network at third parties':'Network and third parties',tl
      ?'Naka-host ang site sa Vercel, kaya natatanggap ng Vercel ang normal na web request na kailangan para i-serve ang page at maaaring magproseso ng standard request logs ayon sa sarili nitong policy. Naglo-load ang dalawang pixel label fonts mula sa Google Fonts. Ang ibang fonts, icons at sprites ay kasama na sa site. Kapag nag-click ka ng external link gaya ng GitHub, MDN, Unicode o Debian, ang site na iyon ang makakatanggap ng request mo at ang policy nila ang susundin.'
      :'The site is hosted on Vercel, so Vercel receives the normal web request needed to serve the page and may process standard request logs under its own policy. Two pixel label fonts load from Google Fonts. The other fonts, icons and sprites are included with the site. When you click an external link such as GitHub, MDN, Unicode or Debian, that site receives your request and its own policy applies.'],
    ['shield',tl?'Mga bata at sensitibong info':'Children and sensitive information',tl
      ?'Hindi humihingi ang Zibit ng pangalan, email, password, bayad o iba pang personal na impormasyon. Huwag maglagay ng sensitibong impormasyon sa mga text field; pang-practice lang ang mga ito at nananatili sa device mo, pero ang sinumang may access sa browser mo ay maaaring makakita ng naka-save na state.'
      :'Zibit does not ask for your name, email, password, payment or other personal information. Do not put sensitive information into its text fields; they are for practice and stay on your device, but anyone with access to your browser may be able to see saved state.'],
    ['sparkles',tl?'Pagbabago at tanong':'Changes and questions',tl
      ?'Kapag nagbago ang paraan ng pag-save o pag-load ng data ng Zibit, ia-update ang page na ito at ang petsa sa itaas. Para sa tanong o correction, mag-open ng issue o discussion sa GitHub repository ng Zibit.'
      :'If how Zibit saves or loads data changes, this page and the date above will be updated. For questions or corrections, open an issue or discussion in the Zibit GitHub repository.']
  ]:[
    ['home',tl?'Buod':'The short version',tl
      ?'Libre at pang-aral ang Zibit. Sa paggamit nito, sumasang-ayon kang gamitin ito nang responsable at nauunawaan mong ibinibigay ito nang “as is,” walang warranty.'
      :'Zibit is a free educational tool. By using it, you agree to use it responsibly and understand that it is provided “as is,” without warranty.'],
    ['book-open',tl?'Pang-aral na gamit':'Educational use',tl
      ?'Gamitin ang Zibit para matuto, mag-practice at magturo. Sinisikap na maging tama ang lessons, explanations at computations, pero maaaring may pagkakamali. Para sa graded work, exam o mahalagang desisyon, i-verify pa rin sa course material o mapagkakatiwalaang reference.'
      :'Use Zibit to learn, practice and teach. Lessons, explanations and computations aim to be correct, but mistakes are possible. For graded work, exams or important decisions, verify against your course material or a trusted reference.'],
    ['shield',tl?'Responsableng paggamit':'Responsible use',tl
      ?'Huwag gamitin ang Zibit para manira, mang-abuso, mag-overload ng service, o lumabag sa batas o karapatan ng iba. Huwag maglagay ng sensitibong personal na impormasyon sa mga practice field.'
      :'Do not use Zibit to damage, abuse or overload the service, or to break the law or infringe anyone else\u2019s rights. Do not put sensitive personal information into its practice fields.'],
    ['copy',tl?'Progress at availability':'Progress and availability',tl
      ?'Naka-save ang progress sa localStorage ng browser mo, hindi sa account. Maaari itong mawala kapag nag-clear ka ng browser data, nagpalit ng device o browser, o nagbago ang storage format. Gamitin ang export sa Settings kung mahalaga ang backup. Maaaring magbago, maantala o mahinto ang site o mga feature nito anumang oras.'
      :'Progress is saved in your browser\u2019s localStorage, not in an account. It can be lost if you clear browser data, switch device or browser, or if the storage format changes. Use export in Settings if a backup matters to you. The site and its features may change, be interrupted or stop at any time.'],
    ['github',tl?'Open source at content':'Open source and content',tl
      ?'Open source ang code ng Zibit sa ilalim ng MIT License; ang buong license text ay nasa repository. Ang third-party fonts at icon assets ay sumusunod sa kani-kanilang license na nakalista sa ASSETS.md. Ang contributions sa GitHub ay tinatanggap sa ilalim ng parehong project license maliban kung may ibang nakasaad.'
      :'Zibit\u2019s code is open source under the MIT License; the full license text is in the repository. Third-party fonts and icon assets remain under their own licenses, listed in ASSETS.md. Contributions on GitHub are accepted under the same project license unless stated otherwise.'],
    ['file-text',tl?'External links at pagbabago':'External links and changes',tl
      ?'Ang mga link papunta sa GitHub, MDN, Unicode, Debian at iba pang site ay para sa reference; hindi kontrolado ng Zibit ang content o policies nila. Maaaring i-update ang Terms na ito habang nagbabago ang Zibit, at ang petsa sa itaas ang magpapakita ng pinakabagong bersyon. Para sa tanong, mag-open ng issue o discussion sa GitHub.'
      :'Links to GitHub, MDN, Unicode, Debian and other sites are for reference; Zibit does not control their content or policies. These Terms may be updated as Zibit changes, and the date above will show the latest version. For questions, open an issue or discussion on GitHub.']
  ];
  const cards=sections.map(([icon,title,body],i)=>`
    <section class="legal-card">
      <div class="legal-card-head"><span class="legal-icon" aria-hidden="true">${pxIcon(icon)}</span>
      <h2><span class="idx">0${i+1}</span>${title}</h2></div><p>${body}</p>
    </section>`).join('');
  $('#app').innerHTML=`<div class="legal-page">
    ${pageHead(tl?'Zibit · Legal':'Zibit · Legal',privacy?t('privacy'):t('terms'),
      privacy?(tl?'Ano ang naka-save ng Zibit, saan ito nananatili, at aling external services ang nakakakita ng normal na web request.':'What Zibit saves, where it stays, and which external services see a normal web request.')
      :(tl?'Ang simpleng kasunduan sa paggamit ng Zibit bilang libreng pang-aral na tool.':'The plain-language agreement for using Zibit as a free learning tool.'),
      privacy?SPRITE_SHIELD:SPRITE_BOOK)}
    ${infoCells(privacy?[
      ['home',tl?'ACCOUNT':'ACCOUNT',tl?'WALA':'NONE','is-done'],
      ['shield','TRACKING',tl?'WALA':'NONE','is-done'],
      ['copy','STORAGE','LOCAL ONLY'],
      ['terminal',tl?'NA-UPDATE':'UPDATED',updated.toUpperCase()]]:[
      ['coin',tl?'PRESYO':'PRICE',tl?'LIBRE':'FREE','is-done'],
      ['book-open',tl?'GAMIT':'USE',tl?'PANG-ARAL':'LEARNING'],
      ['github','LICENSE','MIT'],
      ['terminal',tl?'NA-UPDATE':'UPDATED',updated.toUpperCase()]],'legal-info')}
    ${canvasDivider(privacy?(tl?'CANVAS NG PRIVACY':'PRIVACY CANVAS'):(tl?'CANVAS NG TERMS':'TERMS CANVAS'))}
    <div class="quest-box legal-rule"><span class="quest-label">${pxIcon('star')} ${tl?'MAHALAGA':'IMPORTANT'}</span>
      <span class="quest-goal">${privacy
        ?(tl?'Nasa browser mo lang ang progress mo. Walang Zibit account na kailangang burahin o i-export mula sa server.':'Your progress lives only in your browser. There is no Zibit account to delete or export from a server.')
        :(tl?'Pang-practice at pang-aral ang Zibit — i-verify pa rin ang sagot para sa graded work.':'Zibit is for practice and learning — still verify answers for graded work.')}</span></div>
    <div class="legal-grid">${cards}</div>
    <nav class="legal-actions" aria-label="${tl?'Kaugnay na pages':'Related pages'}">
      <a class="btn primary" href="#${privacy?'terms':'privacy'}">${pxIcon('file-text')}<span>${privacy?t('terms'):t('privacy')}</span></a>
      <a class="btn" href="#settings">${pxIcon('settings-cog')}<span>${t('settings')}</span></a>
      <a class="btn" href="https://github.com/MikeyMadeIt/zibit/issues/new" target="_blank" rel="noopener">${pxIcon('github')}<span>${tl?'Magtanong sa GitHub':'Ask on GitHub'}</span></a>
    </nav>
  </div>`;
  icons();
}

/* ---------- router ---------- */
function route(){
  const raw=location.hash.replace(/^#/,'');
  const [path,query]=raw.split('?');
  let id=ALIAS[path]!==undefined?ALIAS[path]:path;
  let learnParams=query?new URLSearchParams(query):null;
  if(path.startsWith('learn/')){id='learn';
    learnParams=new URLSearchParams('lesson='+encodeURIComponent(path.slice(6)))}
  if(!ROUTE_KEY[id]&&id!=='privacy'&&id!=='terms')id='dashboard';
  if(arenaCleanup&&id!=='challenges'){arenaCleanup();arenaCleanup=null}
  document.documentElement.lang=lang;
  closeDrawer();
  renderNav(id);
  if(id==='dashboard')renderDashboard();
  else if(id==='playground')renderPlayground(query?new URLSearchParams(query):null);
  else if(id==='levels')renderLevels(query?new URLSearchParams(query):null);
  else if(id==='number-lab')renderNumberLab(query?new URLSearchParams(query):null);
  else if(id==='logic-lab')renderLogicLab(query?new URLSearchParams(query):null);
  else if(id==='text-lab')renderTextLab(query?new URLSearchParams(query):null);
  else if(id==='challenges')renderChallenges();
  else if(id==='learn')renderLearn(learnParams);
  else if(id==='cheat-sheet')renderCheatSheet(query?new URLSearchParams(query):null);
  else if(id==='settings')renderSettings();
  else if(id==='privacy'||id==='terms')renderLegal(id);
  else renderDashboard();
  const lessonTitle=id==='learn'&&learnParams?LESSONS.find(l=>l.id===learnParams.get('lesson')):null;
  document.title=id==='dashboard'?'Zibit — Play with bits. Understand computing.'
    :lessonTitle?`${lessonTitle.title} — ${t('learn')} — Zibit`:`${t(ROUTE_KEY[id]||id)} — Zibit`;
  window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);
$('#themeBtn').addEventListener('click',toggleTheme);
setTimeout(()=>{const other=document.documentElement.dataset.theme==='light'?'dark':'light';
  const l=document.createElement('link');l.rel='prefetch';l.as='image';
  l.href='assets/img/bg-halftone-waves-'+other+'.svg?v=60';document.head.appendChild(l)},1200);
$('#themeBtnMobile').addEventListener('click',toggleTheme);
$('#drawerBackdrop').addEventListener('click',closeDrawer);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){const wasOpen=$('#sidebar').classList.contains('open');closeDrawer();if(wasOpen){const cm=$('#cmdMenu');if(cm)cm.focus()};return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(document.querySelector('.modal-backdrop:not([hidden])'))return;
  const tag=document.activeElement&&document.activeElement.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA')return;
  const id=Object.keys(NAV_KEYS).find(k=>NAV_KEYS[k]===e.key);
  if(id)location.hash='#'+id;
});
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  lang=b.dataset.lang;store.setRaw('zibit_v2_lang',lang);route();
}));
applySettings();
if(settings.sound!==undefined&&game.sound!==settings.sound){/* keep game.sound as source */settings.sound=game.sound;applySettings()}
setThemeIcon();syncThemeChrome();document.documentElement.lang=lang;
route();

/* ---------- pixel assets + boot ---------- */
$$('[data-sprite]').forEach(el=>{el.innerHTML=`<img data-zibi src="${SPRITE_ZIBI_IDLE}" alt="">`});
startZibiAnimation();
(function boot(){
  const el=$('#boot');if(!el)return;
  let bootMotion='full';try{bootMotion=(JSON.parse(localStorage.getItem('zibit_v2_settings')||'{}').motion)||'full'}catch(e){}
  if(bootMotion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return}
  const cells=$$('#bootBar i'),txt=$('#bootTxt'),bits=$$('.boot-reg i');
  const words=['loading bits…','building register…','00101010 = 42','ready'];
  /* Playground-style tiles: slow ON/OFF color wave, one step per progress
     segment below (synced), no flip/transform; lands on 00101010 = 42 */
  const patterns=[0b10000000,0b11000000,0b01100000,0b00110000,
    0b00011000,0b00001100,0b00000110,0b00101010];
  const setBits=value=>{
    bits.forEach((bit,index)=>{
      const on=Boolean(value&(1<<(7-index)));
      bit.classList.toggle('on',on);
      bit.textContent=on?'1':'0';
    });
  };
  let i=0,done=false;
  const finish=()=>{if(done)return;done=true;setBits(42);
    if(txt)txt.textContent=words[3];
    el.classList.add('done');setTimeout(()=>el.remove(),320)};
  const step=()=>{
    if(done)return;
    if(i<cells.length){
      cells[i].classList.add('on');
      setBits(patterns[Math.min(i,patterns.length-1)]);
      if(txt)txt.textContent=words[Math.min(2,Math.floor(i/3))];
      i++;setTimeout(step,150);
    }else setTimeout(finish,460);
  };
  requestAnimationFrame(()=>requestAnimationFrame(step));
  setTimeout(finish,2400); /* failsafe: never trap */
})();
