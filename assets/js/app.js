import{readings,placeValues,parseEntry,rangeFor,toPattern,maskFor,signedFromPattern}from'./core.js';
import{ZIBI_SPRITE}from'./images.js?v=13';
import{pxIcon,fillIcons}from'./icons.js?v=13';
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
en:{dashboard:'Dashboard',playground:'Bit Playground',numberLab:'Number Lab',logicLab:'Logic Lab',textLab:'Text Lab',
challenges:'Challenge Arena',learn:'Learn',cheat:'Cheat Sheet',settings:'Settings',playgrounds:'Playgrounds',practice:'Practice',
soon:'soon',phase1:'Phase 1 sample',heroKicker:'Binary · Hex · Logic · ASCII',msb:'MSB',lsb:'LSB',tapBit:'Tap any bit',
heroTitle:'Play with bits.<br><span class="hl">Understand computing.</span>',
heroLead:'Computers store everything as 0s and 1s. Flip a bit and watch the number change — that is the whole idea, and everything in Zibit builds on it.',
tryIt:'Try it — tap any bit',openPg:'Open Bit Playground',decimal:'Decimal',binary:'Binary',hex:'Hexadecimal',octal:'Octal',
daily:'Daily challenge',dailySub:'Flip the bits to make this number.',dailyDone:'Done for today. Come back tomorrow for a new one.',
streak:'day streak',progress:'Your progress',lessonsDone:'Lessons completed',challengesAnswered:'Challenges answered',
accuracy:'Accuracy',bestStreak:'Best streak',continueT:'Continue',continueSub:'Your last playground, exactly as you left it.',
tools:'All tools',quickRef:'Quick reference',quickRefSub:'The first sixteen numbers, four ways. The full table lives in the Cheat Sheet.',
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
toolDesc:{playground:'Flip bits, see the number change.',numberLab:'Convert, add, subtract, two\u2019s complement.',logicLab:'AND, OR, XOR, NOT and shifts, column by column.',textLab:'How letters become numbers (ASCII).',challenges:'Timed practice with explanations.',learn:'Nine short lessons with Try It Yourself.',cheat:'Exam quick reference tables.',settings:'Theme, language, sound, progress.'},
continueState:(w,b,s)=>`${w}-bit · ${b} · ${s?'signed':'unsigned'}`},
tl:{dashboard:'Dashboard',playground:'Bit Playground',numberLab:'Number Lab',logicLab:'Logic Lab',textLab:'Text Lab',
challenges:'Challenge Arena',learn:'Learn',cheat:'Cheat Sheet',settings:'Settings',playgrounds:'Playgrounds',practice:'Practice',
soon:'soon',phase1:'Phase 1 sample',heroKicker:'Binary · Hex · Logic · ASCII',msb:'MSB',lsb:'LSB',tapBit:'Tap any bit',
heroTitle:'Maglaro ng bits.<br><span class="hl">Intindihin ang computing.</span>',
heroLead:'Lahat ng iniimbak ng computer ay 0 at 1. Mag-flip ng bit at panoorin magbago ang numero — yan ang buong idea, at dito nakatayo lahat sa Zibit.',
tryIt:'Subukan mo — pindutin ang kahit anong bit',openPg:'Buksan ang Bit Playground',decimal:'Decimal',binary:'Binary',hex:'Hexadecimal',octal:'Octal',
daily:'Daily challenge',dailySub:'I-flip ang bits para mabuo ang numerong ito.',dailyDone:'Tapos na ngayong araw. Balik ka bukas para sa bago.',
streak:'araw na streak',progress:'Progress mo',lessonsDone:'Lessons na tapos',challengesAnswered:'Challenges na nasagot',
accuracy:'Accuracy',bestStreak:'Best streak',continueT:'Ituloy',continueSub:'Ang huli mong playground, eksakto kung paano mo iniwan.',
tools:'Lahat ng tools',quickRef:'Quick reference',quickRefSub:'Ang unang labing-anim na numero, apat na sulat. Nasa Cheat Sheet ang buong table.',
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
toolDesc:{playground:'Mag-flip ng bits, makita ang numero.',numberLab:'Convert, add, subtract, two\u2019s complement.',logicLab:'AND, OR, XOR, NOT at shifts, bawat column.',textLab:'Paano nagiging numero ang mga letra (ASCII).',challenges:'Timed practice na may paliwanag.',learn:'Siyam na maiikling lesson na may Try It Yourself.',cheat:'Quick reference tables para sa exam.',settings:'Theme, language, sound, progress.'},
continueState:(w,b,s)=>`${w}-bit · ${b} · ${s?'signed':'unsigned'}`}
};
const t=k=>T[lang][k]||k;

const NAV=[
 {group:null,items:[['dashboard','home']]},
 {group:'playgrounds',items:[['playground','binary'],['number-lab','calculator'],['logic-lab','git-branch'],['text-lab','file-text']]},
 {group:'practice',items:[['challenges','trophy'],['learn','book-open'],['cheat-sheet','bulletlist']]},
 {group:null,items:[['settings','settings-cog']]}
];
const ROUTE_KEY={'dashboard':'dashboard','playground':'playground','number-lab':'numberLab','logic-lab':'logicLab','text-lab':'textLab','challenges':'challenges','learn':'learn','cheat-sheet':'cheat','settings':'settings'};
const ROUTE_ICON={dashboard:'home',playground:'binary','number-lab':'calculator','logic-lab':'git-branch','text-lab':'file-text',challenges:'trophy',learn:'book-open','cheat-sheet':'bulletlist',settings:'settings-cog'};
const LIVE_ROUTES=new Set(['dashboard','playground']);
const NAV_KEYS={dashboard:'1',playground:'2','number-lab':'3','logic-lab':'4','text-lab':'5',challenges:'6',learn:'7','cheat-sheet':'8',settings:'9'};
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
  const cmd=[['dashboard','home','HOME'],['playground','binary','BITS'],['number-lab','calculator','NUMBER'],['logic-lab','git-branch','LOGIC']];
  $('#cmdKeys').innerHTML=cmd.map(([id,icon,label])=>`<a href="#${id}" class="${route===id?'active':''}" aria-label="${t(ROUTE_KEY[id])}">${pxIcon(icon)}${label}</a>`).join('')
    +`<button type="button" id="cmdMenu" aria-label="Open navigation">${pxIcon('menu')}MENU</button>`;
  const cm=$('#cmdMenu');if(cm)cm.addEventListener('click',()=>$('#menuBtn').click());
  $('#appFooter').innerHTML=`<span>zibit — ${t('footer')}</span><a href="#privacy">${t('privacy')}</a><a href="#terms">${t('terms')}</a>
    <a href="https://github.com/MikeyMadeIt/zibit" target="_blank" rel="noopener">GitHub</a>`;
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
  $('#menuBtn').setAttribute('aria-expanded','false');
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
  const old=store.get('zibit_progress',{});
  const prog=store.get('zibit_v2_progress',{lessons:0,answered:old.played||0,correct:old.correct||0,best:old.best||0});
  const acc=prog.answered?Math.round(100*prog.correct/prog.answered)+'%':'—';
  const r=readings(pgPattern,pg.width);
  const heroR=readings(heroPattern,8);
  const tools=['playground','number-lab','logic-lab','text-lab','challenges','learn','cheat-sheet','settings-cog'];
  const refRows=Array.from({length:16},(_,n)=>`<tr><td>${n}</td><td>${n.toString(2).padStart(4,'0')}</td><td>${n.toString(8)}</td><td>${n.toString(16).toUpperCase()}</td></tr>`).join('');
  $('#app').innerHTML=`
  <section class="hero">
    <div class="hero-copy">
      <div class="kicker">${t('heroKicker')}</div>
      <h1>${t('heroTitle')}</h1>
      <p>${t('heroLead')}</p>
      <div class="hero-cta">
        <a class="btn primary" href="#playground?bits=8&value=${heroPattern.toString()}" id="heroOpen">${t('openPg')}${pxIcon('arrow-right')}</a>
        <span class="hero-readout" id="heroReadout">${heroR.binaryGrouped} = <b>${heroR.unsigned}</b> ${t('decimal').toLowerCase()} · ${heroR.hex} hex</span>
      </div>
    </div>
    <div class="sprite-stage">
      <div class="stage-bar" aria-hidden="true"><span class="stage-dots"><i></i><i></i><i></i></span><span>zibit@playground: ~/bits</span><span class="stage-level">LV.01</span></div>
      <div class="stage-scene">
        <span class="px-star s1"></span><span class="px-star s2"></span><span class="px-star s3"></span><span class="px-star s4"></span>
        <span class="zibi-sprite big" role="img" aria-label="Zibi, the animated Zibit pixel bit-bot" style="background-image:url(${ZIBI_SPRITE})"></span>
        <p class="speech"><b>Zibi</b> says:<br>${lang==='tl'?'pindutin mo ang bits — ako na bahala sa math.':'tap the bits — I will handle the math.'}</p>
        <span class="stage-ground" aria-hidden="true"></span>
      </div>
      <div class="term-body"><div class="bench">
      <div class="bench-corners"><span>${t('msb')}</span><span class="bench-mid">${pxIcon('terminal')} ${t('tapBit')}</span><span>${t('lsb')}</span></div>
      <div id="heroRegister">${registerHTML(heroPattern,8,false,'hero-bit',true)}</div>
      <div class="sum-line" id="heroSum">${sumLine(heroPattern,8,false)}</div>
      </div></div>
    </div>
  </section>

  <div class="dash-cols">
    <section class="dash-col">
      <h2><span class="idx">01</span>${t('daily')}</h2>
      <p class="sub">${t('dailySub')}</p>
      ${d.done
        ?`<div class="daily-done">${pxIcon('check')}${t('dailyDone')}</div>`
        :`<div class="daily-target">${t('decimal')}: <b>${d.target}</b> · hex <b>${d.target.toString(16).toUpperCase()}</b></div>
          <div class="bench">
            <div id="dailyRegister">${registerHTML(dailyPattern,8,false,'daily-bit',true)}</div>
            <div class="sum-line" id="dailySum">${sumLine(dailyPattern,8,false)}</div>
          </div>`}
      <div class="streak">${pxIcon('fire')}${d.streak} ${t('streak')}</div>
    </section>
    <section class="dash-col">
      <h2><span class="idx">02</span>${t('continueT')}</h2>
      <p class="sub">${t('continueSub')}</p>
      <div class="progress-row"><span class="p-label">${t('playground')}</span>
        <span class="p-value">${T[lang].continueState(pg.width,r.binaryGrouped,pgSigned)}</span></div>
      <div class="progress-row"><span class="p-label">${t('decimal')}</span><span class="p-value">${pgSigned?r.signed:r.unsigned}</span></div>
      <div class="continue-link"><a class="btn" href="#playground">${t('openPg')}${pxIcon('arrow-right')}</a></div>
      <h2 class="progress-title"><span class="idx">03</span>${t('progress')}</h2>
      <div class="progress-row"><span class="p-label">${t('lessonsDone')}</span>
        <span class="meter"><i style="width:${Math.round(100*(prog.lessons||0)/9)}%"></i></span>
        <span class="p-value">${prog.lessons||0}/9</span></div>
      <div class="progress-row"><span class="p-label">${t('challengesAnswered')}</span><span class="p-value">${prog.answered||0}</span></div>
      <div class="progress-row"><span class="p-label">${t('accuracy')}</span><span class="p-value">${acc}</span></div>
      <div class="progress-row"><span class="p-label">${t('bestStreak')}</span><span class="p-value">${prog.best||0}</span></div>
    </section>
  </div>

  <div class="section-head"><span class="idx">04</span><h2>${t('tools')}</h2></div>
  <div class="tool-list">
    ${tools.map(id=>`<a class="tool ${LIVE_ROUTES.has(id)?'':'soon-tool'}" href="#${id}">
      <span class="t-icon">${pxIcon(ROUTE_ICON[id])}</span>
      <span><h3>${t(ROUTE_KEY[id])}${LIVE_ROUTES.has(id)?'':`<span class="soon">${t('soon')}</span>`}</h3>
      <p>${t('toolDesc')[ROUTE_KEY[id]]}</p></span>
      ${pxIcon('arrow-right',' t-arrow')}</a>`).join('')}
  </div>

  <div class="section-head"><span class="idx">05</span><h2>${t('quickRef')}</h2><p>${t('quickRefSub')}</p></div>
  <div class="ref-scroll"><table class="ref">
    <thead><tr><th>${t('decimal')}</th><th>${t('binary')}</th><th>${t('octal')}</th><th>${t('hex')}</th></tr></thead>
    <tbody>${refRows}</tbody></table></div>`;
  icons();
  bindRegister($('#heroRegister'),'hero-bit',pos=>{
    heroPattern^=(1n<<BigInt(pos));
    $('#heroRegister').innerHTML=registerHTML(heroPattern,8,false,'hero-bit',true);
    $('#heroSum').innerHTML=sumLine(heroPattern,8,false);
    const hr=readings(heroPattern,8);
    $('#heroReadout').innerHTML=`${hr.binaryGrouped} = <b>${hr.unsigned}</b> ${t('decimal').toLowerCase()} · ${hr.hex} hex`;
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
  const item=(label,value,note='')=>`<button type="button" class="reading" data-copy="${value}">
    <span class="r-label">${label}${pxIcon('copy')}</span>
    <span class="r-value">${value}</span>${note?`<span class="r-note">${note}</span>`:''}</button>`;
  return item(t('binary'),r.binaryGrouped)+item(t('decimal'),dec.toString(),decNote)+
         item(t('hex'),r.hex)+item(t('octal'),r.octal);
}
function pgRefresh(notice=''){
  const wrap=$('#pgRegister');if(!wrap)return;
  wrap.innerHTML=registerHTML(pgPattern,pg.width,pgSigned,'pg-bit');
  $('#pgSum').innerHTML=sumLine(pgPattern,pg.width,pgSigned);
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
  const es=$('#explainSum');if(es)es.innerHTML=sumLine(pgPattern,pg.width,pgSigned);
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
    <div><div class="kicker">Zibit · ${t('playgrounds')}</div>
    <h1>${t('pgTitle')}</h1><p>${t('pgSub')}</p></div>
    <span class="zibi-sprite pg-sprite" role="img" aria-label="Zibi pixel sprite" style="background-image:url(${ZIBI_SPRITE})"></span>
  </div>
  <div class="pg-toolbar">
    <div class="control-group"><span class="c-label">${t('width')}</span>
      <div class="segmented" id="widthSeg" role="group" aria-label="${t('width')}">
        ${[4,8,16,32].map(w=>`<button type="button" data-width="${w}">${w}-bit</button>`).join('')}
      </div></div>
    <div class="control-group"><span class="c-label" id="signedLabel"></span>
      <button type="button" class="switch" id="signedSwitch" role="switch" aria-checked="false" aria-label="${t('signed')}"></button>
      <span class="range-note" id="pgRange"></span></div>
  </div>
  <section class="bench">
    <div class="bench-corners"><span>${t('msb')}</span><span class="bench-mid">${pxIcon('terminal')} ${t('tapBit')}</span><span>${t('lsb')}</span></div>
    <div id="pgRegister"></div>
    <div class="sum-line" id="pgSum" aria-live="polite"></div>
    <div class="notice" id="pgNotice" role="status"></div>
    <div class="readings" id="pgReadings" title="${t('tapCopy')}"></div>
  </section>
  <div class="pg-below">
    <div class="pg-actions">
      <button type="button" class="btn small" id="pgClear">${pxIcon('eraser')}${t('clear')}</button>
      <button type="button" class="btn small" id="pgSetAll">${pxIcon('check')}${t('setAll')}</button>
      <button type="button" class="btn small" id="pgRandom">${pxIcon('shuffle')}${t('random')}</button>
      <button type="button" class="btn small" id="pgInvert">${pxIcon('refresh')}${t('invert')}</button>
    </div>
    <div class="entry-grid">
      <div class="field"><label for="decEntry">${t('enterDec')}</label>
        <input id="decEntry" inputmode="numeric" autocomplete="off" spellcheck="false">
        <div class="error" id="decError"></div></div>
      <div class="field"><label for="hexEntry">${t('enterHex')}</label>
        <input id="hexEntry" autocomplete="off" spellcheck="false">
        <div class="error" id="hexError"></div></div>
    </div>
  </div>
  <section class="explain">
    <div><h2>${t('howRead')}</h2>
      <p>${t('howReadBody')} <span class="mono" id="explainSum"></span></p></div>
    <div><h2 id="signedExplainTitle"></h2><p id="signExplain"></p></div>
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
  $('#pgClear').addEventListener('click',()=>{pgPattern=0n;pgRefresh();$('#explainSum').innerHTML=sumLine(pgPattern,pg.width,pgSigned)});
  $('#pgSetAll').addEventListener('click',()=>{pgPattern=maskFor(pg.width);pgRefresh();$('#explainSum').innerHTML=sumLine(pgPattern,pg.width,pgSigned)});
  $('#pgInvert').addEventListener('click',()=>{pgPattern=(~pgPattern)&maskFor(pg.width);pgRefresh();$('#explainSum').innerHTML=sumLine(pgPattern,pg.width,pgSigned)});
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

/* ---------- stub + legal ---------- */
function renderStub(route){
  $('#app').innerHTML=`<section class="stub">
    <span class="zibi-sprite stub-sprite" role="img" aria-label="Zibi, the Zibit pixel bit-bot sprite" style="background-image:url(${ZIBI_SPRITE})"></span>
    <div class="kicker">${t('phase1')} · ${t('soon')}</div>
    <h1>${t(ROUTE_KEY[route])}</h1>
    <p>${t('toolDesc')[ROUTE_KEY[route]]}</p>
    <p>${t('stubBody')}</p>
    <div class="row"><a class="btn primary" href="#playground">${t('openPlayground')}</a>
    <a class="btn" href="#dashboard">${t('backDash')}</a></div>
  </section>`;
  icons();
}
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
  else if(id==='privacy'||id==='terms')renderLegal(id);
  else renderStub(id);
  document.title=id==='dashboard'?'Zibit — Play with bits. Understand computing.':`${t(ROUTE_KEY[id]||id)} — Zibit`;
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
$('#themeBtn').addEventListener('click',toggleTheme);
$('#themeBtnMobile').addEventListener('click',toggleTheme);
$('#menuBtn').addEventListener('click',()=>{
  const open=$('#sidebar').classList.toggle('open');
  $('#drawerBackdrop').hidden=!open;
  $('#menuBtn').setAttribute('aria-expanded',String(open));
  if(open){const first=$('#sideNav .nav-item');if(first)first.focus()}
});
$('#drawerBackdrop').addEventListener('click',closeDrawer);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){const wasOpen=$('#sidebar').classList.contains('open');closeDrawer();if(wasOpen)$('#menuBtn').focus();return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const tag=document.activeElement&&document.activeElement.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA')return;
  const id=Object.keys(NAV_KEYS).find(k=>NAV_KEYS[k]===e.key);
  if(id)location.hash='#'+id;
});
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  lang=b.dataset.lang;store.setRaw('zibit_v2_lang',lang);route();
}));
setThemeIcon();
route();

/* ---------- pixel assets + boot ---------- */
$$('[data-sprite]').forEach(el=>{el.style.backgroundImage=`url(${ZIBI_SPRITE})`});
(function boot(){
  const el=$('#boot');if(!el)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.remove();return}
  const cells=$$('#bootBar i');let i=0;
  const step=()=>{if(i<cells.length){cells[i++].classList.add('on');setTimeout(step,55)}
    else setTimeout(()=>{el.classList.add('done');setTimeout(()=>el.remove(),280)},90)};
  requestAnimationFrame(step);
  setTimeout(()=>{if(el.isConnected){el.classList.add('done');setTimeout(()=>el.remove(),280)}},1600);
})();
