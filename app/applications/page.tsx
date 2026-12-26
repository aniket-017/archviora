import Link from "next/link";
import PageHead from "@/components/PageHead";
import {products,img} from "@/data/products";
export const metadata={title:"Applications",description:"Recommended metal systems by building type."};
const rows:[string,string[],string][]=[
 ["Airports",["r-series-linear-ceiling","open-cell-ceiling"],"Long, uninterrupted lines that guide people through big volumes, with access to services above."],
 ["Metro and railway stations",["c-series-linear-ceiling","r-series-linear-ceiling"],"Closed or open linear ceilings that stay clean and are simple to demount."],
 ["Corporate offices and IT parks",["u-baffle-ceiling","clip-in-metal-tiles"],"Baffles add rhythm and acoustic depth; concealed tiles keep reception areas calm."],
 ["Hotels and resorts",["s-series-linear-planks","u-baffle-ceiling"],"Wide planks and wood-grain finishes bring warmth without timber maintenance."],
 ["Hospitals and education",["lay-in-metal-tiles","pvc-gypsum-tiles"],"Washable, accessible tiles in a standard T-grid."],
 ["Shopping malls and exhibition centres",["open-cell-ceiling","u-baffle-ceiling"],"Open grids hide services while keeping lighting and sprinklers working."],
 ["Fuel canopies and toll plazas",["f-series-interlocking-ceiling"],"Flush interlocking panels that take weather and wash down easily."],
 ["Commercial façades",["u-exterior-louvers","sun-louvers"],"Screening, shade and identity for glazed elevations."],
 ["Residential towers",["r-series-exterior","sun-louvers"],"Ventilated round-edge cladding and sun control for balconies and ducts."],
 ["Industrial facilities",["linear-metal-cladding","cell-cladding"],"Durable cladding and cell screens for elevations and plant areas."],
];
const get=(s:string)=>products.find(p=>p.slug===s)!;
export default function Page(){return <><PageHead title="Systems by building type" lede="A starting point for selection. Images are illustrative and do not show completed ARCHVIORA work."/>
<div className="wrap section">{rows.map(([t,slugs,txt])=>{const lead=get(slugs[0]);return <div key={t} className="split" style={{padding:"2.5rem 0",borderBottom:"1px solid var(--rule)",alignItems:"center"}}>
 <div><h2 className="d3">{t}</h2><p className="muted" style={{margin:"1rem 0 1.4rem",maxWidth:"44ch"}}>{txt}</p><p>{slugs.map((s,i)=><span key={s}>{i>0&&", "}<Link className="link" href={`/products/${s}`}>{get(s).name}</Link></span>)}</p></div>
 <Link href={`/products/${lead.slug}`} className="tile"><figure style={{margin:0}}>{lead.img?<img src={img(lead.img)} alt="" loading="lazy"/>:<div className="ph"/>}</figure></Link>
</div>})}</div></>}
