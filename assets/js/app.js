import{toBin,bitsValue,signedValue,addBits,subBits,bitwise,shift,asciiBits,BASES,BASE_NAME,convertAll,conversionSteps}from'./core.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stored=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
let lang=stored('zibit_lang')||'en';
let progress;try{progress=JSON.parse(stored('zibit_progress')||'{"visited":[],"best":0,"played":0,"correct":0}')}catch(e){progress={visited:[],best:0,played:0,correct:0}}
const save=()=>{try{localStorage.setItem('zibit_progress',JSON.stringify(progress))}catch(e){}};
/* Plain language first. Every page answers: what is this, what do I tap? */
const T={
en:{home:'Home',flip:'Flip bits',convert:'Convert',arith:'Add & subtract',bitwise:'Bitwise',games:'Games',learn:'Learn',
hero:'Computers count<br>with <span class="hl">0s and 1s.</span>',
lead:'That is binary. zibit lets you tap the 0s and 1s yourself and see the same number written four ways — binary, octal, decimal (normal numbers), and hex. No formulas to memorize first. Just tap and watch.',
start:'Start flipping bits',convCta:'Convert a number',
what:'What is this?',tryThis:'Try this',
flipT:'Flip bits, see the number',flipSub:'Each box is one bit — a switch that is off (0) or on (1). Tap a box to flip it. The number below updates right away.',
flipWhat:'The small number under each bit is what that switch is worth when it is on: 128, 64, 32, 16, 8, 4, 2, 1. Add the “on” switches together and you get the decimal number. That is all binary reading is.',
flipTry:['Tap the <b>8</b> box and the <b>2</b> box. Decimal should say <b>10</b> (8 + 2).','Now tap <b>128</b>. Decimal jumps to <b>138</b>.','Press <b>Clear</b>, then turn on every box. You get <b>255</b> — the biggest 8-bit number.'],
width:'How many bits?',random:'Random',clear:'Clear all',
convT:'Convert a number',convSub:'Type a number, pick what it is now and what you want it to become. Works every direction: binary to hex, hex to binary, octal to hex, and all the rest.',
convWhat:'Decimal is our normal counting (0–9). Binary uses only 0–1, octal uses 0–7, and hex uses 0–9 plus A–F. Same amount, different writing — like “ten”, “10”, and “X”.',
convTry:['The example <b>101101</b> (binary) is already typed. The answer in hex is <b>2D</b>.','Tap <b>FF Hex → Binary</b> below. FF is 255, so you get eight 1s.','Type your age, set From to <b>Decimal</b> and To to <b>Binary</b>. That is your age in computer.'],
from:'From — my number is',to:'To — I want it in',input:'Type your number',result:'Answer',allBases:'Same number, all four ways — tap one to copy',method:'How we got the answer, step by step',swap:'Swap direction',
invalid:'cannot be used here',tryEx:'Examples',
arithT:'Add & subtract in binary',arithSub:'Same as normal math, but you only have 0 and 1. When a column adds up to 2, you write 0 and carry 1 to the next column — just like carrying in grade school.',
arithWhat:'Tap bits in A or B to change the numbers. The blue 1s on top of the answer are the carries. Subtraction uses a trick called two’s complement (explained below the answer) so computers only need one adding circuit.',
arithTry:['A is <b>13</b> and B is <b>7</b>, so A + B = <b>20</b>. Find the blue carry 1s.','Make B bigger than A. The answer goes negative — that is normal.','Clear B to 0 and watch every carry disappear.'],
twos:'Negative numbers (two’s complement)',twosSub:'How does a computer write −5 with only 0s and 1s? Flip every bit, then add 1. The first bit then works as the minus sign: 1 means negative.',
bitwiseT:'Bitwise: compare two rows',bitwiseSub:'These compare A and B column by column. AND needs both 1. OR needs at least one 1. XOR needs exactly one 1. Shifts slide everything left or right.',
bitwiseWhat:'Programmers use these for flags and permissions — one bit per yes/no setting. Shifting left by 1 doubles the number; shifting right halves it.',
bitwiseTry:['Pick <b>AND</b>. Only columns where both rows have 1 stay 1.','Pick <b>XOR</b>. Columns that match become 0; columns that differ become 1.','Pick <b>&lt;&lt;</b> and watch A double.'],
ascii:'Letters are numbers too',asciiSub:'Every letter has a number code (ASCII). Type something and see each letter as 8 bits.',
gamesT:'Games',gamesSub:'Two quick games, 60 seconds. Reading bits gets fast with practice.',
gamesWhat:'Guess the value: look at the on-switches, add their worth, type the total. Flip to target: tap switches until your total matches the target.',
guess:'Guess the number',flipTarget:'Flip to the target',score:'Score',time:'Time left',check:'Check',next:'New round',
learnT:'Learn the basics',learnSub:'Eight short ideas, in the order they usually click. Read one, then go tap it in the other pages.',
progressT:'Your progress',visited:'Pages visited',best:'Best score',played:'Rounds played',accuracy:'Accuracy',
footer:'Free, no account. Your progress stays on this device.',correct:'Correct!',wrong:'Not quite',target:'Target',your:'Your total',answer:'Your answer',copied:'Copied',open:'Open'},
tl:{home:'Home',flip:'Flip bits',convert:'Convert',arith:'Add & subtract',bitwise:'Bitwise',games:'Games',learn:'Learn',
hero:'Nagbibilang ang computer<br>gamit ang <span class="hl">0 at 1.</span>',
lead:'Yan ang binary. Sa zibit, ikaw mismo ang pipindot ng mga 0 at 1, at makikita mo ang parehong numero sa apat na sulat — binary, octal, decimal (normal na numero), at hex. Walang formula na kailangang kabisaduhin muna. Pindot lang, panoorin.',
start:'Simulan mag-flip',convCta:'Mag-convert ng numero',
what:'Ano ito?',tryThis:'Subukan mo',
flipT:'Mag-flip ng bits, makita ang numero',flipSub:'Bawat box ay isang bit — switch na patay (0) o bukas (1). Pindutin ang box para i-flip. Agad mag-a-update ang numero sa baba.',
flipWhat:'Ang maliit na numero sa ilalim ng bawat bit ay ang halaga ng switch na yun pag bukas: 128, 64, 32, 16, 8, 4, 2, 1. Pagsamahin ang mga bukas na switch, yun ang decimal. Ganun lang magbasa ng binary.',
flipTry:['Pindutin ang <b>8</b> at <b>2</b>. Dapat <b>10</b> ang decimal (8 + 2).','Pindutin ang <b>128</b>. Magiging <b>138</b> ang decimal.','I-<b>Clear</b>, tapos buksan lahat. <b>255</b> yun — pinakamalaking 8-bit na numero.'],
width:'Ilang bits?',random:'Random',clear:'Clear lahat',
convT:'Mag-convert ng numero',convSub:'Mag-type ng numero, piliin kung ano siya ngayon at kung ano ang gusto mong maging siya. Lahat ng direksyon pwede: binary to hex, hex to binary, octal to hex, at iba pa.',
convWhat:'Decimal ang normal nating bilang (0–9). Binary 0–1 lang, octal 0–7, hex 0–9 plus A–F. Parehong dami, ibang sulat — parang “sampu”, “10”, at “X”.',
convTry:['Naka-type na ang <b>101101</b> (binary). Ang sagot sa hex ay <b>2D</b>.','Pindutin ang <b>FF Hex → Binary</b> sa baba. Ang FF ay 255, kaya walong 1 ang lalabas.','I-type ang edad mo, From ay <b>Decimal</b>, To ay <b>Binary</b>. Yan ang edad mo sa computer.'],
from:'From — ang numero ko ay',to:'To — gusto ko maging',input:'I-type ang numero',result:'Sagot',allBases:'Parehong numero, apat na sulat — pindutin para i-copy',method:'Paano nakuha ang sagot, step by step',swap:'Palitan ang direksyon',
invalid:'ay hindi pwedeng gamitin dito',tryEx:'Mga example',
arithT:'Add & subtract sa binary',arithSub:'Pareho lang sa normal na math, pero 0 at 1 lang ang meron ka. Pag umabot sa 2 ang isang column, 0 ang isusulat at may carry na 1 sa susunod — parang carry nung elementary.',
arithWhat:'Pindutin ang bits sa A o B para baguhin ang numero. Ang blue na 1 sa taas ng sagot ang mga carry. Ang subtraction ay gumagamit ng trick na two’s complement (nasa baba ang paliwanag) para isang adding circuit lang ang kailangan ng computer.',
arithTry:['A ay <b>13</b>, B ay <b>7</b>, kaya A + B = <b>20</b>. Hanapin ang blue na carry.','Gawing mas malaki ang B kaysa A. Magiging negative ang sagot — normal yun.','I-clear ang B sa 0 at panoorin mawala lahat ng carry.'],
twos:'Negative numbers (two’s complement)',twosSub:'Paano isusulat ng computer ang −5 gamit lang 0 at 1? I-flip lahat ng bit, tapos dagdag 1. Ang unang bit ang magiging minus sign: 1 ibig sabihin negative.',
bitwiseT:'Bitwise: ikumpara ang dalawang row',bitwiseSub:'Kinukumpara nito ang A at B bawat column. AND: dapat parehong 1. OR: kahit isang 1. XOR: eksaktong isang 1. Ang shift ay nag-uusog ng lahat pakaliwa o pakanan.',
bitwiseWhat:'Ginagamit ito ng programmers para sa flags at permissions — isang bit bawat yes/no na setting. Shift left ng 1 ay doble ang numero; shift right ay kalahati.',
bitwiseTry:['Piliin ang <b>AND</b>. Mananatiling 1 lang ang column na parehong 1.','Piliin ang <b>XOR</b>. Ang magkapareho ay 0; ang magkaiba ay 1.','Piliin ang <b>&lt;&lt;</b> at panoorin dumoble ang A.'],
ascii:'Numero rin ang mga letra',asciiSub:'Bawat letra may number code (ASCII). Mag-type at makita ang bawat letra bilang 8 bits.',
gamesT:'Games',gamesSub:'Dalawang mabilis na laro, 60 seconds. Bibilis ka magbasa ng bits sa practice.',
gamesWhat:'Guess the number: tignan ang bukas na switches, pagsamahin ang halaga, i-type ang total. Flip to target: mag-flip hanggang tumama ang total mo sa target.',
guess:'Hulaan ang numero',flipTarget:'I-flip sa target',score:'Score',time:'Natitirang oras',check:'Check',next:'Bagong round',
learnT:'Alamin ang basics',learnSub:'Walong maiikling idea, sa order na karaniwang nagki-click. Basahin ang isa, tapos pindutin mo sa ibang pages.',
progressT:'Progress mo',visited:'Pages na nabisita',best:'Best score',played:'Rounds na nilaro',accuracy:'Accuracy',
footer:'Libre, walang account. Nasa device mo lang ang progress.',correct:'Tama!',wrong:'Hindi pa',target:'Target',your:'Total mo',answer:'Sagot mo',copied:'Na-copy',open:'Buksan'}};
const t=k=>T[lang][k]||k;
const PAGES=[['home','home','house'],['lab','flip','lightning'],['convert','convert','arrows-left-right'],['arith','arith','plus-minus'],['bitwise','bitwise','columns'],['games','games','trophy'],['learn','learn','book-open']];
let S={width:8,bits:[0,0,1,0,1,0,1,0],a:[0,0,0,0,1,1,0,1],b:[0,0,0,0,0,1,1,1],op:'AND',
  conv:{input:'101101',from:2,to:16},
  mode:'guess',gameBits:Array(8).fill(0),target:42,score:0,streak:0,seconds:60,timer:null,started:false};
const bitsHTML=(bits,cls='',sign=false)=>`<div class="bits">${bits.map((b,i)=>`<button class="bit ${b?'on':''} ${sign&&i===0?'sign':''}" data-bit="${cls}:${i}" aria-label="bit worth ${sign&&i===0?'sign':2**(bits.length-1-i)}, ${b?'on':'off'}"><div class="v">${b}</div><div class="w">${sign&&i===0?'sign':2**(bits.length-1-i)}</div></button>`).join('')}</div>`;
const valuesHTML=bits=>{const v=bitsValue(bits);return`<div class="values">
<div><span>Binary</span><b>${bits.join('')}</b></div><div><span>Octal</span><b>${v.toString(8)}</b></div>
<div><span>Decimal</span><b>${v}</b></div><div><span>Hex</span><b>${v.toString(16).toUpperCase()}</b></div></div>`};
const registerHTML=(bits,cls,label,sign=false)=>`<div class="register"><div class="reg-head"><span>${label}</span><span>${bitsValue(bits)} in decimal</span></div>${bitsHTML(bits,cls,sign)}${valuesHTML(bits)}</div>`;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2000)}
const SHORT={home:'Home',flip:'Flip',convert:'Convert',arith:'Math',bitwise:'Bitwise',games:'Games',learn:'Learn'};
function nav(route){
  const mk=short=>PAGES.map(([id,k,ic])=>`<a href="#${id}" class="${route===id?'active':''}"><i class="ph ph-${ic}"></i><span>${short?SHORT[k]:t(k)}</span></a>`).join('');
  $('#topNav').innerHTML=mk(false);$('#bottomNav').innerHTML=mk(true);
  $$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const dark=document.documentElement.dataset.theme==='dark';
  $('#themeBtn').innerHTML=`<i class="ph ph-${dark?'sun':'moon'}"></i>`;
}
const head=(title,sub)=>`<div class="page-head fade-in"><h2>${title}</h2><p class="lead" style="margin-top:.5rem">${sub}</p></div>`;
const explain=text=>`<div class="explain fade-in"><i class="ph ph-lightbulb"></i><div><b>${t('what')}</b><p>${text}</p></div></div>`;
const tryBox=items=>`<div class="try"><b>${t('tryThis')}</b><ol>${items.map(i=>`<li>${i}</li>`).join('')}</ol></div>`;
const footer=()=>`<footer><span><b>zi<span class="hl">bit</span></b> · ${t('footer')}</span><span>Built by <a href="https://github.com/MikeyMadeIt">MikeyMadeIt</a> · <a href="#privacy">Privacy</a> · <a href="#terms">Terms</a> · <a href="https://github.com/MikeyMadeIt/zibit">GitHub</a></span></footer>`;

function home(){
  const cards=[
   ['lab','lightning',t('flip'),lang==='tl'?'Pindutin ang 0/1 switches at makita agad ang numero.':'Tap the 0/1 switches and see the number change.'],
   ['convert','arrows-left-right',t('convert'),lang==='tl'?'Binary, octal, decimal, hex — kahit anong direksyon, may steps.':'Binary, octal, decimal, hex — any direction, steps shown.'],
   ['arith','plus-minus',t('arith'),lang==='tl'?'Mag-add at subtract gamit lang 0 at 1, kita ang carry.':'Add and subtract with only 0s and 1s, carries visible.'],
   ['bitwise','columns',t('bitwise'),lang==='tl'?'AND, OR, XOR at shifts, column by column.':'AND, OR, XOR and shifts, column by column.'],
   ['games','trophy',t('games'),lang==='tl'?'Hulaan ang numero o i-flip sa target, 60 seconds.':'Guess the number or flip to the target, 60 seconds.'],
   ['learn','book-open',t('learn'),lang==='tl'?'Walong maiikling paliwanag, walang jargon.':'Eight short explanations, no jargon.']];
  return`<section class="hero fade-in"><div>
  <div class="kicker">Binary · Octal · Decimal · Hex</div><h1>${t('hero')}</h1><p class="lead" style="margin-top:1rem">${t('lead')}</p>
  <div class="cta"><a class="btn primary" href="#lab"><i class="ph ph-lightning"></i>${t('start')}</a>
  <a class="btn" href="#convert"><i class="ph ph-arrows-left-right"></i>${t('convCta')}</a></div></div>
  <div>${registerHTML(S.bits,'hero',lang==='tl'?'Subukan mo — pindutin ang kahit anong box':'Try it — tap any box')}</div></section>
  <div class="example-strip" aria-hidden="true"><span>101101 binary = <b>45</b></span><span>45 = <b>2D hex</b></span><span>255 = <b>11111111</b></span><span>FF hex = <b>377 octal</b></span><span>A = <b>01000001</b></span></div>
  <section class="section fade-in"><h2>${lang==='tl'?'Ano ang gusto mong gawin?':'What do you want to do?'}</h2>
  <div class="do-grid">${cards.map(([id,ic,title,sub])=>`<a class="do-card" href="#${id}"><span class="ic"><i class="ph ph-${ic}"></i></span><h3>${title}</h3><p>${sub}</p><span class="go">${t('open')}<i class="ph ph-arrow-right"></i></span></a>`).join('')}</div></section>${footer()}`;
}
function lab(){
  const v=bitsValue(S.bits);
  return`${head(t('flipT'),t('flipSub'))}${explain(t('flipWhat'))}
  <section class="card fade-in"><div class="row" style="align-items:end;margin-bottom:1.1rem">
  <div><label>${t('width')}</label><div class="pills">${[4,8,12,16].map(w=>`<button class="pill ${S.width===w?'active':''}" data-width="${w}">${w} bits</button>`).join('')}</div></div>
  <div style="flex:0;display:flex;gap:.5rem"><button class="btn" id="randBtn"><i class="ph ph-dice-five"></i>${t('random')}</button><button class="btn" id="clearBtn"><i class="ph ph-eraser"></i>${t('clear')}</button></div></div>
  ${registerHTML(S.bits,'lab',`${S.width} bits`)}
  <p class="equation">${S.bits.map((b,i)=>b?2**(S.bits.length-1-i):null).filter(x=>x!==null).join(' + ')||'0'} = <b>${v}</b></p>
  ${tryBox(t('flipTry'))}</section>${footer()}`;
}
const basePills=(which,sel)=>`<div class="pills" role="group">${BASES.map(b=>`<button class="pill ${sel===b?'active':''}" data-base="${which}:${b}">${BASE_NAME[b]} (${b})</button>`).join('')}</div>`;
function convertPage(){
  return`${head(t('convT'),t('convSub'))}${explain(t('convWhat'))}
  <section class="card fade-in">
    <div class="conv-grid">
      <div><label>1. ${t('from')}</label>${basePills('from',S.conv.from)}
      <label style="margin-top:1.1rem">2. ${t('input')}</label>
      <input id="convIn" value="${S.conv.input}" autocomplete="off" spellcheck="false" placeholder="${S.conv.from===2?'e.g. 101101':S.conv.from===16?'e.g. 2D':S.conv.from===8?'e.g. 777':'e.g. 255'}"></div>
      <button class="swap-btn" id="swapBtn" aria-label="${t('swap')}" title="${t('swap')}"><i class="ph ph-arrows-left-right"></i></button>
      <div><label>3. ${t('to')}</label>${basePills('to',S.conv.to)}
      <label style="margin-top:1.1rem">${t('result')}</label>
      <div class="conv-result" id="convResult">—</div></div>
    </div>
    <p class="conv-error" id="convErr"></p>
    <div class="quick"><span class="hint" style="font-weight:700">${t('tryEx')}:</span>
    ${[['101101',2,16],['FF',16,2],['777',8,16],['377',8,2],['255',10,2],['2D',16,8]].map(([v,f,to])=>`<button class="pill" data-ex="${v}:${f}:${to}">${v} ${BASE_NAME[f]} → ${BASE_NAME[to]}</button>`).join('')}</div>
    ${tryBox(t('convTry'))}
  </section>
  <section class="section fade-in"><label>${t('allBases')}</label><div class="base-table" id="baseTable"></div></section>
  <section class="section fade-in"><h3>${t('method')}</h3><div id="convSteps"></div></section>${footer()}`;
}
function renderConvert(){
  const{input,from,to}=S.conv;const r=convertAll(input,from);
  const inp=$('#convIn'),err=$('#convErr'),res=$('#convResult');
  if(!r.ok){
    inp.classList.add('invalid');res.textContent='—';
    err.textContent=input.trim()?`"${r.error}" ${t('invalid')} — ${BASE_NAME[from]} ${lang==='tl'?'ay gumagamit lang ng':'only uses'} ${from===16?'0–9, A–F':'0–'+(from-1)}.`:'';
    $('#baseTable').innerHTML='';$('#convSteps').innerHTML='';return;
  }
  inp.classList.remove('invalid');err.textContent='';
  res.textContent=r[to];
  $('#baseTable').innerHTML=BASES.map(b=>`<button class="base-row ${b===to?'target':''}" data-copy="${r[b]}"><span class="bn">${BASE_NAME[b]} · base ${b}</span><span class="bv">${r[b]}</span><i class="ph ph-copy cp"></i></button>`).join('');
  $$('[data-copy]').forEach(el=>el.onclick=()=>{navigator.clipboard?.writeText(el.dataset.copy);toast(`${t('copied')} ${el.dataset.copy}`)});
  $('#convSteps').innerHTML=conversionSteps(input,from,to).map(s=>`<div class="step-block"><h3>${s.label}</h3><ol class="steps">${s.lines.map(l=>`<li>${l}</li>`).join('')}</ol></div>`).join('');
}
function arith(){
  const r=addBits(S.a,S.b),s=subBits(S.a,S.b);
  const table=(x,y,res,carries)=>`<table class="arith"><tr class="carry"><td></td>${carries.map(c=>`<td>${c||''}</td>`).join('')}</tr><tr><td></td>${x.map(b=>`<td>${b}</td>`).join('')}</tr><tr><td>+</td>${y.map(b=>`<td>${b}</td>`).join('')}</tr><tr class="line"><td colspan="${x.length+1}"></td></tr><tr><td></td>${res.map(b=>`<td>${b}</td>`).join('')}</tr></table>`;
  return`${head(t('arithT'),t('arithSub'))}${explain(t('arithWhat'))}
  <section class="card fade-in"><label>A = ${bitsValue(S.a)}</label>${registerHTML(S.a,'a','A')}
  <label style="margin-top:1.2rem">B = ${bitsValue(S.b)}</label>${registerHTML(S.b,'b','B')}
  <h3 style="text-align:center;margin-top:1.4rem">A + B = ${bitsValue(S.a)+bitsValue(S.b)}${r.overflow?` <span class="bad">(${lang==='tl'?'sumobra sa 255 — overflow':'over 255 — overflow'})</span>`:''}</h3>${table(S.a,S.b,r.sum,r.carries)}
  <h3 style="text-align:center">A − B = ${bitsValue(S.a)-bitsValue(S.b)}</h3>${table(S.a,s.neg,s.sum,s.carries)}
  ${tryBox(t('arithTry'))}</section>
  <section class="card section fade-in"><h3>${t('twos')}</h3><p class="lead">${t('twosSub')}</p>
  ${registerHTML(S.a,'a','A',true)}
  <div class="values"><div><span>${lang==='tl'?'Normal (unsigned)':'Normal (unsigned)'}</span><b>${bitsValue(S.a)}</b></div><div><span>${lang==='tl'?'May sign (signed)':'With sign (signed)'}</span><b>${signedValue(S.a)}</b></div>
  <div><span>${lang==='tl'?'Negative nito':'Its negative'}</span><b>${subBits(Array(8).fill(0),S.a).sum.join('')}</b></div><div><span>${lang==='tl'?'Saklaw ng 8 bits':'8-bit range'}</span><b>−128…127</b></div></div></section>${footer()}`;
}
function bitwisePage(){
  const resBits=S.op==='<<'?shift(S.a,'left'):S.op==='>>'?shift(S.a,'right'):bitwise(S.a,S.b,S.op);
  const opHelp={AND:lang==='tl'?'1 lang kung parehong 1 ang A at B sa column.':'1 only where both A and B are 1.',
    OR:lang==='tl'?'1 kung kahit isa sa A o B ay 1.':'1 where A or B (or both) is 1.',
    XOR:lang==='tl'?'1 kung magkaiba ang A at B.':'1 where A and B are different.',
    NOT:lang==='tl'?'Baligtarin lahat ng bit ng A.':'Flip every bit of A.',
    '<<':lang==='tl'?'Iusog pakaliwa — dumodoble ang numero.':'Slide left — the number doubles.',
    '>>':lang==='tl'?'Iusog pakanan — nahahati ang numero.':'Slide right — the number halves.'}[S.op];
  return`${head(t('bitwiseT'),t('bitwiseSub'))}${explain(t('bitwiseWhat'))}
  <section class="card fade-in"><label>${lang==='tl'?'Piliin ang operation':'Pick an operation'}</label>
  <div class="pills">${['AND','OR','XOR','NOT','<<','>>'].map(o=>`<button class="pill ${S.op===o?'active':''}" data-op="${o}">${o}</button>`).join('')}</div>
  <p class="hint" style="margin-top:.7rem"><b>${S.op}:</b> ${opHelp}</p>
  <label style="margin-top:1.2rem">A = ${bitsValue(S.a)}</label>${registerHTML(S.a,'a','A')}
  ${!['NOT','<<','>>'].includes(S.op)?`<label style="margin-top:1.2rem">B = ${bitsValue(S.b)}</label>${registerHTML(S.b,'b','B')}`:''}
  <label style="margin-top:1.2rem">${t('result')} = ${bitsValue(resBits)}</label>${registerHTML(resBits,'none',t('result'))}
  ${tryBox(t('bitwiseTry'))}</section>
  <section class="card section fade-in"><h3>${t('ascii')}</h3><p class="lead">${t('asciiSub')}</p>
  <label style="margin-top:.9rem">${lang==='tl'?'Mag-type dito':'Type here'}</label><input id="asciiIn" value="Hi!" maxlength="24"><div class="ascii-out" id="asciiOut"></div></section>${footer()}`;
}
function games(){
  return`${head(t('gamesT'),t('gamesSub'))}${explain(t('gamesWhat'))}
  <div class="stat-strip fade-in"><div><b>${S.score}</b><span>${t('score')}</span></div><div><b>${S.streak}</b><span>Streak</span></div><div><b>${S.seconds}s</b><span>${t('time')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div></div>
  <section class="card section fade-in"><label>${lang==='tl'?'Piliin ang laro':'Pick a game'}</label>
  <div class="pills"><button class="pill ${S.mode==='guess'?'active':''}" data-mode="guess">${t('guess')}</button><button class="pill ${S.mode==='flip'?'active':''}" data-mode="flip">${t('flipTarget')}</button></div>
  ${S.mode==='flip'?`<h3 style="text-align:center;margin:1.2rem 0">${t('target')}: <span class="hl mono">${S.target}</span> &nbsp;·&nbsp; ${t('your')}: <span class="mono">${bitsValue(S.gameBits)}</span></h3>`:`<p class="hint" style="margin:1rem 0">${lang==='tl'?'Pagsamahin ang halaga ng bukas na switches, i-type ang total.':'Add up the worth of the on-switches, type the total.'}</p>`}
  ${registerHTML(S.gameBits,'game',lang==='tl'?'Mga switch':'The switches')}
  ${S.mode==='guess'?`<div class="row" style="margin-top:1.1rem"><div><label>${t('answer')}</label><input id="guessIn" type="number" placeholder="0–255"></div><div style="flex:0;align-self:end"><button class="btn primary" id="checkBtn">${t('check')}</button></div></div>`:''}
  <p class="feedback" id="gameFb"></p><button class="btn" id="nextBtn">${t('next')}<i class="ph ph-arrow-right"></i></button></section>${footer()}`;
}
function learn(){
  const rows=lang==='tl'?[
  ['Halaga ng bawat switch','Doble nang doble pakaliwa: 1, 2, 4, 8, 16, 32, 64, 128. Ang pagbasa ng binary ay pagsasama lang ng bukas na switches.'],
  ['Shortcut ang hex','Isang hex digit ay eksaktong 4 bits (1111 = F), kaya dalawang hex digit ang isang byte. Kaya hex ang memory addresses at kulay.'],
  ['Tatlo-tatlo ang octal','Isang octal digit ay eksaktong 3 bits. Ang file permissions na 755 ay octal: tatlong grupo ng rwx bits.'],
  ['Grouping, hindi division','Binary↔hex at binary↔octal ay walang arithmetic — i-group lang ang bits ng 4 o 3. Hex↔octal ay dadaan sa binary.'],
  ['Overflow','0–255 lang ang kasya sa 8 bits. Lumampas ka, mahuhulog ang sobrang carry — magwa-wrap ang numero.'],
  ['Two’s complement','I-flip at dagdag 1 para maging negative. Isang adder ang humahawak ng plus at minus, at ang pinakakaliwang bit ang sign.'],
  ['Bitwise sa code','& | ^ ~ << >> — masks, flags, permissions, at multiply/divide by 2 sa isang shift.'],
  ['ASCII','A = 65 = 01000001. Numero ang text hanggang sa ilalim.']]:[
  ['What each switch is worth','Double each step left: 1, 2, 4, 8, 16, 32, 64, 128. Reading binary is just adding the on-switches.'],
  ['Hex is shorthand','One hex digit is exactly 4 bits (1111 = F), so a byte is two hex digits. That is why memory addresses and colors are written in hex.'],
  ['Octal is triplets','One octal digit is exactly 3 bits. File permissions like 755 are octal: three groups of rwx bits.'],
  ['Grouping beats dividing','Binary↔hex and binary↔octal need no arithmetic — just group bits by 4 or 3. Hex↔octal goes through binary.'],
  ['Overflow','8 bits hold 0–255. Add past that and the extra carry falls off the edge — the number wraps around.'],
  ['Two’s complement','Flip and add 1 to negate. One adder circuit then handles both plus and minus, and the leftmost bit reads as the sign.'],
  ['Bitwise in code','& | ^ ~ << >> — masks, flags, permissions, and multiply/divide by 2 in one shift.'],
  ['ASCII','A = 65 = 01000001. Text is numbers all the way down.']];
  const acc=progress.played?Math.round(progress.correct/progress.played*100):0;
  return`${head(t('learnT'),t('learnSub'))}
  <section class="fade-in">${rows.map((r,i)=>`<div class="list-row"><span class="no">${i+1}</span><div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join('')}</section>
  <section class="section fade-in"><h2>${t('progressT')}</h2>
  <div class="stat-strip"><div><b>${progress.visited.length}/7</b><span>${t('visited')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div><div><b>${progress.played}</b><span>${t('played')}</span></div><div><b>${acc}%</b><span>${t('accuracy')}</span></div></div>
  <div class="meter" style="margin-top:.9rem"><i style="width:${progress.visited.length/7*100}%"></i></div></section>${footer()}`;
}
function legal(kind){
  return kind==='privacy'
  ?`${head('Privacy','zibit has no account, no cookies, no tracking and no analytics. Language, theme and progress live only in your browser (localStorage). Nothing is sent to a server.')}${footer()}`
  :`${head('Terms','zibit is a free educational tool provided as-is, without warranty. The code is open source under the MIT License.')}${footer()}`;
}
function render(){
  const route=(location.hash||'#home').slice(1).split('?')[0]||'home';
  if(!progress.visited.includes(route)&&PAGES.some(p=>p[0]===route)){progress.visited.push(route);save()}
  nav(route);
  $('#app').innerHTML=route==='lab'?lab():route==='convert'?convertPage():route==='arith'?arith():route==='bitwise'?bitwisePage():route==='games'?games():route==='learn'?learn():route==='privacy'||route==='terms'?legal(route):home();
  bind(route);window.scrollTo(0,0);
}
function ascii(){const el=$('#asciiOut');if(el)el.innerHTML=asciiBits($('#asciiIn').value).map(x=>`<span>${x.char===' '?'␣':x.char} = ${x.code} = ${x.bits}</span>`).join('')}
function newGame(){
  S.gameBits=Array.from({length:8},()=>Math.random()<.5?0:1);S.target=Math.floor(Math.random()*256);
  if(S.mode==='flip')S.gameBits=Array(8).fill(0);
  if(!S.started){S.started=true;S.seconds=60;clearInterval(S.timer);
    S.timer=setInterval(()=>{S.seconds--;if(S.seconds<=0){clearInterval(S.timer);S.started=false;
      progress.best=Math.max(progress.best,S.score);save();toast('Time! Score '+S.score);S.score=0;S.streak=0}
      if(location.hash.includes('games'))render()},1000)}
}
function bind(route){
  $$('[data-bit]').forEach(el=>el.onclick=()=>{
    const[k,i]=el.dataset.bit.split(':');if(k==='none')return;
    const arr=(k==='hero'||k==='lab')?S.bits:k==='a'?S.a:k==='b'?S.b:S.gameBits;arr[+i]^=1;
    if(k==='game'&&S.mode==='flip'){progress.played++;
      if(bitsValue(S.gameBits)===S.target){progress.correct++;S.score+=10+S.streak*2;S.streak++;save();render();
        $('#gameFb').innerHTML=`<span class="good">${t('correct')}</span>`;setTimeout(()=>{newGame();render()},700);return}
      save()}
    render();
  });
  $$('[data-width]').forEach(el=>el.onclick=()=>{S.width=+el.dataset.width;S.bits=toBin(bitsValue(S.bits),S.width).split('').map(Number);render()});
  const rb=$('#randBtn');if(rb)rb.onclick=()=>{S.bits=Array.from({length:S.width},()=>Math.random()<.5?0:1);render()};
  const cb=$('#clearBtn');if(cb)cb.onclick=()=>{S.bits=Array(S.width).fill(0);render()};
  if(route==='convert'){
    const inp=$('#convIn');
    inp.oninput=()=>{S.conv.input=inp.value;renderConvert()};
    $$('[data-base]').forEach(el=>el.onclick=()=>{const[which,b]=el.dataset.base.split(':');S.conv[which]=+b;render()});
    $('#swapBtn').onclick=()=>{const r=convertAll(S.conv.input,S.conv.from);
      if(r.ok)S.conv.input=r[S.conv.to];[S.conv.from,S.conv.to]=[S.conv.to,S.conv.from];render()};
    $$('[data-ex]').forEach(el=>el.onclick=()=>{const[v,f,to]=el.dataset.ex.split(':');S.conv={input:v,from:+f,to:+to};render()});
    renderConvert();
  }
  $$('[data-op]').forEach(el=>el.onclick=()=>{S.op=el.dataset.op;render()});
  const ai=$('#asciiIn');if(ai){ai.oninput=ascii;ascii()}
  $$('[data-mode]').forEach(el=>el.onclick=()=>{S.mode=el.dataset.mode;newGame();render()});
  const nb=$('#nextBtn');if(nb)nb.onclick=()=>{newGame();render()};
  const ck=$('#checkBtn');if(ck)ck.onclick=()=>{
    progress.played++;const ok=+$('#guessIn').value===bitsValue(S.gameBits);
    if(ok){progress.correct++;S.score+=10+S.streak*2;S.streak++}else S.streak=0;save();
    $('#gameFb').innerHTML=ok?`<span class="good">${t('correct')} +${10+(S.streak-1)*2}</span>`:`<span class="bad">${t('wrong')} — ${bitsValue(S.gameBits)}</span>`;
    if(ok)setTimeout(()=>{newGame();render()},800);
  };
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('zibit_lang',lang)}catch(e){}render()});
$('#themeBtn').onclick=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=d;try{localStorage.setItem('zibit_theme',d)}catch(e){}render()};
addEventListener('hashchange',render);
newGame();S.started=false;render();
