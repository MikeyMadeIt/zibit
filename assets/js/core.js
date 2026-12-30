export const toBin=(n,w=8)=> (n>>>0).toString(2).padStart(w,'0').slice(-w);
export const bitsValue=bits=>bits.reduce((a,b,i)=>a+(b?2**(bits.length-1-i):0),0);
export const signedValue=bits=>{const u=bitsValue(bits);return bits[0]?u-2**bits.length:u};
export function addBits(a,b){let carry=0,carries=[],sum=[];for(let i=a.length-1;i>=0;i--){const s=a[i]+b[i]+carry;sum.unshift(s%2);carry=s>1?1:0;carries.unshift(carry)}return{sum,carries,overflow:carry}}
export function subBits(a,b){const nb=b.map(x=>x?0:1);const one=Array(b.length).fill(0);one[one.length-1]=1;const neg=addBits(nb,one).sum;return{...addBits(a,neg),neg}}
export const bitwise=(a,b,op)=>a.map((x,i)=>op==='AND'?x&b[i]:op==='OR'?x|b[i]:op==='XOR'?x^b[i]:x?0:1);
export const shift=(bits,dir,n=1)=>dir==='left'?[...bits.slice(n),...Array(n).fill(0)]:[...Array(n).fill(bits[0]),...bits.slice(0,-n)];
export function convertSteps(n,base){const steps=[];let x=Math.abs(n);if(x===0)return['0 ÷ '+base+' = 0, remainder 0'];while(x>0){const q=Math.floor(x/base),r=x%base;steps.push(`${x} ÷ ${base} = ${q}, remainder ${r.toString(base).toUpperCase()}`);x=q}return steps}
export const asciiBits=text=>[...text].map(c=>({char:c,code:c.charCodeAt(0),bits:toBin(c.charCodeAt(0),8)}));

/* ---- Complete base conversion: binary / octal / decimal / hex, any pair ---- */
export const BASES=[2,8,10,16];
export const BASE_NAME={2:'Binary',8:'Octal',10:'Decimal',16:'Hex'};
const DIGITS='0123456789ABCDEF';
export function parseBase(str,base){
  const s=String(str).trim().toUpperCase().replace(/^0X/,'').replace(/[\s_]/g,'');
  if(!s)return{ok:false,error:'empty'};
  for(const ch of s){const d=DIGITS.indexOf(ch);if(d<0||d>=base)return{ok:false,error:ch}}
  let v=0n;for(const ch of s)v=v*BigInt(base)+BigInt(DIGITS.indexOf(ch));
  return{ok:true,value:v,clean:s};
}
export const formatBase=(v,base)=>v.toString(base).toUpperCase();
export function convertAll(str,from){
  const p=parseBase(str,from);if(!p.ok)return p;
  const out={ok:true,value:p.value,clean:p.clean};
  for(const b of BASES)out[b]=formatBase(p.value,b);
  return out;
}
const groupFromRight=(s,n)=>{const pad=(n-(s.length%n))%n;const p='0'.repeat(pad)+s;const g=[];for(let i=0;i<p.length;i+=n)g.push(p.slice(i,i+n));return{pad,groups:g}};
export function conversionSteps(str,from,to){
  const p=parseBase(str,from);if(!p.ok)return[];
  const s=p.clean,v=p.value,result=formatBase(v,to);
  if(from===to)return[{label:'Same base',lines:[`${s} stays ${result} — nothing to convert.`]}];
  const steps=[];
  const binOf=formatBase(v,2);
  const expand=(digits,bitsPer,baseName)=>{
    const lines=digits.split('').map(d=>`${d} = ${parseInt(d,16).toString(2).padStart(bitsPer,'0')}`);
    return{label:`Expand each ${baseName} digit into ${bitsPer} bits`,lines:[...lines,`Join them: ${digits.split('').map(d=>parseInt(d,16).toString(2).padStart(bitsPer,'0')).join(' ')} → ${binOf}`]};
  };
  const group=(bitsPer,baseName)=>{
    const{pad,groups}=groupFromRight(binOf,bitsPer);
    const lines=[];
    if(pad)lines.push(`Pad on the left with ${pad} zero${pad>1?'s':''} so the length divides by ${bitsPer}: ${groups.join(' ')}`);
    else lines.push(`Split into groups of ${bitsPer} from the right: ${groups.join(' ')}`);
    lines.push(...groups.map(g=>`${g} = ${parseInt(g,2).toString(to).toUpperCase()}`));
    lines.push(`Read the ${baseName} digits left to right: ${result}`);
    return{label:`Group bits by ${bitsPer} → ${baseName}`,lines};
  };
  if(to===10){
    const ds=s.split('');const terms=ds.map((d,i)=>{const pos=ds.length-1-i;return{txt:`${d}×${from}${pos>1?'^'+pos:pos===1?'':''}`,val:BigInt(DIGITS.indexOf(d))*BigInt(from)**BigInt(pos)}});
    steps.push({label:'Positional expansion',lines:[
      ds.map((d,i)=>`${d} is worth ${from}^${ds.length-1-i}`).join(' · '),
      terms.map(x=>x.txt).join(' + '),
      `= ${terms.map(x=>x.val.toString()).join(' + ')} = ${result}`]});
  }else if(from===10){
    const lines=[];let x=v;
    if(x===0n)lines.push(`0 ÷ ${to} = 0, remainder 0`);
    while(x>0n){const q=x/BigInt(to),r=x%BigInt(to);lines.push(`${x} ÷ ${to} = ${q}, remainder ${formatBase(r,to)}`);x=q}
    lines.push(`Read remainders bottom-up: ${result}`);
    steps.push({label:`Repeated division by ${to}`,lines});
  }else if(from===2&&to===16)steps.push(group(4,'hex'));
  else if(from===2&&to===8)steps.push(group(3,'octal'));
  else if(from===16&&to===2)steps.push(expand(s,4,'hex'));
  else if(from===8&&to===2)steps.push(expand(s,3,'octal'));
  else{ // hex <-> octal, through binary
    steps.push(expand(s,from===16?4:3,BASE_NAME[from].toLowerCase()));
    steps.push(group(to===16?4:3,BASE_NAME[to].toLowerCase()));
  }
  return steps;
}

/* ---- Bit register (BigInt, exact up to 32-bit and beyond) ---- */
export const maskFor=w=>(1n<<BigInt(w))-1n;
export const toPattern=(value,w)=>BigInt(value)&maskFor(w);
export function signedFromPattern(pattern,w){
  const p=toPattern(pattern,w);
  return (p>>(BigInt(w)-1n))&1n ? p-(1n<<BigInt(w)) : p;
}
export const rangeFor=(w,signed)=>signed
  ? {min:-(1n<<BigInt(w-1)),max:(1n<<BigInt(w-1))-1n}
  : {min:0n,max:maskFor(w)};
export function readings(pattern,w){
  const p=toPattern(pattern,w);
  const bin=p.toString(2).padStart(w,'0');
  return {
    binary:bin,
    binaryGrouped:bin.replace(/(.{4})(?=.)/g,'$1 '),
    unsigned:p,
    signed:signedFromPattern(p,w),
    hex:p.toString(16).toUpperCase().padStart(Math.ceil(w/4),'0'),
    octal:p.toString(8),
  };
}
export function placeValues(w,signed){
  return Array.from({length:w},(_,i)=>{
    const pos=w-1-i;
    return signed&&i===0 ? -(1n<<BigInt(pos)) : (1n<<BigInt(pos));
  });
}
export function parseEntry(str,w,signed,base){
  const s=String(str).trim().replace(/[\s_]/g,'');
  if(!s)return{ok:false,error:'empty'};
  let value;
  if(base===16){
    const clean=s.replace(/^0[xX]/,'');
    if(!/^[0-9a-fA-F]+$/.test(clean))return{ok:false,error:'digits'};
    value=BigInt('0x'+clean);
    if(value>maskFor(w))return{ok:false,error:'range'};
    return{ok:true,pattern:value};
  }
  if(!/^-?\d+$/.test(s))return{ok:false,error:'digits'};
  value=BigInt(s);
  const r=rangeFor(w,signed);
  if(value<r.min||value>r.max)return{ok:false,error:'range'};
  return{ok:true,pattern:toPattern(value,w)};
}
