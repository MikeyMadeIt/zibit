import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(req){
 const size=Math.min(512,Math.max(64,parseInt(new URL(req.url).searchParams.get("size")||"192",10)||192));
 const cells=[1,1,1,0,1,0,1,1,1].map((b,i)=>h("div",{display:"flex",width:size*.2,height:size*.2,borderRadius:size*.04,backgroundColor:i===4?"#7c5cd6":b?"#8fe388":"transparent"}));
 return new ImageResponse(h("div",{display:"flex",width:"100%",height:"100%",alignItems:"center",justifyContent:"center",backgroundColor:"#33284d",borderRadius:size*.22},
  h("div",{display:"flex",flexWrap:"wrap",width:size*.66,gap:size*.03},cells)),{width:size,height:size});
}
