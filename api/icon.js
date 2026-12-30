import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(req){
 const size=Math.min(512,Math.max(64,parseInt(new URL(req.url).searchParams.get("size")||"192",10)||192));
 const bits="00101010".split("");
 const cells=bits.map(b=>h("div",{display:"flex",width:size*.085,height:size*.34,borderRadius:size*.02,
   backgroundColor:b==="1"?"#39FF88":"#16281B"}));
 return new ImageResponse(h("div",{display:"flex",width:"100%",height:"100%",alignItems:"center",justifyContent:"center",gap:size*.018,backgroundColor:"#070B08"},cells),
  {width:size,height:size});
}
