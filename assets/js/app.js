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
  const chips=groups.length?groups.map((g,i)=>`<span class="sum-term">${i?'<span class="sum-op" aria-hidden="true">'+(g.value<0n?'−':'+')+'</span>':''}<span class="sum-chip ${g.value<0n?'neg':''}"><b>${fmtNum(g.value<0n?-g.value:g.value)}</b><small>${g.label}${g.count>1?' · '+g.count+' on':''}</small></span></span>`).join('')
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
  const start=performance.now(),dur=Math.min(520,260+Math.min(260,Math.abs(Math.log10(Math.abs(to-from)+1))*70));
  const tick=now=>{
    const k=Math.min(1,(now-start)/dur),ease=1-Math.pow(1-k,3);
    const val=Math.round(from+(to-from)*ease);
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
      ${pxIcon(icon)}<span>${t(ROUTE_KEY[id])}</span><span class="nav-key" aria-hidden="true">${NAV_KEYS[id]||''}</span></a>`).join('')
  ).join('');
  $$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const r=readings(pgPattern,pg.width);
  $('#sideStatus').innerHTML=`${pg.width}-bit · <b>${r.binaryGrouped}</b> = ${pgSigned?r.signed:r.unsigned}`;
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
function toggleTheme(){
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  document.documentElement.dataset.theme=next;
  store.setRaw('zibit_v2_theme',next);setThemeIcon();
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
  return{key,target,done:saved.date===key&&saved.done,streak:saved.streak||0,saved};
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
  $('#app').innerHTML=`
  <section class="hero home-hero">
    <div class="hero-copy">
      <div class="hud-row"><span class="hud-chip"><img class="hud-sprite" src="${SPRITE_STAR}" alt=""><span>LV.01</span></span><span class="hud-chip"><img class="hud-sprite" src="${SPRITE_HEART}" alt=""><span>${d.streak} ${t('streak')}</span></span><span class="hud-chip kicker-chip"><span>${t('heroKicker')}</span></span></div>
      <h1>${t('heroTitle')}</h1>
      <p>${t('heroLead')}</p>
      <div class="hero-cta">
        <a class="btn primary" href="#playground?bits=8&value=${heroPattern.toString()}" id="heroOpen"><span>${t('openPg')}</span>${pxIcon('arrow-right')}</a>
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
    <section class="dash-card">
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
if(!['full','reduced','off'].includes(settings.motion))settings.motion='full';
function applySettings(){document.body.dataset.motion=settings.motion;store.set('zibit_v2_settings',settings)}
function startZibiAnimation(){
  const frames=[SPRITE_ZIBI_IDLE,SPRITE_ZIBI_IDLE,SPRITE_ZIBI_BLINK,SPRITE_ZIBI_IDLE,SPRITE_ZIBI_WAVE,SPRITE_ZIBI_HAPPY];
  let i=0;setInterval(()=>{if(settings.motion!=='full')return;i=(i+1)%frames.length;
    $$('img[data-zibi]').forEach(el=>{if(el.dataset.pose!=='celebrate')el.src=frames[i]})},720);
}
function pageHead(kicker,title,sub,sprite=SPRITE_ZIBI_IDLE,actions=''){
  return `<div class="page-head v15-head"><div class="ph-copy"><div class="kicker">${kicker}</div><h1>${title}</h1><p>${sub}</p>${actions}</div>
  <img class="ph-sprite" src="${sprite}" alt=""></div>`;
}
function segHTML(id,items,active){
  return `<div class="segmented wrap-seg" id="${id}" role="group">${items.map(([v,l])=>`<button type="button" data-v="${v}" class="${String(v)===String(active)?'active':''}">${l}</button>`).join('')}</div>`;
}
function bindSeg(id,fn){const el=document.getElementById(id);if(el)el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;[...el.children].forEach(x=>x.classList.toggle('active',x===b));sfx('flip');fn(b.dataset.v)})}
function progressData(){
  const old=store.get('zibit_progress',{});
  const p=store.get('zibit_v2_progress',{lessonsDone:[],answered:old.played||0,correct:old.correct||0,best:old.best||0});
  if(!Array.isArray(p.lessonsDone))p.lessonsDone=[];
  p.lessons=p.lessonsDone.length;return p;
}
function saveProgress(p){p.lessons=(p.lessonsDone||[]).length;store.set('zibit_v2_progress',p)}
function recordAnswer(ok,streak=0){
  const p=progressData();p.answered=(p.answered||0)+1;if(ok)p.correct=(p.correct||0)+1;
  p.best=Math.max(p.best||0,streak);saveProgress(p);
}

/* ---------- Number Lab ---------- */
function renderNumberLab(params){
  let tab=(params&&params.get('tab'))||'convert';
  if(!['convert','arith','twos'].includes(tab))tab='convert';
  $('#app').innerHTML=pageHead('Zibit · Number Lab','Number Lab','Convert any number system, watch carries and borrows, and see how negative numbers are stored.',SPRITE_CALC)+`
  ${segHTML('nlTabs',[['convert','Convert'],['arith','Add & Subtract'],['twos',"Two's Complement"]],tab)}
  <section class="lab-panel" id="nlBody"></section>`;
  icons();bindSeg('nlTabs',v=>{tab=v;draw()});
  function draw(){tab==='convert'?drawConvert():tab==='arith'?drawArith():drawTwos();icons()}
  function drawConvert(){
    let from=Number(params&&params.get('from'))||2,to=Number(params&&params.get('to'))||16;
    if(!BASES.includes(from))from=2;if(!BASES.includes(to))to=16;
    let value=(params&&params.get('value'))||'101101';
    $('#nlBody').innerHTML=`
    <div class="lab-grid">
      <div class="lab-main">
        <div class="convert-controls">
          <div><span class="mini-label">1 · FROM</span>${segHTML('fromSeg',BASES.map(b=>[b,BASE_NAME[b]]),from)}</div>
          <button type="button" class="btn small swap-btn" id="swapBase" aria-label="Swap bases">⇄ Swap</button>
          <div><span class="mini-label">2 · TO</span>${segHTML('toSeg',BASES.map(b=>[b,BASE_NAME[b]]),to)}</div>
          <div class="field convert-field"><label for="convInput">3 · TYPE YOUR NUMBER</label>
            <input id="convInput" value="${esc(value)}" autocomplete="off" spellcheck="false">
            <div class="error" id="convError"></div></div>
        </div>
        <div class="answer-box"><span class="mini-label">ANSWER</span><strong id="convAnswer">—</strong>
          <button type="button" class="btn small" id="copyAnswer">Copy</button></div>
        <div class="examples"><span>Try:</span>${[['101101',2,16],['777',8,16],['2D',16,8],['97',10,2],['FF',16,10]].map(([v,f,t])=>`<button type="button" class="chip-btn" data-ex="${v}|${f}|${t}">${v} ${BASE_NAME[f]}→${BASE_NAME[t]}</button>`).join('')}</div>
      </div>
      <aside class="lab-side"><h2>All four readings</h2><div id="allReadings"></div>
        <h2 class="side-h">Step by step</h2><div id="convSteps"></div></aside>
    </div>`;
    const update=()=>{
      value=$('#convInput').value;
      const res=convertAll(value,from),field=$('#convInput').closest('.field');
      if(!res.ok){field.classList.add('invalid');
        $('#convError').textContent=res.error==='empty'?'Type a number first.':`"${res.error}" is not a valid ${BASE_NAME[from]} digit.`;
        $('#convAnswer').textContent='—';$('#allReadings').innerHTML='';$('#convSteps').innerHTML='';return}
      field.classList.remove('invalid');
      $('#convAnswer').textContent=res[to];
      $('#allReadings').innerHTML=BASES.map(b=>`<button type="button" class="reading-row" data-copy="${res[b]}"><span>${BASE_NAME[b]}</span><b>${b===2?group4(res[b]):res[b]}</b></button>`).join('');
      $('#convSteps').innerHTML=conversionSteps(value,from,to).map((s,i)=>`<div class="step-card"><span class="step-n">${i+1}</span><div><h3>${s.label}</h3>${s.lines.map(l=>`<p class="mono-line">${esc(l)}</p>`).join('')}</div></div>`).join('');
      icons();
    };
    bindSeg('fromSeg',v=>{from=Number(v);update()});
    bindSeg('toSeg',v=>{to=Number(v);update()});
    $('#convInput').addEventListener('input',update);
    $('#swapBase').addEventListener('click',()=>{[from,to]=[to,from];
      $$('#fromSeg button').forEach(b=>b.classList.toggle('active',Number(b.dataset.v)===from));
      $$('#toSeg button').forEach(b=>b.classList.toggle('active',Number(b.dataset.v)===to));update()});
    $('#copyAnswer').addEventListener('click',()=>copyText($('#convAnswer').textContent));
    $('#nlBody').addEventListener('click',e=>{
      const c=e.target.closest('[data-copy]');if(c)copyText(c.dataset.copy);
      const ex=e.target.closest('[data-ex]');if(ex){const[v,f,t]=ex.dataset.ex.split('|');from=+f;to=+t;$('#convInput').value=v;
        $$('#fromSeg button').forEach(b=>b.classList.toggle('active',Number(b.dataset.v)===from));
        $$('#toSeg button').forEach(b=>b.classList.toggle('active',Number(b.dataset.v)===to));update()}
    });
    update();
  }
  function drawArith(){
    let op='add',width=8,a=45,b=27,step=99;
    $('#nlBody').innerHTML=`
    <div class="lab-toolbar">${segHTML('opSeg',[['add','Addition +'],['sub','Subtraction −']],op)}
      ${segHTML('wSeg',[[4,'4-bit'],[8,'8-bit'],[16,'16-bit']],width)}
      <button type="button" class="btn small" id="arithRandom">🎲 Random</button></div>
    <div class="entry-grid arith-entry">
      <div class="field"><label for="arithA">FIRST NUMBER (DECIMAL)</label><input id="arithA" type="number" value="${a}"><div class="error"></div></div>
      <div class="field"><label for="arithB">SECOND NUMBER (DECIMAL)</label><input id="arithB" type="number" value="${b}"><div class="error"></div></div>
    </div>
    <div class="arith-stage" id="arithStage"></div>
    <div class="row-actions"><button type="button" class="btn primary" id="arithPlay">▶ Step through columns</button>
    <button type="button" class="btn" id="arithAll">Show all</button></div>
    <p class="quest-feedback" id="arithNote" role="status"></p>`;
    const drawStage=()=>{
      const max=2**width-1;
      a=Math.max(0,Math.min(max,Number($('#arithA').value)||0));
      b=Math.max(0,Math.min(max,Number($('#arithB').value)||0));
      const A=binStr(a,width).split('').map(Number),B=binStr(b,width).split('').map(Number);
      let result,carryRow,notes=[];
      if(op==='add'){const r=addBits(A,B);result=r.sum;carryRow=r.carries;
        notes=A.map((_,i)=>{const pos=width-1-i;return `Column ${pos}: ${A[i]} + ${B[i]}${i<width-1&&carryRow[i+1]?' + carry 1':''} = write ${result[i]}${carryRow[i]?', carry 1 left':''}.`}).reverse();
      }else{
        // borrow visualization
        let borrow=0;result=Array(width);carryRow=Array(width).fill(0);
        for(let i=width-1;i>=0;i--){let d=A[i]-borrow-B[i];if(d<0){d+=2;carryRow[i]=1;borrow=1}else borrow=0;result[i]=d}
        notes=A.map((_,i)=>`Column ${width-1-i}: ${A[i]} − ${B[i]}${carryRow[i]?' needs a borrow from the left':''} = ${result[i]}.`).reverse();
        if(a<b)notes.push('Result wraps around in fixed width — that is two\u2019s complement negative territory.');
      }
      const shown=step>=width?width:step;
      const col=(arr,cls,label)=>`<div class="arith-row ${cls}"><span class="arith-label">${label}</span>${arr.map((v,i)=>{
        const fromRight=width-1-i;const active=fromRight<shown;const current=fromRight===shown-1;
        return `<span class="arith-cell ${active?'shown':''} ${current?'current':''}">${active?v:'·'}</span>`}).join('')}</div>`;
      const dec=parseInt(result.join(''),2);
      const signed=dec>=2**(width-1)?dec-2**width:dec;
      $('#arithStage').innerHTML=
        col(carryRow,'carry-row',op==='add'?'carry':'borrow')+
        col(A,'','A = '+a)+
        `<div class="arith-op">${op==='add'?'+':'−'}</div>`+
        col(B,'','B = '+b)+
        `<div class="arith-line"></div>`+
        col(result,'result-row','result')+
        `<div class="answer-box"><span class="mini-label">RESULT</span><strong>${group4(result.join(''))} = ${dec} unsigned · ${signed} signed</strong></div>`;
      $('#arithNote').textContent=shown===0?'Press step through — columns solve right to left.':notes[shown-1]||'';
      $('#arithNote').className='quest-feedback '+(shown>=width?'good':'');
    };
    bindSeg('opSeg',v=>{op=v;step=99;drawStage()});
    bindSeg('wSeg',v=>{width=Number(v);step=99;drawStage()});
    $('#arithA').addEventListener('input',()=>{step=99;drawStage()});
    $('#arithB').addEventListener('input',()=>{step=99;drawStage()});
    $('#arithRandom').addEventListener('click',()=>{const max=2**width-1;$('#arithA').value=ri(0,max);$('#arithB').value=ri(0,max);step=99;drawStage();sfx('coin')});
    $('#arithPlay').addEventListener('click',()=>{step=step>=width?1:step+1;drawStage();sfx(step>=width?'good':'flip')});
    $('#arithAll').addEventListener('click',()=>{step=99;drawStage()});
    drawStage();
  }
  function drawTwos(){
    let width=8;
    $('#nlBody').innerHTML=`
    <div class="lab-grid"><div class="lab-main">
      <div class="lab-toolbar">${segHTML('twW',[[4,'4-bit'],[8,'8-bit'],[16,'16-bit'],[32,'32-bit']],width)}</div>
      <div class="field"><label for="twInput">DECIMAL NUMBER (POSITIVE OR NEGATIVE)</label>
      <input id="twInput" type="number" value="-5"><div class="error" id="twError"></div></div>
      <div id="twSteps"></div>
      <div class="field"><label for="twDecode">OR DECODE BITS BACK TO SIGNED DECIMAL</label>
      <input id="twDecode" value="11111011" autocomplete="off"><div class="error" id="twDecError"></div></div>
      <div class="answer-box"><span class="mini-label">DECODED</span><strong id="twDecoded">—</strong></div>
    </div><aside class="lab-side"><h2>Range by width</h2>
      <div class="ref-scroll"><table class="ref"><thead><tr><th>Width</th><th>Signed range</th><th>Values</th></tr></thead>
      <tbody>${[4,8,16,32].map(w=>`<tr><td>${w}-bit</td><td>${-(2**(w-1))} … ${2**(w-1)-1}</td><td>${2**w}</td></tr>`).join('')}</tbody></table></div>
      <p class="side-note">The leftmost bit is the sign bit. Its place value counts as negative: in 8-bit it is worth −128, not +128.</p>
    </aside></div>`;
    const update=()=>{
      const raw=$('#twInput').value.trim(),field=$('#twInput').closest('.field');
      const range=rangeFor(width,true);
      if(!/^-?\d+$/.test(raw)||BigInt(raw)<range.min||BigInt(raw)>range.max){
        field.classList.add('invalid');$('#twError').textContent=`Enter a whole number from ${range.min} to ${range.max}.`;$('#twSteps').innerHTML='';return}
      field.classList.remove('invalid');
      const v=BigInt(raw),pattern=toPattern(v,width),bin=pattern.toString(2).padStart(width,'0');
      let steps;
      if(v>=0)steps=[['Write it in binary',group4(bin)],['Sign bit is 0','Positive numbers keep a 0 on the left.']];
      else{
        const pos=(-v).toString(2).padStart(width,'0');
        const inv=pos.split('').map(c=>c==='1'?'0':'1').join('');
        steps=[['Start with the positive value',`${-v} = ${group4(pos)}`],['Invert every bit',group4(inv)],['Add 1',`${group4(inv)} + 1 = ${group4(bin)}`],['Check with place values',sumLine(pattern,width,true).replace(/<[^>]+>/g,'')]];
      }
      $('#twSteps').innerHTML=steps.map(([h,l],i)=>`<div class="step-card"><span class="step-n">${i+1}</span><div><h3>${h}</h3><p class="mono-line">${esc(l)}</p></div></div>`).join('')
        +`<div class="answer-box"><span class="mini-label">${width}-BIT PATTERN</span><strong>${group4(bin)}</strong><button type="button" class="btn small" id="twCopy">Copy</button></div>`;
      $('#twCopy').addEventListener('click',()=>copyText(bin));
      const decRaw=$('#twDecode').value.replace(/[\s_]/g,''),df=$('#twDecode').closest('.field');
      if(/^[01]+$/.test(decRaw)&&decRaw.length<=32){
        df.classList.remove('invalid');
        const p=BigInt('0b'+decRaw);$('#twDecoded').textContent=`${signedFromPattern(p,decRaw.length)} (${decRaw.length}-bit signed)`;
      }else{df.classList.add('invalid');$('#twDecError').textContent='Type only 0s and 1s, up to 32 bits.';$('#twDecoded').textContent='—'}
    };
    bindSeg('twW',v=>{width=Number(v);update()});
    $('#twInput').addEventListener('input',update);
    $('#twDecode').addEventListener('input',update);
    update();
  }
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
        ['check',tl?'NAKIKITA':'PRINTABLE',printable+'/'+bytes.length,printable===bytes.length]]);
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
function fresh(scope,gen,keyFn,tries=40){
  let last;
  for(let i=0;i<tries;i++){last=gen();const k=scope+':'+keyFn(last);
    if(!recentQ.includes(k)){rememberQ(k);return last}}
  rememberQ(scope+':'+keyFn(last));return last;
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
  if(kind==='place'){const pos=ri(0,width-1);
    if(Math.random()<.5)return{kind,prompt:`In a ${width}-bit register, what is <b>bit ${pos}</b> worth?`,answer:String(2**pos),
      why:`Bit ${pos} is worth 2^${pos} = ${2**pos}.`,input:'number'};
    return{kind,prompt:`Which bit position is worth <b>${2**pos}</b>? (rightmost is bit 0)`,answer:String(pos),
      why:`${2**pos} = 2^${pos}, so it is bit ${pos}.`,input:'number'}}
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
function makeQuestion(type='mixed',diff='easy'){
  return fresh('q:'+type+':'+diff,()=>genQuestion(type,diff),
    q=>q.kind+'|'+q.prompt.replace(/<[^>]+>/g,''));
}
function questionHTML(q){
  if(q.input==='bits')return `<div class="bench stage-bench q-bench">
    <div class="bench-corners"><span class="corner-label">MSB</span><span class="bench-mid">${pxIcon('terminal')} Tap any bit</span><span class="pg-bench-width">${q.width}-BIT</span><span class="corner-label">LSB</span></div>
    <div id="qRegister" data-width="${q.width}">${registerHTML(0n,q.width,false,'q-bit')}</div>
    <div class="sum-line" id="qSum">${sumHTML(0n,q.width,false)}</div></div>`;
  return `<div class="field answer-field"><label for="qAnswer">YOUR ANSWER</label>
    <input id="qAnswer" autocomplete="off" spellcheck="false" placeholder="Type your answer" ${q.input==='number'?'inputmode="numeric"':''}></div>`;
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
  const submit=()=>{
    const given=input.value.trim().toUpperCase().replace(/[\s_]/g,'').replace(/^0X/,'');
    const want=q.answer.toUpperCase().replace(/[\s_]/g,'');
    const ok=given===want||(q.input==='number'&&given!==''&&Number(given)===Number(want));
    onAnswer(ok,input.value.trim());
  };
  panel.querySelector('#qSubmit').addEventListener('click',submit);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
  input.focus();
}

function renderChallenges(){
  let type='mixed',diff='easy',timed=true,session=null;
  $('#app').innerHTML=pageHead('Zibit · Challenge Arena','Challenge Arena','Random questions every run — guess, flip, convert, compute. Ten questions, instant explanations, never the same set twice.',SPRITE_SWORD)+`
  <section class="lab-panel" id="arenaSetup">
    <div class="setup-grid">
      <div><span class="mini-label">QUESTION TYPE</span>${segHTML('arenaType',[['mixed','Mixed'],['guess','Guess value'],['flip','Flip to target'],['convert','Convert'],['arith','Arithmetic'],['logic','Bitwise'],['ascii','ASCII'],['hex','Hex']],type)}</div>
      <div><span class="mini-label">DIFFICULTY</span>${segHTML('arenaDiff',[['easy','Easy · 4-bit'],['medium','Medium · 8-bit'],['hard','Hard · 16-bit']],diff)}</div>
      <div><span class="mini-label">TIMER</span>${segHTML('arenaTimer',[['timed','60 seconds'],['untimed','No timer']],'timed')}</div>
    </div>
    <button type="button" class="btn primary big-btn" id="arenaStart">▶ Start 10 questions</button>
    <p class="side-note" id="arenaStats"></p>
  </section>
  <section class="lab-panel" id="arenaStage" hidden></section>`;
  icons();
  const showStats=()=>{const p=progressData();$('#arenaStats').textContent=`Lifetime: ${p.answered||0} answered · ${p.answered?Math.round(100*p.correct/p.answered):0}% accuracy · best streak ${p.best||0}.`};
  showStats();
  bindSeg('arenaType',v=>type=v);bindSeg('arenaDiff',v=>diff=v);bindSeg('arenaTimer',v=>timed=v==='timed');
  $('#arenaStart').addEventListener('click',()=>{
    session={i:0,score:0,correct:0,streak:0,best:0,time:60,missed:[],timer:null};
    $('#arenaSetup').hidden=true;$('#arenaStage').hidden=false;
    if(timed)session.timer=setInterval(()=>{session.time--;const el=$('#arenaTimerEl');
      if(el)el.textContent='TIME '+session.time;if(session.time<=0)finish()},1000);
    ask();sfx('coin');
  });
  function finish(){
    if(!session)return;clearInterval(session.timer);
    const s=session;session=null;
    $('#arenaStage').innerHTML=`<div class="boss-end"><img class="end-sprite" data-zibi src="${SPRITE_ZIBI_CELEBRATE}" alt="">
      <h2>Session complete</h2><p class="boss-final">SCORE ${s.score} · ${s.correct}/10 correct · best streak ${s.best}</p>
      ${s.missed.length?`<div class="review-list"><h3>Review your misses</h3>${s.missed.map(m=>`<div class="review-row"><span>${m.prompt}</span><b>${esc(m.why)}</b></div>`).join('')}</div>`:'<p>Perfect run — no misses!</p>'}
      <div class="row-actions center"><button type="button" class="btn primary" id="arenaAgain">Play again (new questions)</button>
      <button type="button" class="btn" id="arenaBack">Change setup</button></div></div>`;
    icons();confetti();sfx('win');
    $('#arenaAgain').addEventListener('click',()=>$('#arenaStart').click());
    $('#arenaBack').addEventListener('click',()=>{$('#arenaStage').hidden=true;$('#arenaSetup').hidden=false;showStats()});
  }
  function ask(){
    if(session.i>=10){finish();return}
    const q=makeQuestion(type,diff);
    $('#arenaStage').innerHTML=`
    <div class="boss-hud"><span>Q${session.i+1}/10</span><span id="arenaTimerEl">${timed?'TIME '+session.time:'NO TIMER'}</span>
    <span>SCORE ${session.score}</span><span>STREAK ${session.streak}</span></div>
    <div class="boss-q"><span class="quest-label">${pxIcon('star')} QUESTION ${session.i+1}/10</span><span class="boss-q-text">${q.prompt}</span></div>${questionHTML(q)}
    ${q.input==='bits'?'':'<button type="button" class="btn primary q-submit" id="qSubmit">'+pxIcon('check')+'<span>Check answer</span></button>'}
    <p class="quest-feedback" id="qFeedback" role="status"></p>`;
    icons();
    bindQuestion($('#arenaStage'),q,(ok,given)=>{
      session.i++;recordAnswer(ok,ok?session.streak+1:session.streak);
      if(ok){session.correct++;session.streak++;session.best=Math.max(session.best,session.streak);
        session.score+=100+session.streak*10;feedback($('#qFeedback'),true,'Correct! '+q.why)}
      else{session.streak=0;session.missed.push(q);
        feedback($('#qFeedback'),false,`Not quite${given?` — you said ${given}`:''}. ${q.why}`)}
      setTimeout(()=>{if(session)ask()},ok?900:1700);
    });
  }
}

/* ---------- Learn ---------- */
const LESSONS=[
 {id:'number-systems',title:'Number systems',mins:3,sprite:()=>SPRITE_COIN,outcome:'Read binary, octal, decimal and hex as the same value in different clothes.',
  body:[['One value, four writings','Decimal uses 10 digits, binary 2, octal 8, hex 16. The value does not change — only the symbols. 42 decimal = 101010 binary = 52 octal = 2A hex.'],['Why computers use binary','A transistor is reliably on or off. Two states means two digits, so everything inside a computer is built from 0s and 1s. Hex is just a short way to write groups of 4 bits.']],
  mistake:'Thinking hex letters are values over 255. A–F are just digits worth 10–15.',try:'#number-lab?tab=convert&from=10&to=16&value=42',tryLabel:'Convert 42 yourself'},
 {id:'binary',title:'Understanding binary',mins:3,sprite:()=>SPRITE_CHIP,outcome:'Flip bits and predict the decimal value before you look.',
  body:[['Bits and bytes','One bit holds 0 or 1. Eight bits make a byte, which can hold 256 different values, 0 to 255.'],['Reading a byte','10101010 means the 128, 32, 8 and 2 switches are on: 128+32+8+2 = 170.']],
  mistake:'Reading binary left-to-right as biggest-last. The leftmost bit is worth the most.',try:'#playground?bits=8&value=170',tryLabel:'Open 170 in the playground'},
 {id:'bin-to-dec',title:'Binary to decimal',mins:4,sprite:()=>SPRITE_BOLT,outcome:'Convert any byte to decimal using place values.',
  body:[['Place values double','From the right: 1, 2, 4, 8, 16, 32, 64, 128. Each position is worth double its right neighbour.'],['Add the ones','1101 = 8+4+0+1 = 13. Ignore the zeros, add the rest.']],
  mistake:'Counting positions from 1 instead of 0. The rightmost bit is bit 0, worth 2^0 = 1.',try:'#levels?level=2',tryLabel:'Practice place values'},
 {id:'dec-to-hex',title:'Decimal to hexadecimal',mins:4,sprite:()=>SPRITE_GEM,outcome:'Convert decimal to hex and back without a calculator.',
  body:[['Hex digits','0–9 then A=10, B=11, C=12, D=13, E=14, F=15. One hex digit is exactly 4 bits.'],['Repeated division','Divide by 16, keep remainders, read them bottom-up. 255 ÷ 16 = 15 r15 → FF.']],
  mistake:'Writing 10 instead of A. In hex, 10 means sixteen.',try:'#number-lab?tab=convert&from=10&to=16&value=255',tryLabel:'Convert 255 to hex'},
 {id:'arithmetic',title:'Binary arithmetic',mins:5,sprite:()=>SPRITE_CALC,outcome:'Add and subtract in binary with carries and borrows.',
  body:[['Addition rules','0+0=0, 0+1=1, 1+1=10 (write 0, carry 1), 1+1+1=11 (write 1, carry 1). Solve right to left.'],['Subtraction','Borrow from the left neighbour when a column cannot pay, exactly like decimal subtraction.']],
  mistake:'Forgetting the carry into the next column — it changes every column after it.',try:'#number-lab?tab=arith',tryLabel:'Step through columns'},
 {id:'signed',title:'Signed and unsigned',mins:4,sprite:()=>SPRITE_SHIELD,outcome:'Explain why 11111111 can mean 255 or −1.',
  body:[['Unsigned','Every bit adds value. 8-bit range: 0 to 255.'],['Signed','The leftmost bit is the sign bit and counts negative. 8-bit range: −128 to 127. Same bits, different reading.']],
  mistake:'Assuming a byte has one true value. The type decides the meaning.',try:'#playground?bits=8&value=255&signed=1',tryLabel:'See 255 become −1'},
 {id:'twos',title:"Two's complement",mins:5,sprite:()=>SPRITE_KEY,outcome:'Encode and decode negative numbers in any width.',
  body:[['Encode','Write the positive value, invert every bit, add 1. −5 in 8-bit: 00000101 → 11111010 → 11111011.'],['Decode','If the sign bit is 1, its place value is negative: −128+64+32+16+8+0+2+1 = −5.']],
  mistake:'Inverting without adding 1 — that is one\u2019s complement, a different (older) system.',try:'#number-lab?tab=twos',tryLabel:'Encode −5 step by step'},
 {id:'bitwise',title:'Bitwise operations',mins:5,sprite:()=>SPRITE_FLASK,outcome:'Predict AND, OR, XOR, NOT and shift results column by column.',
  body:[['AND OR XOR','AND needs both 1. OR needs at least one 1. XOR needs them different. Each column is independent.'],['Shifts','Left shift doubles, right shift halves. Bits that fall off the end are lost.']],
  mistake:'Confusing bitwise AND (&) with logical AND (&&) in code. One works per-bit, the other per-boolean.',try:'#logic-lab?op=XOR',tryLabel:'Try XOR columns'},
 {id:'ascii',title:'ASCII representation',mins:3,sprite:()=>SPRITE_BOOK,outcome:'Encode text as bytes and decode bytes back to text.',
  body:[['Letters are numbers','A=65, B=66, a=97, space=32, 0=48. Each character is one byte in ASCII.'],['Beyond ASCII','Emoji and most world scripts need UTF-8, which uses 2–4 bytes per character while staying compatible with ASCII.']],
  mistake:'Thinking "5" the character equals 5 the number. Character 5 is code 53.',try:'#text-lab?mode=encode&text=Zibi',tryLabel:'Encode your name'},
];
function renderLearn(params){
  const id=params&&params.get('lesson');
  const lesson=LESSONS.find(l=>l.id===id);
  const p=progressData();
  if(!lesson){
    $('#app').innerHTML=pageHead('Zibit · Learn','Learn','Nine short lessons. Each one ends with a Try It Yourself that opens the real tool with a sample loaded.',SPRITE_BOOK)+`
    <div class="lesson-list">${LESSONS.map((l,i)=>`
      <a class="lesson-row ${p.lessonsDone.includes(l.id)?'done':''}" href="#learn?lesson=${l.id}">
        <img class="lesson-sprite" src="${l.sprite()}" alt="">
        <span class="lesson-main"><span class="lesson-kicker">LESSON ${i+1} · ${l.mins} MIN</span>
        <h3>${l.title}</h3><p>${l.outcome}</p></span>
        <span class="lesson-state">${p.lessonsDone.includes(l.id)?'★ DONE':'START →'}</span></a>`).join('')}</div>
    <p class="side-note">${p.lessonsDone.length}/9 lessons complete.</p>`;
    icons();return;
  }
  const idx=LESSONS.indexOf(lesson),done=p.lessonsDone.includes(lesson.id);
  $('#app').innerHTML=pageHead(`Lesson ${idx+1} of 9 · ${lesson.mins} min`,lesson.title,lesson.outcome,lesson.sprite())+`
  <article class="lesson-body">
    ${lesson.body.map(([h,b])=>`<section><h2>${h}</h2><p>${b}</p></section>`).join('')}
    <div class="mistake-box"><span class="quest-label">COMMON MISTAKE</span><p>${lesson.mistake}</p></div>
    ${lesson.id==='ascii'?`<section class="ref-box"><h2>Complete ASCII reference</h2>
      <p>ASCII is 128 codes, 0–127: 33 control codes (0–31 and 127) plus 95 printable characters (32–126). The full table lives in the Cheat Sheet — no need to memorize it, just look codes up.</p>
      <div class="row-actions ref-actions">
        <a class="btn primary" href="#cheat-sheet?section=ascii">Open complete ASCII table (0–127)</a>
        <a class="btn" href="https://developer.mozilla.org/en-US/docs/Glossary/ASCII" target="_blank" rel="noopener">MDN: ASCII ↗</a>
        <a class="btn" href="http://www.unicode.org/Public/UCD/latest/charts/nameslist/0000/" target="_blank" rel="noopener">Unicode: C0 Controls &amp; Basic Latin ↗</a>
      </div></section>`:''}
    <div class="row-actions">
      <a class="btn primary" href="${lesson.try}">▶ Try It Yourself — ${lesson.tryLabel}</a>
      <button type="button" class="btn" id="lessonDone">${done?'★ Completed':'Mark complete'}</button>
    </div>
    <nav class="lesson-nav">
      ${idx>0?`<a class="btn small" href="#learn?lesson=${LESSONS[idx-1].id}">← ${LESSONS[idx-1].title}</a>`:'<span></span>'}
      <a class="btn small" href="#learn">All lessons</a>
      ${idx<LESSONS.length-1?`<a class="btn small" href="#learn?lesson=${LESSONS[idx+1].id}">${LESSONS[idx+1].title} →</a>`:'<span></span>'}
    </nav>
  </article>`;
  icons();
  $('#lessonDone').addEventListener('click',e=>{
    const pr=progressData();
    if(!pr.lessonsDone.includes(lesson.id)){pr.lessonsDone.push(lesson.id);saveProgress(pr);confetti();sfx('win')}
    e.currentTarget.textContent='★ Completed';
  });
}

/* ---------- Cheat Sheet ---------- */
function renderCheatSheet(params){
  const ASCII_CTRL=['NUL','SOH','STX','ETX','EOT','ENQ','ACK','BEL','BS','HT','LF','VT','FF','CR','SO','SI','DLE','DC1','DC2','DC3','DC4','NAK','SYN','ETB','CAN','EM','SUB','ESC','FS','GS','RS','US'];
  const asciiChar=c=>c<32?ASCII_CTRL[c]:c===32?'␣':c===127?'DEL':String.fromCharCode(c);
  const asciiRows=Array.from({length:128},(_,c)=>`<tr><td>${esc(asciiChar(c))}</td><td>${c}</td><td>${c.toString(16).toUpperCase().padStart(2,'0')}</td><td>${group4(binStr(c,8))}</td></tr>`).join('');
  $('#app').innerHTML=pageHead('Zibit · Cheat Sheet','Cheat Sheet','Everything for the exam on one page. Search it, print it, copy from it.',SPRITE_CHEST,
    `<div class="field cheat-search"><label for="cheatSearch">SEARCH THE SHEET</label><input id="cheatSearch" placeholder="try: carry, XOR, A, 255…" autocomplete="off"></div>`)+`
  <div class="cheat-chips">${['Place values','0–15 table','Conversions','Arithmetic','Two\u2019s complement','Truth tables','ASCII'].map((s,i)=>`<a class="chip-btn" href="#cheat-sheet" data-cheat-jump="${i}">${s}</a>`).join('')}
  <button type="button" class="btn small" id="cheatPrint">Print</button></div>
  <div id="cheatSections">
  <section class="cheat-sec" data-search="place values powers two 128 64 32 16 8 4 2 1"><h2>Place values (8-bit)</h2>
    <div class="ref-scroll"><table class="ref"><thead><tr><th>Bit</th>${[7,6,5,4,3,2,1,0].map(b=>`<th>${b}</th>`).join('')}</tr></thead>
    <tbody><tr><td>Worth</td>${[128,64,32,16,8,4,2,1].map(v=>`<td>${v}</td>`).join('')}</tr>
    <tr><td>Signed</td><td>−128</td>${[64,32,16,8,4,2,1].map(v=>`<td>${v}</td>`).join('')}</tr></tbody></table></div></section>
  <section class="cheat-sec" data-search="table decimal binary octal hex 0 15"><h2>0–15 in four systems</h2>
    <div class="ref-scroll"><table class="ref"><thead><tr><th>Decimal</th><th>Binary</th><th>Octal</th><th>Hex</th></tr></thead>
    <tbody>${Array.from({length:16},(_,n)=>`<tr><td>${n}</td><td>${binStr(n,4)}</td><td>${n.toString(8)}</td><td>${n.toString(16).toUpperCase()}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="cheat-sec" data-search="conversion methods group divide expand binary hex octal decimal"><h2>Conversion methods</h2>
    <ul class="cheat-list">
    <li><b>Binary → Hex:</b> group bits by 4 from the right, each group is one hex digit.</li>
    <li><b>Binary → Octal:</b> group bits by 3 from the right.</li>
    <li><b>Hex/Octal → Binary:</b> expand each digit into 4 (hex) or 3 (octal) bits.</li>
    <li><b>Anything → Decimal:</b> positional expansion — digit × base^position, add them up.</li>
    <li><b>Decimal → Anything:</b> repeated division by the base, remainders read bottom-up.</li>
    <li><b>Hex ↔ Octal:</b> go through binary.</li></ul></section>
  <section class="cheat-sec" data-search="arithmetic addition subtraction carry borrow rules"><h2>Binary arithmetic rules</h2>
    <ul class="cheat-list"><li><b>Add:</b> 0+0=0 · 0+1=1 · 1+1=10 (carry 1) · 1+1+1=11 (carry 1).</li>
    <li><b>Subtract:</b> borrow 1 from the left when a column cannot pay; borrowed 1 is worth 2 here.</li>
    <li><b>Carry-out ≠ overflow:</b> carry-out is unsigned wrap; signed overflow is when the sign flips wrongly.</li></ul></section>
  <section class="cheat-sec" data-search="twos complement negative signed range invert add one"><h2>Two\u2019s complement</h2>
    <ul class="cheat-list"><li><b>Encode negative:</b> positive binary → invert bits → add 1.</li>
    <li><b>Ranges:</b> 4-bit −8…7 · 8-bit −128…127 · 16-bit −32768…32767 · 32-bit −2147483648…2147483647.</li>
    <li><b>Decode:</b> sign bit counts negative (−128 in 8-bit), other bits normal.</li></ul></section>
  <section class="cheat-sec" data-search="truth tables and or xor not bitwise"><h2>Bitwise truth tables</h2>
    <div class="ref-scroll"><table class="ref"><thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>NOT A</th></tr></thead>
    <tbody>${[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>`<tr><td>${a}</td><td>${b}</td><td>${a&b}</td><td>${a|b}</td><td>${a^b}</td><td>${a?0:1}</td></tr>`).join('')}</tbody></table></div></section>
  <section class="cheat-sec" id="cheatAscii" data-search="ascii character codes letters numbers control nul del complete 0 127"><h2>Complete ASCII reference (0–127)</h2>
    <p class="ascii-source-note">All 128 ASCII codes: control codes 0–31, printable characters 32–126 (␣ = space), and DEL at 127. Codes 128+ are not ASCII — they belong to UTF-8 or another encoding. Sources:
    <a href="https://developer.mozilla.org/en-US/docs/Glossary/ASCII" target="_blank" rel="noopener">MDN ASCII glossary</a> ·
    <a href="http://www.unicode.org/Public/UCD/latest/charts/nameslist/0000/" target="_blank" rel="noopener">Unicode C0 Controls &amp; Basic Latin (U+0000–U+007F)</a> ·
    <a href="https://manpages.debian.org/stretch/manpages/ascii.7.en.html" target="_blank" rel="noopener">ascii(7) man page</a></p>
    <div class="ref-scroll tall"><table class="ref text-table ascii-table"><thead><tr><th>CHAR</th><th>DEC</th><th>HEX</th><th>BINARY</th></tr></thead><tbody>${asciiRows}</tbody></table></div></section>
  </div>`;
  icons();
  $('#cheatSearch').addEventListener('input',e=>{
    const q=e.target.value.trim().toLowerCase();
    $$('.cheat-sec').forEach(sec=>{
      const hit=!q||sec.dataset.search.includes(q)||sec.textContent.toLowerCase().includes(q);
      sec.style.display=hit?'':'none';
    });
  });
  $$('[data-cheat-jump]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();const sec=$$('.cheat-sec')[Number(a.dataset.cheatJump)];
    if(sec)sec.scrollIntoView({behavior:settings.motion==='full'?'smooth':'auto',block:'start'});
  }));
  $('#cheatPrint').addEventListener('click',()=>window.print());
  if(params&&params.get('section')==='ascii'){
    setTimeout(()=>{const sec=$('#cheatAscii');if(sec)sec.scrollIntoView({behavior:settings.motion==='full'?'smooth':'auto',block:'start'})},60);
  }
}

/* ---------- Settings ---------- */
function renderSettings(){
  const theme=document.documentElement.dataset.theme||'dark';
  $('#app').innerHTML=pageHead('Zibit · Settings','Settings','Theme, language, sound, animation and your saved progress.',SPRITE_GEM)+`
  <section class="lab-panel settings-panel">
    <div class="setting-row"><div><h3>Theme</h3><p>Dark is the arcade cabinet. Light is the paper manual.</p></div>
      ${segHTML('setTheme',[['dark','Dark'],['light','Light']],theme)}</div>
    <div class="setting-row"><div><h3>Language</h3><p>Interface language. Technical terms stay English.</p></div>
      ${segHTML('setLang',[['en','English'],['tl','Tagalog']],lang)}</div>
    <div class="setting-row"><div><h3>Sound effects</h3><p>8-bit blips for flips, wins and coins.</p></div>
      ${segHTML('setSound',[['on','SFX on'],['off','Muted']],game.sound?'on':'off')}</div>
    <div class="setting-row"><div><h3>Animation</h3><p>Sprite frames, confetti and transitions.</p></div>
      ${segHTML('setMotion',[['full','Full'],['reduced','Reduced'],['off','Off']],settings.motion)}</div>
    <div class="setting-row"><div><h3>Progress backup</h3><p>Export or import XP, lessons, streaks and stats as JSON.</p></div>
      <span class="row-actions"><button type="button" class="btn small" id="exportBtn">Export</button>
      <label class="btn small file-btn">Import<input type="file" id="importFile" accept="application/json" hidden></label></span></div>
    <div class="setting-row danger-row"><div><h3>Reset progress</h3><p>Deletes XP, level clears, lessons, streaks and stats on this device.</p></div>
      <button type="button" class="btn small danger-btn" id="resetBtn">Reset…</button></div>
    <div class="setting-row"><div><h3>About</h3><p>Zibit v15 · Play with bits. Understand computing. Free, no account, open source.</p></div>
      <a class="btn small" href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">GitHub</a></div>
  </section>
  <div class="modal-backdrop" id="resetModal" hidden><div class="modal" role="dialog" aria-modal="true" aria-labelledby="resetTitle">
    <img class="modal-sprite" src="${SPRITE_ZIBI_BLINK}" alt="">
    <h2 id="resetTitle">Reset all progress?</h2>
    <p>XP, cleared levels, lessons, daily streak and challenge stats will be deleted from this device. This cannot be undone.</p>
    <div class="row-actions center"><button type="button" class="btn" id="resetCancel">Keep my progress</button>
    <button type="button" class="btn primary danger-solid" id="resetConfirm">Yes, reset everything</button></div>
  </div></div>`;
  icons();
  bindSeg('setTheme',v=>{document.documentElement.dataset.theme=v;store.setRaw('zibit_v2_theme',v);setThemeIcon()});
  bindSeg('setLang',v=>{lang=v;store.setRaw('zibit_v2_lang',lang);route()});
  bindSeg('setSound',v=>{game.sound=v==='on';settings.sound=game.sound;saveGame();applySettings();if(game.sound)sfx('coin')});
  bindSeg('setMotion',v=>{settings.motion=v;applySettings()});
  $('#exportBtn').addEventListener('click',()=>{
    const data={app:'zibit',version:15,exportedAt:new Date().toISOString(),
      game,progress:progressData(),daily:store.get('zibit_v2_daily',{}),playground:store.get('zibit_v2_playground',{}),settings};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='zibit-progress.json';a.click();
    URL.revokeObjectURL(a.href);toast('Progress exported');
  });
  $('#importFile').addEventListener('change',async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(data.app!=='zibit')throw new Error('not zibit');
      if(data.game){game={...game,...data.game};saveGame()}
      if(data.progress)saveProgress(data.progress);
      if(data.daily)store.set('zibit_v2_daily',data.daily);
      if(data.playground)store.set('zibit_v2_playground',data.playground);
      if(data.settings){settings={...settings,...data.settings};applySettings()}
      toast('Progress imported');route();
    }catch(err){toast('That file is not a Zibit backup')}
  });
  const modal=$('#resetModal');
  $('#resetBtn').addEventListener('click',()=>{modal.hidden=false;$('#resetCancel').focus()});
  $('#resetCancel').addEventListener('click',()=>{modal.hidden=true});
  modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
  $('#resetConfirm').addEventListener('click',()=>{
    ['zibit_v2_game','zibit_v2_progress','zibit_v2_daily','zibit_progress'].forEach(k=>localStorage.removeItem(k));
    game={xp:0,completed:[],sound:game.sound};saveGame();modal.hidden=true;toast('Progress reset');route();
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
function addXP(amount){const before=playerLevel().level;game.xp=(game.xp||0)+amount;saveGame();
  const after=playerLevel().level;return after>before?after:0}
let game=store.get('zibit_v2_game',{xp:0,completed:[],sound:true,bestEndless:0});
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
  const privacy=route==='privacy';
  $('#app').innerHTML=`<div class="legal">
    <div class="page-head"><h1>${privacy?t('privacy'):t('terms')}</h1></div>
    ${privacy?`<p>Zibit runs entirely in your browser. There are no accounts, no tracking and no analytics.</p>
    <h2>What is stored</h2><p>Settings, playground state, daily-challenge streak and learning progress are saved in your browser\u2019s localStorage on this device only. Nothing is sent to a server. Clearing your browser data removes it.</p>
    <h2>Third parties</h2><p>Fonts and icons load from Google Fonts and unpkg CDNs; those requests follow their own privacy policies. The site is hosted on Vercel.</p>`
    :`<p>Zibit is a free educational tool provided as-is, without warranty. It is open source under the MIT license.</p>
    <h2>Use</h2><p>Use Zibit to learn and teach. Explanations aim to be correct, but always verify against your course material for graded work.</p>
    <h2>Content</h2><p>Lessons, challenges and code are original to the Zibit project. Contributions are welcome on GitHub.</p>`}
  </div>`;
  icons();
}

/* ---------- router ---------- */
function route(){
  const raw=location.hash.replace(/^#/,'');
  const [path,query]=raw.split('?');
  let id=ALIAS[path]!==undefined?ALIAS[path]:path;
  if(path.startsWith('learn/'))id='learn';
  if(!ROUTE_KEY[id]&&id!=='privacy'&&id!=='terms')id='dashboard';
  closeDrawer();
  renderNav(id);
  if(id==='dashboard')renderDashboard();
  else if(id==='playground')renderPlayground(query?new URLSearchParams(query):null);
  else if(id==='levels')renderLevels(query?new URLSearchParams(query):null);
  else if(id==='number-lab')renderNumberLab(query?new URLSearchParams(query):null);
  else if(id==='logic-lab')renderLogicLab(query?new URLSearchParams(query):null);
  else if(id==='text-lab')renderTextLab(query?new URLSearchParams(query):null);
  else if(id==='challenges')renderChallenges();
  else if(id==='learn')renderLearn(query?new URLSearchParams(query):null);
  else if(id==='cheat-sheet')renderCheatSheet(query?new URLSearchParams(query):null);
  else if(id==='settings')renderSettings();
  else if(id==='privacy'||id==='terms')renderLegal(id);
  else renderDashboard();
  document.title=id==='dashboard'?'Zibit — Play with bits. Understand computing.':`${t(ROUTE_KEY[id]||id)} — Zibit`;
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
$('#themeBtn').addEventListener('click',toggleTheme);
$('#themeBtnMobile').addEventListener('click',toggleTheme);
$('#drawerBackdrop').addEventListener('click',closeDrawer);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){const wasOpen=$('#sidebar').classList.contains('open');closeDrawer();if(wasOpen){const cm=$('#cmdMenu');if(cm)cm.focus()};return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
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
setThemeIcon();
route();

/* ---------- pixel assets + boot ---------- */
$$('[data-sprite]').forEach(el=>{el.innerHTML=`<img data-zibi src="${SPRITE_ZIBI_IDLE}" alt="">`});
startZibiAnimation();
(function boot(){
  const el=$('#boot');if(!el)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return}
  const cells=$$('#bootBar i');let i=0;
  const step=()=>{if(i<cells.length){cells[i++].classList.add('on');setTimeout(step,55)}
    else setTimeout(()=>{el.classList.add('done');setTimeout(()=>el.remove(),280)},90)};
  requestAnimationFrame(step);
  setTimeout(()=>{if(el.isConnected){el.classList.add('done');setTimeout(()=>el.remove(),280)}},1600);
})();
