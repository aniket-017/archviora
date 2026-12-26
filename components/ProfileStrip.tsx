"use client";
import Link from "next/link";
import {useState} from "react";
import Profile,{PROFILES} from "./Profile";
import {products} from "@/data/products";
import type {ProfileKey} from "@/data/products";

const keys:Exclude<ProfileKey,"plain"|"tile">[]=["c84","r84","r184","u50","f150","s300","box50","h3","cell"];
const info:Record<string,{slug:string;mat:string;len:string;use:string}>={
  c84:{slug:"c-series-linear-ceiling",mat:"GS 0.5 / Al 0.65 mm",len:"Up to 5 m",use:"Offices, corridors, retail"},
  r84:{slug:"r-series-linear-ceiling",mat:"GS 0.4–0.5 / Al 0.5–0.7 mm",len:"Up to 4 m",use:"Transport, retail, interiors"},
  r184:{slug:"r-series-exterior",mat:"GS 0.5 / Al 0.71 mm",len:"Up to 5 m",use:"Elevations, duct cladding"},
  u50:{slug:"u-baffle-ceiling",mat:"GS 0.45–0.5 / Al 0.65 mm",len:"Up to 3–4 m",use:"Offices, hotels, auditoriums"},
  f150:{slug:"f-series-interlocking-ceiling",mat:"GS 0.5 / Al 0.65 mm",len:"Up to 5 m",use:"Canopies, toll plazas, wall lining"},
  s300:{slug:"s-series-linear-planks",mat:"GS 0.4–0.5 / Al 0.5–0.7 mm",len:"Up to 2.4 m",use:"Lobbies, corridors, workspaces"},
  box50:{slug:"u-exterior-louvers",mat:"GS 0.5 / Al 0.65 mm",len:"Up to 3–4 m",use:"Façade screens, service areas"},
  h3:{slug:"sun-louvers",mat:"GS 0.5 / Al 0.65 mm",len:"Up to 5 m",use:"Glazed façades, brise-soleil"},
  cell:{slug:"open-cell-ceiling",mat:"GS 0.4–0.5 / Al 0.5–0.6 mm",len:"600 × 600 or 600 × 1200 modules",use:"Airports, malls, exhibitions"},
};

export default function ProfileStrip(){
  const [sel,setSel]=useState<typeof keys[number]>("r84");
  const p=PROFILES[sel],i=info[sel],prod=products.find(x=>x.slug===i.slug)!;
  return <>
    <div className="strip draw" data-reveal role="group" aria-label="Profiles at a common scale">
      {keys.map(k=><button key={k} className="pf" aria-pressed={sel===k} onClick={()=>setSel(k)}>
        <Profile k={k} scale={1.05}/><b>{PROFILES[k].label}</b>
      </button>)}
    </div>
    <div className="pf-detail" aria-live="polite">
      <div><h3>{p.label}</h3><p className="muted small" style={{marginTop:".4rem"}}>Shown at the same scale as its neighbours.</p></div>
      <dl>
        <div><dt>Section (mm)</dt><dd>{p.dims}</dd></div>
        <div><dt>Spacing</dt><dd>{p.module}</dd></div>
        <div><dt>Material</dt><dd>{i.mat}</dd></div>
        <div><dt>Length</dt><dd>{i.len}</dd></div>
        <div><dt>Typical use</dt><dd>{i.use}</dd></div>
        <div><dt>System</dt><dd><Link className="link" href={`/products/${prod.slug}`}>{prod.name}</Link></dd></div>
      </dl>
    </div>
  </>;
}
