import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(){
 const bits="00101010".split("");
 const cells=bits.map((b,i)=>h("div",{display:"flex",flexDirection:"column",alignItems:"center",gap:10},[
   h("div",{display:"flex",width:104,height:104,borderRadius:0,alignItems:"center",justifyContent:"center",
     backgroundColor:b==="1"?"#39FF88":"#0D1710",border:"2px solid "+(b==="1"?"#39FF88":"rgba(255,255,255,0.14)"),
     fontSize:52,fontWeight:700,color:b==="1"?"#ffffff":"#A7C2AB"},b),
   h("div",{display:"flex",fontSize:22,color:"#A7C2AB"},String(2**(7-i)))
 ]));
 return new ImageResponse(h("div",{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:64,backgroundColor:"#070B08",fontFamily:"sans-serif"},[
  h("div",{display:"flex",fontSize:24,letterSpacing:6,color:"#FFB000",fontWeight:700},"BINARY AND CS FUNDAMENTALS PLAYGROUND"),
  h("div",{display:"flex",fontSize:104,fontWeight:800,color:"#EAF6E6",marginTop:8},"zibit"),
  h("div",{display:"flex",fontSize:38,color:"#A7C2AB",marginTop:2},"Play with bits. Understand computing."),
  h("div",{display:"flex",gap:16,marginTop:44},cells),
  h("div",{display:"flex",fontSize:28,color:"#EAF6E6",marginTop:36},"00101010 = 42 decimal = 2A hex · Free · No account · zibit.vercel.app")
 ]),{width:1200,height:630});
}
