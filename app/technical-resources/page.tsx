import Link from "next/link";
import PageHead from "@/components/PageHead";
import Profile from "@/components/Profile";
import {products,disclaimer} from "@/data/products";
export const metadata={title:"Technical resources",description:"Materials, finishes, dimensions, installation and maintenance for ARCHVIORA systems."};
const sw:[string,string][]=[["White","#f4f4f0"],["Black","#1e2124"],["Graphite grey","#474b4e"],["Silver","#c5c8ca"],["Bronze","#8c6a43"],["Champagne","#d9c6a0"],["Copper","#b56b45"],["Natural oak","#c29a66"],["Walnut","#5d4030"],["Teak","#9a6a38"]];
const faq:[string,string][]=[["Are these specifications final?","No. They are indicative until confirmed for your project in a written quotation and approved drawings."],["Can you supply custom RAL colours?","Ask with the RAL code. Availability and minimum quantity are confirmed per enquiry."],["Are CAD or BIM files available?","Not yet published. Ask for them with your enquiry."],["Aluminium or galvanized steel?","Aluminium is lighter and resists corrosion, so it suits exteriors and humid interiors. Galvanized steel is stiffer and more economical, with the coating chosen for exposure."]];
export default function Page(){return <><PageHead title="Technical resources" lede="Materials, finishes, dimensions, installation and care. Use this page to shortlist; we confirm every figure for your project."/>
<section className="wrap section split">
 <div><h2 className="d3">Materials</h2></div>
 <div className="prose"><p>Aluminium alloys (AA 8011, AA 3003, AA 3105 as referenced) for low weight and corrosion resistance. Galvanized steel for rigidity and economy. Stainless steel is subject to confirmation.</p><p>Exposed faces are finished with 55 micron powder coating or 25 micron polyester coil coating over primer, with primer on the rear. Exterior profiles use exterior-grade powder on both faces.</p></div>
</section>
<section className="mill section wrap">
 <h2 className="d3" style={{marginBottom:"2rem"}}>Finishes</h2>
 <div className="sw">{sw.map(([n,c])=><span key={n}><i style={{background:c}}/>{n}</span>)}</div>
 <p className="small muted" style={{marginTop:"1.5rem"}}>Indicative colours only. Approve a physical sample.</p>
</section>
<section className="wrap section">
 <h2 className="d3" style={{marginBottom:"2rem"}}>Dimensions at a glance</h2>
 <div className="scroll"><table className="specs dims"><thead><tr><th>System</th><th>Section</th><th>Dimensions (mm)</th><th>Thickness (mm)</th><th>Length</th></tr></thead><tbody>{products.map(p=><tr key={p.slug}><th><Link className="link" href={`/products/${p.slug}`}>{p.name}</Link></th><td data-l="Section">{p.profile&&p.profile!=="plain"?<Profile k={p.profile} dims={false} scale={p.profile==="s300"?.25:.5}/>:"—"}</td><td data-l="Dimensions (mm)">{p.size}</td><td data-l="Thickness (mm)">{p.thickness}</td><td data-l="Length">{p.length}</td></tr>)}</tbody></table></div>
 <p className="small muted" style={{marginTop:"1rem"}}>{disclaimer}</p>
</section>
<section className="dark section wrap split">
 <div><h2 className="d3">Installation</h2><ol className="prose muted" style={{listStyle:"decimal",paddingLeft:"1.2rem",marginTop:"1.5rem"}}><li>Verify site levels and services against approved drawings.</li><li>Set out and fix hangers or brackets to sound structure.</li><li>Level carriers or grid.</li><li>Fit panels wearing clean gloves.</li></ol><p className="muted" style={{marginTop:"1rem"}}>Exterior systems need structural and wind-load design.</p></div>
 <div><h2 className="d3">Care</h2><p className="muted" style={{marginTop:"1.5rem",maxWidth:"44ch"}}>Dust with a soft cloth. Wash with mild neutral detergent and water; avoid abrasives and solvents. Inspect exterior fixings periodically.</p></div>
</section>
<section className="wrap section"><h2 className="d3" style={{marginBottom:"1.5rem"}}>Questions</h2>{faq.map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
</>}
