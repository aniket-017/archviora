import Link from "next/link";
import {notFound} from "next/navigation";
import Profile,{PROFILES} from "@/components/Profile";
import {products,categories,spec,disclaimer,img} from "@/data/products";

type P={params:Promise<{slug:string}>};
export const generateStaticParams=()=>products.map(p=>({slug:p.slug}));
const find=async(x:P)=>{const {slug}=await x.params;return products.find(p=>p.slug===slug)};
export async function generateMetadata(x:P){const p=await find(x);return p?{title:p.name,description:`${p.name}: ${p.variants}. Indicative specifications and enquiry.`,alternates:{canonical:`/products/${p.slug}`},openGraph:{images:p.img?[img(p.img)!]:undefined}}:{}}

export default async function Page(x:P){
  const p=await find(x);if(!p)notFound();
  const ld=[{"@context":"https://schema.org","@type":"Product",name:p.name,brand:{"@type":"Brand",name:"ARCHVIORA"},category:categories[p.cat]},{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Products",item:"https://www.archviora.com/products"},{"@type":"ListItem",position:2,name:p.name}]}];
  const related=products.filter(r=>r.slug!==p.slug&&r.cat===p.cat).concat(products.filter(r=>r.cat===5&&p.cat!==5)).slice(0,3);
  const prof=p.profile&&p.profile!=="plain"?PROFILES[p.profile]:null;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
    <section className="p-hero">
      <figure>{p.img?<img src={img(p.img)} alt={`${p.name}, illustrative application`}/>:<div className="ph"/>}<figcaption>Illustrative image</figcaption></figure>
      <div className="copy">
        <p className="crumbs"><Link href="/products">Products</Link> / <Link href={`/products?category=${p.cat}`}>{categories[p.cat]}</Link></p>
        <h1>{p.name}</h1>
        <p className="lede muted">For {p.uses.toLowerCase()}. Profile, spacing and finish are selected with you to suit the drawing and exposure.</p>
        <p className="data">{p.variants}</p>
        <div style={{display:"flex",gap:".75rem",flexWrap:"wrap"}}><Link className="btn bronze" href={`/contact?product=${p.slug}`}>Request a quote</Link><a className="btn ghost" href="#spec">Specification</a></div>
      </div>
    </section>

    <section className="section wrap split" id="spec">
      <div>
        <h2 style={{marginBottom:"1.5rem"}}>Section</h2>
        <div className="section-drawing draw" data-reveal>{prof?<Profile k={p.profile!} scale={p.profile==="s300"?1.7:3.2}/>:<p className="muted">Profile drawn per project.</p>}</div>
        <p className="small muted" style={{marginTop:".8rem"}}>{prof?`${prof.label}, ${prof.dims} mm. ${prof.module}. `:""}Indicative section, not a fabrication drawing.</p>
        <h3 style={{margin:"2.5rem 0 .6rem"}}>Mounting</h3><p className="muted">{p.mount}.</p>
        <h3 style={{margin:"2rem 0 .6rem"}}>Care</h3><p className="muted">Clean with a soft cloth, mild neutral detergent and water. Avoid abrasives and solvents.</p>
      </div>
      <div>
        <h2 style={{marginBottom:"1.5rem"}}>Specification</h2>
        <table className="specs"><tbody>{spec(p).map(([k,v])=><tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
        <p className="small muted" style={{marginTop:"1rem"}}>{disclaimer} Technical datasheet not yet published.</p>
      </div>
    </section>

    {related.length>0&&<section className="mill section wrap">
      <h2 style={{marginBottom:"2.5rem"}}>Related systems</h2>
      <div className="tiles">{related.map(r=><Link key={r.slug} href={`/products/${r.slug}`} className="tile"><figure>{r.img?<img src={img(r.img)} alt="" loading="lazy"/>:<div className="ph"/>}</figure><h3>{r.name}</h3><p>{r.variants}</p></Link>)}</div>
    </section>}
  </>;
}
