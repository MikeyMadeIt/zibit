import { ImageResponse } from "@vercel/og";
export const config = { runtime: "edge" };
const h=(type,style,children)=>({type,props:{style,children}});
// Zibi pixel face — same 16x16 map as assets/icon.svg (favicon)
const MAP=[
"................",".......AA.......","......AAAA......",".......AA.......",
"...CCCCCCCCCC...","..CCCCCCCCCCCC..","..CCNNNNNNNNCC..","..CCNTTNNTTNCC..",
"..CCNTNTNNTNCC..","..CCNTTNNTTNCC..","..CCRRNTTNRRCC..","..CCCCCCCCCCCC..",
"...CCCCCCCCCC...","....TTTTTTTT....","...TTTTTTTTTT...","...TT..TT..TT..."];
const COLORS={".":"#100e24",C:"#fff3d6",N:"#171338",T:"#2ee6d6",A:"#ffd166",R:"#ff6b81"};
export default function handler(req){
 const size=Math.min(512,Math.max(32,parseInt(new URL(req.url).searchParams.get("size")||"192",10)||192));
 const cell=size/16;
 const rows=MAP.map(row=>h("div",{display:"flex"},row.split("").map(c=>
   h("div",{display:"flex",width:cell,height:cell,backgroundColor:COLORS[c]}))));
 return new ImageResponse(h("div",{display:"flex",flexDirection:"column",width:"100%",height:"100%",backgroundColor:"#100e24"},rows),
  {width:size,height:size});
}
