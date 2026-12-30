import{toBin,bitsValue,signedValue,addBits,subBits,bitwise,shift,convertSteps,asciiBits}from'./core.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const stored=(k,...old)=>{try{for(const key of[k,...old]){const v=localStorage.getItem(key);if(v!==null)return v}}catch(e){}return null};
let lang=stored('zibit_lang','bitbybit_lang','binarylab_lang')||'en';
let progress;try{progress=JSON.parse(stored('zibit_progress','bitbybit_progress','binarylab_progress')||'{"visited":[],"best":0,"played":0,"correct":0}')}catch(e){progress={visited:[],best:0,played:0,correct:0}}
const save=()=>{try{localStorage.setItem('zibit_progress',JSON.stringify(progress))}catch(e){}};
const T={
en:{home:'Home',lab:'Flip Lab',arith:'Arithmetic',bitwise:'Bitwise',games:'Games',learn:'Learn',hero:'Flip a bit. <span class="hl">Build a pixel.</span>',lead:'Binary stops being a table to memorize when every 0 and 1 is in your hand. Flip, convert, add with carry, and play.',start:'Start flipping',play:'Play a game',flip:'Flip Lab',flipSub:'Tap any bit. Watch decimal, hex and place values react instantly.',width:'Bit width',random:'Random',clear:'Clear',convert:'Converter, step by step',value:'Decimal value',toBase:'Convert to',arithT:'Add & subtract with carry',arithSub:'Carries in violet. Subtraction uses two\u2019s complement — the way CPUs do it.',twos:'Two\u2019s complement',twosSub:'Flip every bit, add 1. That is how negative numbers live in fixed-width binary.',bitwiseT:'Bitwise playground',ascii:'ASCII to binary',asciiSub:'Every character is a number wearing a costume.',gamesT:'Bit games',guess:'Guess the value',flipTarget:'Flip to target',score:'Score',time:'Time',check:'Check',next:'Next',learnT:'Learn',progressT:'Your progress',visited:'Visited',best:'Best score',played:'Games played',accuracy:'Accuracy',footer:'Free, no account. Progress stays on your device.',correct:'Correct!',wrong:'Not quite — try again.',target:'Target',your:'Your value',answer:'Your answer'},
tl:{home:'Home',lab:'Flip Lab',arith:'Arithmetic',bitwise:'Bitwise',games:'Games',learn:'Learn',hero:'I-flip ang bit. <span class="hl">Buuin ang pixel.</span>',lead:'Hindi na table na kakabisaduhin ang binary kapag hawak mo ang bawat 0 at 1. I-flip, i-convert, mag-add with carry, at maglaro.',start:'Simulan mag-flip',play:'Maglaro',flip:'Flip Lab',flipSub:'Pindutin ang kahit anong bit. Makikita agad ang decimal, hex at place values.',width:'Bit width',random:'Random',clear:'Clear',convert:'Converter, step by step',value:'Decimal value',toBase:'I-convert sa',arithT:'Add & subtract with carry',arithSub:'Amber ang carries. Two\u2019s complement ang subtraction — gaya ng CPU.',twos:'Two\u2019s complement',twosSub:'I-flip lahat, dagdag 1. Ganito nabubuhay ang negative numbers sa binary.',bitwiseT:'Bitwise playground',ascii:'ASCII to binary',asciiSub:'Bawat character ay numerong naka-costume.',gamesT:'Bit games',guess:'Hulaan ang value',flipTarget:'I-flip sa target',score:'Score',time:'Oras',check:'Check',next:'Next',learnT:'Learn',progressT:'Progress mo',visited:'Nabisita',best:'Best score',played:'Nilaro',accuracy:'Accuracy',footer:'Libre, walang account. Nasa device mo lang ang progress.',correct:'Tama!',wrong:'Hindi pa — try ulit.',target:'Target',your:'Value mo',answer:'Sagot mo'}};
const t=k=>T[lang][k]||k;
const PAGES=[['home','home','home'],['lab','lab','toggle-left'],['arith','arith','plus'],['bitwise','bitwise','braces'],['games','games','trophy'],['learn','learn','book-open']];
let state={width:8,bits:[0,0,1,0,1,0,1,0],a:[0,0,0,0,1,1,0,1],b:[0,0,0,0,0,1,1,1],op:'AND',mode:'guess',gameBits:Array(8).fill(0),target:42,score:0,streak:0,seconds:60,timer:null,started:false};
const bitsHTML=(bits,cls='',sign=false)=>`<div class="bits">${bits.map((b,i)=>`<button class="bit ${b?'on':''} ${sign&&i===0?'sign':''}" data-bit="${cls}:${i}" aria-label="bit ${i}"><div class="v">${b}</div><div class="w">${sign&&i===0?'sign':2**(bits.length-1-i)}</div></button>`).join('')}</div>`;
const valuesHTML=bits=>{const v=bitsValue(bits);return`<div class="values"><div><span>Binary</span><b>${bits.join('')}</b></div><div><span>Decimal</span><b>${v}</b></div><div><span>Hex</span><b>0x${v.toString(16).toUpperCase()}</b></div></div>`};
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}
function nav(route){const h=PAGES.map(([id,k,ic])=>`<a href="#${id}" class="${route===id?'active':''}"><i data-lucide="${ic}"></i>${t(k)}</a>`).join('');$('#bottomNav').innerHTML=h;$('#sideNav').innerHTML=h;
$$('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
const dark=document.documentElement.dataset.theme==='dark';$$('#themeBtn,#themeBtn2').forEach(b=>b.innerHTML=`<i data-lucide="${dark?'sun':'moon'}"></i>`);
window.lucide?.createIcons()}
function home(){return`<section class="hero"><div class="mascot" aria-hidden="true"><svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="2" width="2" height="3" fill="#7c5cd6"/><rect x="11" y="2" width="2" height="3" fill="#7c5cd6"/><rect x="2" y="4" width="12" height="9" rx="2" fill="#a78bfa"/><rect x="2" y="4" width="12" height="3" fill="#c4b5fd"/><rect x="5" y="8" width="2" height="2" fill="#2b2140"/><rect x="9" y="8" width="2" height="2" fill="#2b2140"/><rect x="7" y="10" width="2" height="1" fill="#2b2140"/><rect x="3" y="10" width="2" height="1" fill="#f9a8d4"/><rect x="11" y="10" width="2" height="1" fill="#f9a8d4"/><rect x="4" y="13" width="3" height="2" fill="#7c5cd6"/><rect x="9" y="13" width="3" height="2" fill="#7c5cd6"/></svg></div><div class="kicker">▦ A pixel binary playground</div><h1>${t('hero')}</h1><p class="lead">${t('lead')}</p>
<div class="pixel-strip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div id="heroBits">${bitsHTML(state.bits,'hero')}</div><div id="heroVals">${valuesHTML(state.bits)}</div>
<p style="margin-top:1.2rem"><a class="btn primary" href="#lab"><i data-lucide="toggle-left"></i>${t('start')}</a> <a class="btn" href="#games"><i data-lucide="trophy"></i>${t('play')}</a></p></section>
<section class="section grid grid3">${[['toggle-left',t('flip'),t('flipSub'),'lab'],['plus',t('arithT'),t('arithSub'),'arith'],['trophy',t('gamesT'),'Guess values and flip to a target against the clock.','games']].map(x=>`<a class="card" href="#${x[3]}"><i data-lucide="${x[0]}"></i><h3>${x[1]}</h3><p>${x[2]}</p></a>`).join('')}</section>${footer()}`}
function footer(){return`<footer><b class="foot-brand">zibit</b> — every pixel is a bit.<br>${t('footer')}<br>Built by <a href="https://github.com/MikeyMadeIt" style="text-decoration:underline">MikeyMadeIt</a> · <a href="#privacy" style="text-decoration:underline">Privacy</a> · <a href="#terms" style="text-decoration:underline">Terms</a></footer>`}
function lab(){const v=bitsValue(state.bits);return`<div class="kicker">01 · Flip</div><h2>${t('flip')}</h2><p class="lead">${t('flipSub')}</p>
<section class="card section"><div class="row"><div><label>${t('width')}</label><div class="pills">${[4,8,12,16].map(w=>`<button class="pill ${state.width===w?'active':''}" data-width="${w}">${w}-bit</button>`).join('')}</div></div>
<div style="flex:0"><button class="btn" id="randBtn"><i data-lucide="dices"></i>${t('random')}</button> <button class="btn" id="clearBtn">${t('clear')}</button></div></div>
<div id="labBits">${bitsHTML(state.bits,'lab')}</div><div id="labVals">${valuesHTML(state.bits)}</div>
<p class="mono" style="text-align:center;color:var(--muted)">${state.bits.map((b,i)=>b?2**(state.bits.length-1-i):null).filter(x=>x!==null).join(' + ')||'0'} = ${v}</p></section>
<section class="card section"><h3>${t('convert')}</h3><div class="row"><div><label>${t('value')}</label><input id="convVal" type="number" value="${v}" min="0" max="65535"></div>
<div><label>${t('toBase')}</label><select id="convBase"><option value="2">Binary (base 2)</option><option value="16">Hex (base 16)</option><option value="8">Octal (base 8)</option></select></div></div>
<div id="convOut"></div></section>${footer()}`}
function arithTable(){const r=addBits(state.a,state.b),s=subBits(state.a,state.b);
const table=(x,y,res,carries)=>`<table class="arith"><tr class="carry"><td></td>${carries.map(c=>`<td>${c||''}</td>`).join('')}</tr><tr><td></td>${x.map(b=>`<td>${b}</td>`).join('')}</tr><tr><td>+</td>${y.map(b=>`<td>${b}</td>`).join('')}</tr><tr class="line"><td colspan="${x.length+1}"></td></tr><tr><td></td>${res.map(b=>`<td>${b}</td>`).join('')}</tr></table>`;
return`<div class="kicker">02 · Arithmetic</div><h2>${t('arithT')}</h2><p class="lead">${t('arithSub')}</p>
<section class="card section"><label>A = ${bitsValue(state.a)}</label><div id="aBits">${bitsHTML(state.a,'a')}</div><label>B = ${bitsValue(state.b)}</label><div id="bBits">${bitsHTML(state.b,'b')}</div>
<h3 style="text-align:center">A + B = ${bitsValue(state.a)+bitsValue(state.b)} ${r.overflow?'(overflow!)':''}</h3>${table(state.a,state.b,r.sum,r.carries)}
<h3 style="text-align:center">A − B = ${bitsValue(state.a)-bitsValue(state.b)} <span style="color:var(--muted);font-size:.8rem">via A + (${s.neg.join('')})</span></h3>${table(state.a,s.neg,s.sum,s.carries)}</section>
<section class="card section"><h3>${t('twos')}</h3><p>${t('twosSub')}</p><div id="twosBits">${bitsHTML(state.a,'a',true)}</div>
<div class="values"><div><span>Unsigned</span><b>${bitsValue(state.a)}</b></div><div><span>Signed</span><b>${signedValue(state.a)}</b></div><div><span>Negated</span><b>${subBits(Array(8).fill(0),state.a).sum.join('')}</b></div></div></section>${footer()}`}
function bitwisePage(){const res=state.op==='NOT'?bitwise(state.a,state.b,'NOT'):bitwise(state.a,state.b,state.op);
return`<div class="kicker">03 · Bitwise</div><h2>${t('bitwiseT')}</h2><p class="lead">AND, OR, XOR, NOT and shifts — the operations hiding inside every program you write.</p>
<section class="card section"><div class="pills">${['AND','OR','XOR','NOT','<<','>>'].map(o=>`<button class="pill ${state.op===o?'active':''}" data-op="${o}">${o}</button>`).join('')}</div>
<label style="margin-top:1rem">A = ${bitsValue(state.a)}</label>${bitsHTML(state.a,'a')}
${state.op!=='NOT'&&state.op!=='<<'&&state.op!=='>>'?`<label>B = ${bitsValue(state.b)}</label>${bitsHTML(state.b,'b')}`:''}
<h3 style="text-align:center;margin-top:1rem">Result</h3><div id="bwRes">${bitsHTML(state.op==='<<'?shift(state.a,'left'):state.op==='>>'?shift(state.a,'right'):res,'none')}</div>
<p class="mono" style="text-align:center">${bitsValue(state.op==='<<'?shift(state.a,'left'):state.op==='>>'?shift(state.a,'right'):res)} decimal</p></section>
<section class="card section"><h3>${t('ascii')}</h3><p>${t('asciiSub')}</p><label>Text</label><input id="asciiIn" value="Hi!" maxlength="24"><div class="ascii-out" id="asciiOut"></div></section>${footer()}`}
function games(){return`<div class="kicker">04 · Games</div><h2>${t('gamesT')}</h2>
<div class="stat-strip"><div><b>${state.score}</b><span>${t('score')}</span></div><div><b>${state.streak}</b><span>Streak</span></div><div><b>${state.seconds}s</b><span>${t('time')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div></div>
<section class="card section"><div class="pills"><button class="pill ${state.mode==='guess'?'active':''}" data-mode="guess">${t('guess')}</button><button class="pill ${state.mode==='flip'?'active':''}" data-mode="flip">${t('flipTarget')}</button></div>
${state.mode==='flip'?`<h3 style="text-align:center;margin-top:1rem">${t('target')}: ${state.target} · ${t('your')}: ${bitsValue(state.gameBits)}</h3>`:''}
<div id="gameBits">${bitsHTML(state.gameBits,'game')}</div>
${state.mode==='guess'?`<div class="row"><div><label>${t('answer')}</label><input id="guessIn" type="number" placeholder="0–255"></div><div style="flex:0;align-self:end"><button class="btn primary" id="checkBtn">${t('check')}</button></div></div>`:''}
<p class="feedback" id="gameFb"></p><button class="btn" id="nextBtn">${t('next')} <i data-lucide="arrow-right"></i></button></section>${footer()}`}
function learn(){const rows=[['Place values','Each bit is worth double the one to its right: 1, 2, 4, 8, 16…'],['Hex is shorthand','One hex digit = exactly 4 bits. 1111 = F. That is why programmers love it.'],['Overflow','8 bits hold 0–255. Add past that and the extra carry falls off the edge.'],['Two\u2019s complement','Flip and add 1 to negate. One adder circuit handles plus and minus.'],['Bitwise in code','& | ^ ~ << >> — masks, flags, permissions and fast multiply/divide by 2.'],['ASCII','A = 65 = 01000001. Text is numbers all the way down.']];
const acc=progress.played?Math.round(progress.correct/progress.played*100):0;
return`<div class="kicker">05 · Learn</div><h2>${t('learnT')}</h2><section class="section">${rows.map(r=>`<div class="list-row"><div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join('')}</section>
<section class="section"><h2>${t('progressT')}</h2><div class="stat-strip"><div><b>${progress.visited.length}/6</b><span>${t('visited')}</span></div><div><b>${progress.best}</b><span>${t('best')}</span></div><div><b>${progress.played}</b><span>${t('played')}</span></div><div><b>${acc}%</b><span>${t('accuracy')}</span></div></div>
<div class="meter" style="margin-top:.8rem"><i style="width:${progress.visited.length/6*100}%"></i></div></section>${footer()}`}
function legal(kind){return kind==='privacy'?`<h2>Privacy</h2><p class="lead">zibit has no account, no cookies, no tracking and no analytics. Language, theme and progress are stored only in your browser (localStorage). Nothing is sent to a server.</p>${footer()}`:`<h2>Terms</h2><p class="lead">zibit is a free educational tool provided as-is, without warranty. Code is open source under the MIT License.</p>${footer()}`}
function render(){const route=(location.hash||'#home').slice(1).split('?')[0]||'home';
if(!progress.visited.includes(route)&&PAGES.some(p=>p[0]===route)){progress.visited.push(route);save()}
nav(route);
$('#app').innerHTML=route==='lab'?lab():route==='arith'?arithTable():route==='bitwise'?bitwisePage():route==='games'?games():route==='learn'?learn():route==='privacy'||route==='terms'?legal(route):home();
window.lucide?.createIcons();bind(route);window.scrollTo(0,0)}
function conv(){const el=$('#convOut');if(!el)return;const n=Math.max(0,Math.min(65535,+$('#convVal').value||0)),base=+$('#convBase').value;
el.innerHTML=`<ol class="steps">${convertSteps(n,base).map(s=>`<li>${s}</li>`).join('')}</ol><p>Read remainders bottom-up: <b class="mono">${n.toString(base).toUpperCase()}</b></p>`}
function ascii(){const el=$('#asciiOut');if(el)el.innerHTML=asciiBits($('#asciiIn').value).map(x=>`<span>${x.char===' '?'␣':x.char} ${x.bits}</span>`).join('')}
function newGame(){state.gameBits=Array.from({length:8},()=>Math.random()<.5?0:1);state.target=Math.floor(Math.random()*256);if(state.mode==='flip')state.gameBits=Array(8).fill(0);
if(!state.started){state.started=true;state.seconds=60;clearInterval(state.timer);state.timer=setInterval(()=>{state.seconds--;if(state.seconds<=0){clearInterval(state.timer);state.started=false;progress.best=Math.max(progress.best,state.score);save();toast('Time! Score '+state.score);state.score=0;state.streak=0}if(location.hash.includes('games'))render()},1000)}}
function bind(route){
$$('[data-bit]').forEach(el=>el.onclick=()=>{const[k,i]=el.dataset.bit.split(':');if(k==='none')return;
const arr=k==='hero'||k==='lab'?state.bits:k==='a'?state.a:k==='b'?state.b:state.gameBits;arr[+i]^=1;
if(k==='game'&&state.mode==='flip'){progress.played++;if(bitsValue(state.gameBits)===state.target){progress.correct++;state.score+=10+state.streak*2;state.streak++;save();render();$('#gameFb').innerHTML=`<span class="good">${t('correct')}</span>`;setTimeout(()=>{newGame();render()},700);return}save()}
render()});
$$('[data-width]').forEach(el=>el.onclick=()=>{state.width=+el.dataset.width;const v=bitsValue(state.bits);state.bits=toBin(v,state.width).split('').map(Number);render()});
const rb=$('#randBtn');if(rb)rb.onclick=()=>{state.bits=Array.from({length:state.width},()=>Math.random()<.5?0:1);render()};
const cb=$('#clearBtn');if(cb)cb.onclick=()=>{state.bits=Array(state.width).fill(0);render()};
['convVal','convBase'].forEach(id=>{const e=document.getElementById(id);if(e)e.oninput=conv});conv();
$$('[data-op]').forEach(el=>el.onclick=()=>{state.op=el.dataset.op;render()});
const ai=$('#asciiIn');if(ai){ai.oninput=ascii;ascii()}
$$('[data-mode]').forEach(el=>el.onclick=()=>{state.mode=el.dataset.mode;newGame();render()});
const nb=$('#nextBtn');if(nb)nb.onclick=()=>{newGame();render()};
const ck=$('#checkBtn');if(ck)ck.onclick=()=>{progress.played++;const ok=+$('#guessIn').value===bitsValue(state.gameBits);
if(ok){progress.correct++;state.score+=10+state.streak*2;state.streak++}else state.streak=0;save();
$('#gameFb').innerHTML=ok?`<span class="good">${t('correct')} +${10+(state.streak-1)*2}</span>`:`<span class="bad">${t('wrong')} (${bitsValue(state.gameBits)})</span>`;
if(ok)setTimeout(()=>{newGame();render()},800)};
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('zibit_lang',lang);render()});
const toggleTheme=()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;localStorage.setItem('zibit_theme',d);render()};
$('#themeBtn').onclick=toggleTheme;$('#themeBtn2').onclick=toggleTheme;
addEventListener('hashchange',render);newGame();state.started=false;render();
