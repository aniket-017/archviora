"use client";
import {useRef,useState} from "react";
const items:[string,string][]=[["facade","Façades"],["sun","Sun control"],["ulouver","Façades"],["atrium","Ceilings"],["concourse","Ceilings"],["baffle","Ceilings"],["cell","Façades"],["planks","Ceilings"],["rcladding","Façades"],["perforated","Feature walls"],["opencell","Ceilings"],["finishes","Finishes"],["clipin","Ceilings"],["plantscreen","Façades"],["canopy","Ceilings"],["metro","Ceilings"]];
export default function Gallery(){
  const [f,setF]=useState("All"),[cur,setCur]=useState(items[0]);const d=useRef<HTMLDialogElement>(null);
  return <>
    <div className="filters" role="group" aria-label="Filter">{["All",...new Set(items.map(i=>i[1]))].map(c=><button key={c} className="chip" aria-pressed={f===c} onClick={()=>setF(c)}>{c}</button>)}</div>
    <div className="gal">{items.filter(i=>f==="All"||i[1]===f).map(it=><button key={it[0]} onClick={()=>{setCur(it);d.current?.showModal()}} aria-label={`Enlarge: ${it[1]}`}><img src={`/media/${it[0]}.webp`} alt={`${it[1]}, illustrative`} loading="lazy"/><span>{it[1]}</span></button>)}</div>
    <dialog ref={d} className="lightbox" onClick={()=>d.current?.close()}><img src={`/media/${cur[0]}.webp`} alt={`${cur[1]}, enlarged`}/><button className="btn ghost" style={{color:"#fff"}}>Close</button></dialog>
  </>;
}
