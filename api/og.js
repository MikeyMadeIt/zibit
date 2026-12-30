import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(){
 const bits=[0,1,0,1,1,0,1,0].map(b=>h("div",{display:"flex",width:72,height:88,borderRadius:12,alignItems:"center",justifyContent:"center",fontSize:40,fontWeight:700,backgroundColor:b?"#221a05":"#11141a",color:b?"#ffb000":"#454d59",border:b?"3px solid #ffb000":"3px solid #2c313a"},String(b)));
 return new ImageResponse(h("div",{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:64,backgroundColor:"#f6f3ec",fontFamily:"sans-serif"},[
  h("div",{display:"flex",fontSize:28,letterSpacing:6,color:"#e8490f",fontWeight:700},"BINARY · OCTAL · DECIMAL · HEX"),
  h("div",{display:"flex",fontSize:110,fontWeight:800,color:"#171a1f",marginTop:14,letterSpacing:-3},"zi"+"bit"),
  h("div",{display:"flex",fontSize:42,color:"#5d6470",marginTop:4},"Every number, four ways to read it."),
  h("div",{display:"flex",gap:12,marginTop:42,backgroundColor:"#191c20",padding:20,borderRadius:18},bits),
  h("div",{display:"flex",fontSize:27,color:"#5d6470",marginTop:34},"Free · No account · EN/TL · zibit.vercel.app")
 ]),{width:1200,height:630});
}
