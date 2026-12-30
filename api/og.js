import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(){
 const bits=[0,1,0,1,1,0,1,0].map((b,i)=>h("div",{display:"flex",width:64,height:64,borderRadius:16,alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:700,backgroundColor:b?"#8fe388":"rgba(255,255,255,.75)",color:"#33284d"},String(b)));
 return new ImageResponse(h("div",{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:64,background:"linear-gradient(180deg,#bfe3ff,#fff3d6 75%,#d9f2c2)",fontFamily:"sans-serif"},[
  h("div",{display:"flex",fontSize:30,letterSpacing:4,color:"#6847c4",fontWeight:700},"A PIXEL BINARY PLAYGROUND"),
  h("div",{display:"flex",fontSize:96,fontWeight:800,color:"#33284d",marginTop:18},"zibit"),
  h("div",{display:"flex",fontSize:44,color:"#33284d",marginTop:8},"Flip a bit. Build a pixel."),
  h("div",{display:"flex",gap:12,marginTop:44},bits),
  h("div",{display:"flex",fontSize:28,color:"#5d5178",marginTop:36},"Free · No account · EN/TL · zibit.vercel.app")
 ]),{width:1200,height:630});
}
