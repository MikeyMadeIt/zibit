export const toBin=(n,w=8)=> (n>>>0).toString(2).padStart(w,'0').slice(-w);
export const bitsValue=bits=>bits.reduce((a,b,i)=>a+(b?2**(bits.length-1-i):0),0);
export const signedValue=bits=>{const u=bitsValue(bits);return bits[0]?u-2**bits.length:u};
export function addBits(a,b){let carry=0,carries=[],sum=[];for(let i=a.length-1;i>=0;i--){const s=a[i]+b[i]+carry;sum.unshift(s%2);carry=s>1?1:0;carries.unshift(carry)}return{sum,carries,overflow:carry}}
export function subBits(a,b){const nb=b.map(x=>x?0:1);const one=Array(b.length).fill(0);one[one.length-1]=1;const neg=addBits(nb,one).sum;return{...addBits(a,neg),neg}}
export const bitwise=(a,b,op)=>a.map((x,i)=>op==='AND'?x&b[i]:op==='OR'?x|b[i]:op==='XOR'?x^b[i]:x?0:1);
export const shift=(bits,dir,n=1)=>dir==='left'?[...bits.slice(n),...Array(n).fill(0)]:[...Array(n).fill(bits[0]),...bits.slice(0,-n)];
export function convertSteps(n,base){const steps=[];let x=Math.abs(n);if(x===0)return['0 ÷ '+base+' = 0, remainder 0'];while(x>0){const q=Math.floor(x/base),r=x%base;steps.push(`${x} ÷ ${base} = ${q}, remainder ${r.toString(base).toUpperCase()}`);x=q}return steps}
export const asciiBits=text=>[...text].map(c=>({char:c,code:c.charCodeAt(0),bits:toBin(c.charCodeAt(0),8)}));
