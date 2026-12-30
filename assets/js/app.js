import{toBin,bitsValue,signedValue,addBits,subBits,bitwise,shift,asciiBits,BASES,BASE_NAME,convertAll,conversionSteps}from'./core.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stored=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
let lang=stored('zibit_lang')||'en';
let progress;try{progress=JSON.parse(stored('zibit_progress')||'{"visited":[],"best":0,"played":0,"correct":0}')}catch(e){progress={visited:[],best:0,played:0,correct:0}}
const save=()=>{try{localStorage.setItem('zibit_progress',JSON.stringify(progress))}catch(e){}};
const T={
en:{home:'Home',flip:'Flip',convert:'Convert',arith:'Arithmetic',bitwise:'Bitwise',games:'Games',learn:'Learn',
hero:'Every number,<br><span class="hl">four ways to read it.</span>',
lead:'zibit is a bench for number systems. Flip bits on the register, convert binary, octal, decimal and hex in any direction, and watch the steps — not just the answer.',
start:'Flip the register',convCta:'Convert a number',
flipT:'The register',flipSub:'Tap any LED. Binary, octal, decimal and hex react instantly — same value, four readings.',
width:'Register width',random:'Random',clear:'Clear',
convT:'Convert, any direction',convSub:'Binary to hex, hex to binary, octal to hex, octal to binary, decimal to anything. Pick both ends — the method is shown step by step.',
from:'From',to:'To',input:'Number',result:'Result',allBases:'All four readings — tap to copy',method:'The method',swap:'Swap direction',
invalid:'is not a valid digit here',tryEx:'Try',
arithT:'Add & subtract',arithSub:'Carries glow orange. Subtraction runs on two\u2019s complement — the same trick every CPU uses.',
twos:'Two\u2019s complement',twosSub:'Flip every bit, add 1. That is how negative numbers live in fixed-width binary. The leftmost bit becomes the sign.',
bitwiseT:'Bitwise bench',bitwiseSub:'AND, OR, XOR, NOT and shifts — the operations hiding inside every program you write.',
ascii:'ASCII to binary',asciiSub:'Every character is a number wearing a costume.',
gamesT:'Bit games',guess:'Guess the value',flipTarget:'Flip to target',score:'Score',time:'Time',check:'Check',next:'Next',
learnT:'Field notes',progressT:'Your progress',visited:'Benches visited',best:'Best score',played:'Rounds played',accuracy:'Accuracy',
footer:'Free, no account. Progress stays on your device.',correct:'Correct!',wrong:'Not quite',target:'Target',your:'Your value',answer:'Your answer',copied:'Copied'},
tl:{home:'Home',flip:'Flip',convert:'Convert',arith:'Arithmetic',bitwise:'Bitwise',games:'Games',learn:'Learn',
hero:'Bawat numero,<br><span class="hl">apat na paraan basahin.</span>',
lead:'Bench ang zibit para sa number systems. I-flip ang bits sa register, i-convert ang binary, octal, decimal at hex sa kahit anong direksyon, at panoorin ang steps — hindi lang ang sagot.',
start:'I-flip ang register',convCta:'Mag-convert',
flipT:'Ang register',flipSub:'Pindutin ang kahit anong LED. Sabay gagalaw ang binary, octal, decimal at hex — iisang value, apat na basa.',
width:'Lapad ng register',random:'Random',clear:'Clear',
convT:'Convert, kahit anong direksyon',convSub:'Binary to hex, hex to binary, octal to hex, octal to binary, decimal to kahit ano. Piliin ang magkabilang dulo — ipapakita ang method step by step.',
from:'Mula',to:'Papunta',input:'Numero',result:'Resulta',allBases:'Apat na basa — pindutin para i-copy',method:'Ang method',swap:'Palitan ang direksyon',
invalid:'ay hindi valid na digit dito',tryEx:'Subukan',
arithT:'Add & subtract',arithSub:'Orange ang carries. Two\u2019s complement ang subtraction — parehong trick ng bawat CPU.',
twos:'Two\u2019s complement',twosSub:'I-flip lahat, dagdag 1. Ganito nabubuhay ang negative numbers sa binary. Ang pinakakaliwang bit ang sign.',
bitwiseT:'Bitwise bench',bitwiseSub:'AND, OR, XOR, NOT at shifts — ang operations na nakatago sa bawat program mo.',
ascii:'ASCII to binary',asciiSub:'Bawat character ay numerong naka-costume.',
gamesT:'Bit games',guess:'Hulaan ang value',flipTarget:'I-flip sa target',score:'Score',time:'Oras',check:'Check',next:'Next',
learnT:'Field notes',progressT:'Progress mo',visited:'Nabisitang bench',best:'Best score',played:'Rounds na nilaro',accuracy:'Accuracy',
footer:'Libre, walang account. Nasa device mo lang ang progress.',correct:'Tama!',wrong:'Hindi pa',target:'Target',your:'Value mo',answer:'Sagot mo',copied:'Na-copy'}};
const t=k=>T[lang][k]||k;
const PAGES=[['home','home','house'],['lab','flip','lightning'],['convert','convert','arrows-left-right'],['arith','arith','plus'],['bitwise','bitwise','brackets-curly'],['games','games','trophy'],['learn','learn','book-open']];
let S={width:8,bits:[0,0,1,0,1,0,1,0],a:[0,0,0,0,1,1,0,1],b:[0,0,0,0,0,1,1,1],op:'AND',
  conv:{input:'101101',from:2,to:16},
  mode:'guess',gameBits:Array(8).fill(0),target:42,score:0,streak:0,seconds:60,timer:null,started:false};
const bitsHTML=(bits,cls='',sign=false)=>`<div class="bits">${bits.map((b,i)=>`<button class="bit ${b?'on':''} ${sign&&i===0?'sign':''}" data-bit="${cls}:${i}" aria-label="bit ${bits.length-1-i}, value ${b}"><div class="v">${b}</div><div class="w">${sign&&i===0?'sign':2**(bits.length-1-i)}</div></button>`).join('')}</div>`;
const valuesHTML=bits=>{const v=bitsValue(bits);return`<div class="values">
<div><span>Binary · 2</span><b>${bits.join('')}</b></div><div><span>Octal · 8</span><b>${v.toString(8)}</b></div>
<div><span>Decimal · 10</span><b>${v}</b></div><div><span>Hex · 16</span><b>${v.toString(16).toUpperCase()}</b></div></div>`};
const registerHTML=(bits,cls,label,sign=false)=>`<div class="register"><div class="reg-head"><span>${label}</span><span class="dot"></span></div>${bitsHTML(bits,cls,sign)}${valuesHTML(bits)}</div>`;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),2000)}
function nav(route){
  const h=PAGES.map(([id,k,ic])=>`<a href="#${id}" class="${route===id?'active':''}"><i class="ph ph-${ic}"></i><span>${t(k)}</span></a>`).join('');
  $('#topNav').innerHTML=h;$('#bottomNav').innerHTML=h;
  $$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const dark=document.documentElement.dataset.theme==='dark';
  $('#themeBtn').innerHTML=`<i class="ph ph-${dark?'sun':'moon'}"></i>`;
}
const head=(no,kicker,title,sub)=>`<div class="page-head fade-in"><div class="kicker">${no} — ${kicker}</div><h2>${title}</h2><p class="lead">${sub}</p></div>`;
const footer=()=>`<footer><span><b>zi<span class="hl">bit</span></b> · ${t('footer')}</span><span>Built by <a href="https://github.com/MikeyMadeIt">MikeyMadeIt</a> · <a href="#privacy">Privacy</a> · <a href="#terms">Terms</a> · <a href="https://github.com/MikeyMadeIt/zibit">GitHub</a></span></footer>`;

function home(){
  const idx=[['01','lab',t('flipT'),t('flipSub')],['02','convert',t('convT'),t('convSub')],['03','arith',t('arithT'),t('arithSub')],['04','bitwise',t('bitwiseT'),t('bitwiseSub')],['05','games',t('gamesT'),'Guess the value, flip to the target, beat the clock.'],['06','learn',t('learnT'),'Place values, grouping, overflow, masks — the short version.']];
  return`<section class="hero fade-in"><div>
  <div class="kicker">Binary · Octal · Decimal · Hex</div><h1>${t('hero')}</h1><p class="lead" style="margin-top:1rem">${t('lead')}</p>
  <div class="cta"><a class="btn primary" href="#lab"><i class="ph ph-lightning"></i>${t('start')}</a>
  <a class="btn" href="#convert"><i class="ph ph-arrows-left-right"></i>${t('convCta')}</a></div></div>
  <div id="heroReg">${registerHTML(S.bits,'hero','Register · 8-bit')}</div></section>
  <div class="ticker" aria-hidden="true"><span>101101₂ = <b>2D₁₆</b></span><span>777₈ = <b>1FF₁₆</b></span><span>255₁₀ = <b>11111111₂</b></span><span>FF₁₆ = <b>377₈</b></span><span>1010₂ + 0110₂ = <b>10000₂</b></span><span>A = <b>01000001₂</b></span></div>
  <section class="index-list">${idx.map(([no,id,title,sub])=>`<a class="index-row" href="#${id}"><span class="no">${no}</span><span><h3>${title}</h3><p>${sub}</p></span><i class="ph ph-arrow-right arr"></i></a>`).join('')}</section>${footer()}`;
}
function lab(){
  const v=bitsValue(S.bits);
  return`${head('01',t('flip'),t('flipT'),t('flipSub'))}
  <section class="card fade-in"><div class="row" style="align-items:end;margin-bottom:1.1rem">
  <div><label>${t('width')}</label><div class="pills">${[4,8,12,16].map(w=>`<button class="pill ${S.width===w?'active':''}" data-width="${w}">${w}-bit</button>`).join('')}</div></div>
  <div style="flex:0;display:flex;gap:.5rem"><button class="btn" id="randBtn"><i class="ph ph-dice-five"></i>${t('random')}</button><button class="btn" id="clearBtn"><i class="ph ph-eraser"></i>${t('clear')}</button></div></div>
  ${registerHTML(S.bits,'lab',`Register · ${S.width}-bit`)}
  <p class="equation">${S.bits.map((b,i)=>b?2**(S.bits.length-1-i):null).filter(x=>x!==null).join(' + ')||'0'} = <b>${v}</b></p></section>${footer()}`;
}
const basePills=(which,sel)=>`<div class="pills" role="group">${BASES.map(b=>`<button class="pill ${sel===b?'active':''}" data-base="${which}:${b}">${BASE_NAME[b]} · ${b}</button>`).join('')}</div>`;
function convertPage(){
  return`${head('02',t('convert'),t('convT'),t('convSub'))}
  <section class="card fade-in">
    <div class="conv-grid">
      <div><label>${t('from')}</label>${basePills('from',S.conv.from)}
      <label style="margin-top:1rem">${t('input')} (${BASE_NAME[S.conv.from]})</label>
      <input id="convIn" value="${S.conv.input}" autocomplete="off" spellcheck="false" inputmode="text"></div>
      <button class="swap-btn" id="swapBtn" aria-label="${t('swap')}"><i class="ph ph-arrows-left-right"></i></button>
      <div><label>${t('to')}</label>${basePills('to',S.conv.to)}
      <label style="margin-top:1rem">${t('result')} (${BASE_NAME[S.conv.to]})</label>
      <div class="conv-result" id="convResult">—</div></div>
    </div>
    <p class="conv-error" id="convErr"></p>
    <div class="quick"><span class="mono" style="color:var(--muted);font-size:.8rem;align-self:center">${t('tryEx')}:</span>
    ${[['101101',2,16],['FF',16,2],['777',8,16],['377',8,2],['255',10,2],['2D',16,8]].map(([v,f,to])=>`<button class="pill" data-ex="${v}:${f}:${to}">${v} ${BASE_NAME[f]}→${BASE_NAME[to]}</button>`).join('')}</div>
  </section>
  <section class="section fade-in"><label>${t('allBases')}</label><div class="base-table" id="baseTable"></div></section>
  <section class="section fade-in"><div class="kicker">${t('method')}</div><div id="convSteps"></div></section>${footer()}`;
}
function renderConvert(){
  const{input,from,to}=S.conv;const r=convertAll(input,from);
  const inp=$('#convIn'),err=$('#convErr'),res=$('#convResult');
  if(!r.ok){
    inp.classList.add('invalid');res.textContent='—';
    err.textContent=input.trim()?`"${r.error}" ${t('invalid')} (${BASE_NAME[from]} uses ${from===16?'0–9, A–F':'0–'+(from-1)}).`:'';
    $('#baseTable').innerHTML='';$('#convSteps').innerHTML='';return;
  }
  inp.classList.remove('invalid');err.textContent='';
  res.textContent=r[to];
  $('#baseTable').innerHTML=BASES.map(b=>`<button class="base-row ${b===to?'target':''}" data-copy="${r[b]}"><span class="bn">${BASE_NAME[b]} · ${b}</span><span class="bv">${r[b]}</span><i class="ph ph-copy cp"></i></button>`).join('');
  $$('[data-copy]').forEach(el=>el.onclick=()=>{navigator.clipboard?.writeText(el.dataset.copy);toast(`${t('copied')} ${el.dataset.copy}`)});
  $('#convSteps').innerHTML=conversionSteps(input,from,to).map(s=>`<div class="step-block"><h3>${s.label}</h3><ol class="steps">${s.lines.map(l=>`<li>${l}</li>`).join('')}</ol></div>`).join('');
}
function arith(){
  const r=addBits(S.a,S.b),s=subBits(S.a,S.b);
  const table=(x,y,res,carries)=>`<table class="arith"><tr class="carry"><td></td>${carries.map(c=>`<td>${c||''}</td>`).join('')}</tr><tr><td></td>${x.map(b=>`<td>${b}</td>`).join('')}</tr><tr><td>+</td>${y.map(b=>`<td>${b}</td>`).join('')}</tr><tr class="line"><td colspan="${x.length+1}"></td></tr><tr><td></td>${res.map(b=>`<td>${b}</td>`).join('')}</tr></table>`;
  return`${head('03',t('arith'),t('arithT'),t('arithSub'))}
  <section class="card fade-in"><label>A = ${bitsValue(S.a)}</label>${registerHTML(S.a,'a','Register A')}
  <label style="margin-top:1.2rem">B = ${bitsValue(S.b)}</label>${registerHTML(S.b,'b','Register B')}
  <h3 style="text-align:center;margin-top:1.4rem">A + B = ${bitsValue(S.a)+bitsValue(S.b)}${r.overflow?' <span class="bad">(overflow)</span>':''}</h3>${table(S.a,S.b,r.sum,r.carries)}
  <h3 style="text-align:center">A − B = ${bitsValue(S.a)-bitsValue(S.b)} <span style="color:var(--muted);font-size:.82rem">via A + ${s.neg.join('')}</span></h3>${table(S.a,s.neg,s.sum,s.carries)}</section>
  <section class="card section fade-in"><h3>${t('twos')}</h3><p class="lead">${t('twosSub')}</p>
  ${registerHTML(S.a,'a','Register A · signed',true)}
  <div class="values"><div><span>Unsigned</span><b>${bitsValue(S.a)}</b></div><div><span>Signed</span><b>${signedValue(S.a)}</b></div>
  <div><span>Negated</span><b>${subBits(Array(8).fill(0),S.a).sum.join('')}</b></div><div><span>Range</span><b>−128…127</b></div></div></section>${footer()}`;
}
function bitwisePage(){
  const resBits=S.op==='<<'?shift(S.a,'left'):S.op==='>>'?shift(S.a,'right'):bitwise(S.a,S.b,S.op);
  return`${head('04',t('bitwise'),t('bitwiseT'),t('bitwiseSub'))}
  <section class="card fade-in"><div class="pills">${['AND','OR','XOR','NOT','<<','>>'].map(o=>`<button class="pill ${S.op===o?'active':''}" data-op="${o}">${o}</button>`).join('')}</div>
  <label style="margin-top:1.2rem">A = ${bitsValue(S.a)}</label>${registerHTML(S.a,'a','Register A')}
  ${!['NOT','<<','>>'].includes(S.op)?`<label style="margin-top:1.2rem">B = ${bitsValue(S.b)}</label>${registerHTML(S.b,'b','Register B')}`:''}
  <label style="margin-top:1.2rem">${t('result')} = ${bitsValue(resBits)}</label>${registerHTML(resBits,'none','Result')}</section>
  <section class="card section fade-in"><h3>${t('ascii')}</h3><p class="lead">${t('asciiSub')}</p>
  <label style="margin-top:.8rem">Text</label><input id="asciiIn" value="Hi!" maxlength="24"><div class="ascii-out" id="asciiOut"></div></section>${footer()}`;
}
function games(){
  return`${head('05',t('games'),t('gamesT'),'Sixty seconds on the clock. How fast can you read a register?')}
  <div class="stat-strip fade-in"><div><b>${S.score}</b><span>${t('score')}</span></div><div><b>${S.streak}</b><span>Streak</span></div><div><b>${S.seconds}s</b><span>${t('time')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div></div>
  <section class="card section fade-in"><div class="pills"><button class="pill ${S.mode==='guess'?'active':''}" data-mode="guess">${t('guess')}</button><button class="pill ${S.mode==='flip'?'active':''}" data-mode="flip">${t('flipTarget')}</button></div>
  ${S.mode==='flip'?`<h3 style="text-align:center;margin:1.1rem 0">${t('target')} <span class="hl mono">${S.target}</span> · ${t('your')} <span class="mono">${bitsValue(S.gameBits)}</span></h3>`:'<div style="height:1.1rem"></div>'}
  ${registerHTML(S.gameBits,'game','Game register')}
  ${S.mode==='guess'?`<div class="row" style="margin-top:1.1rem"><div><label>${t('answer')} (decimal)</label><input id="guessIn" type="number" placeholder="0–255"></div><div style="flex:0;align-self:end"><button class="btn primary" id="checkBtn">${t('check')}</button></div></div>`:''}
  <p class="feedback" id="gameFb"></p><button class="btn" id="nextBtn">${t('next')}<i class="ph ph-arrow-right"></i></button></section>${footer()}`;
}
function learn(){
  const rows=[['Place values','Each bit is worth double the one to its right: 1, 2, 4, 8, 16, 32, 64, 128. Reading binary is just adding the lit places.'],
  ['Hex is shorthand','One hex digit is exactly 4 bits (1111 = F), so a byte is two hex digits. That is why memory addresses and colors are written in hex.'],
  ['Octal is triplets','One octal digit is exactly 3 bits. File permissions like 755 are octal: three groups of rwx bits.'],
  ['Grouping beats dividing','Binary↔hex and binary↔octal need no arithmetic — just group bits by 4 or 3. Hex↔octal goes through binary.'],
  ['Overflow','8 bits hold 0–255. Add past that and the extra carry falls off the edge — the register wraps around.'],
  ['Two\u2019s complement','Flip and add 1 to negate. One adder circuit then handles both plus and minus, and the leftmost bit reads as the sign.'],
  ['Bitwise in code','& | ^ ~ << >> — masks, flags, permissions, and multiply/divide by 2 in one shift.'],
  ['ASCII','A = 65 = 01000001. Text is numbers all the way down.']];
  const acc=progress.played?Math.round(progress.correct/progress.played*100):0;
  return`${head('06',t('learn'),t('learnT'),'The short version, in the order it clicks.')}
  <section class="fade-in">${rows.map((r,i)=>`<div class="list-row"><span class="no">${String(i+1).padStart(2,'0')}</span><div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join('')}</section>
  <section class="section fade-in"><h2>${t('progressT')}</h2>
  <div class="stat-strip"><div><b>${progress.visited.length}/7</b><span>${t('visited')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div><div><b>${progress.played}</b><span>${t('played')}</span></div><div><b>${acc}%</b><span>${t('accuracy')}</span></div></div>
  <div class="meter" style="margin-top:.9rem"><i style="width:${progress.visited.length/7*100}%"></i></div></section>${footer()}`;
}
function legal(kind){
  return kind==='privacy'
  ?`${head('—','Privacy','Privacy','zibit has no account, no cookies, no tracking and no analytics. Language, theme and progress live only in your browser (localStorage). Nothing is sent to a server.')}${footer()}`
  :`${head('—','Terms','Terms','zibit is a free educational tool provided as-is, without warranty. The code is open source under the MIT License.')}${footer()}`;
}
function render(){
  const route=(location.hash||'#home').slice(1).split('?')[0]||'home';
  if(!progress.visited.includes(route)&&PAGES.some(p=>p[0]===route)){progress.visited.push(route);save()}
  nav(route);
  $('#app').innerHTML=route==='lab'?lab():route==='convert'?convertPage():route==='arith'?arith():route==='bitwise'?bitwisePage():route==='games'?games():route==='learn'?learn():route==='privacy'||route==='terms'?legal(route):home();
  bind(route);window.scrollTo(0,0);
}
function ascii(){const el=$('#asciiOut');if(el)el.innerHTML=asciiBits($('#asciiIn').value).map(x=>`<span>${x.char===' '?'␣':x.char} ${x.bits}</span>`).join('')}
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
