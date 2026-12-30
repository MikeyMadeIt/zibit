import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(){
 const bits=[0,1,0,1,1,0,1,0].map(b=>h("div",{display:"flex",width:72,height:88,borderRadius:12,alignItems:"center",justifyContent:"center",fontSize:40,fontWeight:700,backgroundColor:b?"#2563eb":"#eef2f7",color:b?"#ffffff":"#94a3b8",border:b?"3px solid #2563eb":"3px solid #e2e8f0"},String(b)));
 return new ImageResponse(h("div",{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:64,backgroundColor:"#ffffff",fontFamily:"sans-serif"},[
  h("div",{display:"flex",fontSize:28,letterSpacing:6,color:"#2563eb",fontWeight:700},"BINARY · OCTAL · DECIMAL · HEX"),
  h("div",{display:"flex",fontSize:110,fontWeight:800,color:"#0f172a",marginTop:14,letterSpacing:-3},"zi"+"bit"),
  h("div",{display:"flex",fontSize:42,color:"#5b6b82",marginTop:4},"Computers count with 0s and 1s. Tap them."),
  h("div",{display:"flex",gap:12,marginTop:42,backgroundColor:"#eff6ff",padding:20,borderRadius:18},bits),
  h("div",{display:"flex",fontSize:27,color:"#5b6b82",marginTop:34},"Free · No account · EN/TL · zibit.vercel.app")
 ]),{width:1200,height:630});
}
