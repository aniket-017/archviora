"use client";
import {useState} from "react";

const finishes:[string,string,string][]=[
  ["Powder white","#ECEDEA","RAL 9010 family"],["Silver","#B9BDBE","Metallic"],["Graphite","#474C50","RAL 7024 family"],["Black","#1E2124","Matt"],
  ["Bronze","#8C6A43","Metallic"],["Champagne","#CDB98F","Metallic"],["Natural oak","#B98E5C","Wood-grain effect"],["Walnut","#5C4030","Wood-grain effect"],
];

/* Baffles seen from below at an angle: one vanishing point off to the right. */
const W=800,H=500,cx=300,cy=560,f=520,eye=2.6,th=0.38,zc=1.6;
const ct=Math.cos(th),st=Math.sin(th);
const proj=(x:number,v:number,z:number):[number,number]=>{const X=x*ct+z*st,Z=-x*st+z*ct+zc;return [cx+f*X/Z,cy-f*(eye-v)/Z]};
const pts=(a:[number,number][])=>a.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ");
const baffles=Array.from({length:44},(_,i)=>i*0.3).reverse().map(z=>{
  const w=.05,d=.28,x0=-5,x1=4.2;
  return {
    side:pts([proj(x0,0,z),proj(x1,0,z),proj(x1,d,z),proj(x0,d,z)]),
    bottom:pts([proj(x0,d,z),proj(x1,d,z),proj(x1,d,z+w),proj(x0,d,z+w)]),
  };
});

const shade=(hex:string,k:number)=>"#"+[1,3,5].map(i=>Math.round(Math.min(255,parseInt(hex.slice(i,i+2),16)*k)).toString(16).padStart(2,"0")).join("");

export default function FinishSelector(){
  const [i,setI]=useState(0);
  const [name,c,note]=finishes[i];
  return <div className="finish">
    <div className="finish-view">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`U-baffle ceiling in ${name}`}>
        <defs>
          <linearGradient id="void" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E1112"/><stop offset="1" stopColor="#2B3033"/></linearGradient>
          <linearGradient id="fade" x1="0" y1="0" x2="1" y2="1"><stop offset=".45" stopColor="#16191B" stopOpacity="0"/><stop offset="1" stopColor="#16191B" stopOpacity=".85"/></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#void)"/>
        {baffles.map((b,k)=><g key={k}><polygon points={b.side} fill={shade(c,.62)}/><polygon points={b.bottom} fill={shade(c,1.04)}/></g>)}
        <rect width={W} height={H} fill="url(#fade)"/>
      </svg>
    </div>
    <div>
      <h2 className="d3">Any colour the drawing asks for.</h2>
      <p className="muted" style={{marginTop:"1.2rem",maxWidth:"40ch"}}>55 micron powder coat or 25 micron polyester coil coat over primer. Choose a finish to see it on a U-baffle ceiling.</p>
      <div className="swatches" role="group" aria-label="Finishes">
        {finishes.map(([n,col],k)=><button key={n} className="swatch" aria-pressed={i===k} onClick={()=>setI(k)}>
          <i style={{background:k>5?`repeating-linear-gradient(90deg,${col} 0 6px,${shade(col,.88)} 6px 8px,${col} 8px 13px)`:col}}/>{n}</button>)}
      </div>
      <p className="data">{name}. {note}. Any RAL shade on request.</p>
      <p className="small muted" style={{marginTop:".5rem"}}>Screen colours are approximate. Approve a physical sample.</p>
    </div>
  </div>;
}
