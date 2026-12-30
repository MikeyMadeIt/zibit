import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
export default function handler(req){
 const size=Math.min(512,Math.max(64,parseInt(new URL(req.url).searchParams.get("size")||"192",10)||192));
 const cell=(bg)=>h("div",{display:"flex",width:size*.27,height:size*.27,borderRadius:size*.06,backgroundColor:bg});
 return new ImageResponse(h("div",{display:"flex",width:"100%",height:"100%",alignItems:"center",justifyContent:"center",backgroundColor:"#171a1f",borderRadius:size*.22},
  h("div",{display:"flex",flexWrap:"wrap",width:size*.62,gap:size*.07},[cell("#2c313a"),cell("#e8490f"),cell("#ffb000"),cell("#2c313a")])),
  {width:size,height:size});
}
