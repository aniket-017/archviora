import Link from "next/link";
import Hero from "@/components/Hero";
import RangeIndex from "@/components/RangeIndex";
import ProfileStrip from "@/components/ProfileStrip";
import FinishSelector from "@/components/FinishSelector";
import LazyVideo from "@/components/LazyVideo";
import {products} from "@/data/products";

const apps:[string,string,string][]=[
  ["Airports","concourse","r-series-linear-ceiling"],["Metro and rail","metro","c-series-linear-ceiling"],["Offices and IT parks","baffle","u-baffle-ceiling"],
  ["Hotels","planks","s-series-linear-planks"],["Hospitals","layin","lay-in-metal-tiles"],["Fuel canopies and toll plazas","canopy","f-series-interlocking-ceiling"],
  ["Commercial façades","ulouver","u-exterior-louvers"],["Residential towers","rcladding","r-series-exterior"],["Industrial buildings","linearcladding","linear-metal-cladding"],
];
const name=(slug:string)=>products.find(p=>p.slug===slug)!.name;

export default function Home(){return <>
  <Hero/>

  <section className="dark section wrap" aria-labelledby="intro">
    <h2 id="intro" className="d2" style={{maxWidth:"18ch"}}>We start from your drawing: module, joint, finish, then fixing.</h2>
    <p className="lede muted" style={{marginTop:"2rem"}}>ARCHVIORA supplies architectural metal systems for interiors and elevations, and works with architects, interior designers, builders and contractors to choose and detail them.</p>
    <div className="facts">
      <div><b>0.4 to 0.7 mm</b><span className="muted">Aluminium alloys and galvanized steel, chosen for exposure and span.</span></div>
      <div><b>Up to 5 m</b><span className="muted">Panel lengths on selected linear and cladding profiles.</span></div>
      <div><b>Any RAL</b><span className="muted">Powder or coil coated, with metallic and wood-grain effects.</span></div>
    </div>
  </section>

  <section className="section wrap" aria-labelledby="range">
    <div className="range-head"><h2 id="range" className="d2">The range</h2><Link className="link" href="/products">Filter and compare all {products.length} systems</Link></div>
    <RangeIndex/>
  </section>

  <section className="mill section wrap" aria-labelledby="profiles">
    <div className="profiles-head">
      <h2 id="profiles" className="d3" style={{maxWidth:"16ch"}}>Profiles, drawn to the same scale.</h2>
      <p className="muted" style={{maxWidth:"46ch"}}>The width and depth of a profile set the rhythm of a ceiling or façade. Compare the sections side by side, then choose one to see its spacing, material and length.</p>
    </div>
    <ProfileStrip/>
  </section>

  <section className="band" aria-label="R-series linear ceiling in an airport concourse">
    <img src="/media/concourse-poster.webp" alt="" loading="lazy"/><LazyVideo src="/media/concourse.mp4" poster="/media/concourse-poster.webp"/>
    <div className="cap">
      <h2 className="d3" style={{maxWidth:"14ch"}}>Long spans, quiet lines.</h2>
      <p>84 mm round-edge panels on a 100 mm module, a common choice for transport interiors. <Link href="/products/r-series-linear-ceiling">See the R-series</Link></p>
    </div>
  </section>

  <section className="dark section wrap" aria-label="Finishes"><FinishSelector/></section>

  <section className="section" aria-labelledby="apps">
    <div className="wrap range-head"><h2 id="apps" className="d2">Where they go</h2><Link className="link" href="/applications">Systems by building type</Link></div>
    <div className="apps">{apps.map(([t,im,slug])=><Link key={t} href={`/products/${slug}`} className="app"><img src={`/media/${im}.webp`} alt="" loading="lazy"/><div><b>{t}</b><span>{name(slug)}</span></div></Link>)}</div>
  </section>

  <section className="mill section wrap" aria-labelledby="how">
    <h2 id="how" className="d2" style={{maxWidth:"14ch"}}>How a project runs</h2>
    <ol className="steps">
      <li><h3>Share the drawing</h3><p>Send plans, sections or a sketch with the area, location and the look you want.</p></li>
      <li><h3>Select the system</h3><p>We propose profiles, spacing, gauge and finish to suit the space, exposure and budget.</p></li>
      <li><h3>Approve samples</h3><p>Specifications, finish samples and shop drawings are agreed in writing before production.</p></li>
      <li><h3>Supply and install</h3><p>Panels, carriers and suspension arrive as one system, with installation guidance for site.</p></li>
    </ol>
  </section>

  <section className="cta section">
    <div className="wrap">
      <h2 className="d2">Send us the drawing. We will come back with a system.</h2>
      <div><p style={{marginBottom:"1.5rem",color:"#C9D3DA"}}>PDF, DWG or a photo of a sketch is enough to start. Or call <a href="tel:+919545220504">+91-9545220504</a>, or write to <a href="mailto:info@archviora.com">info@archviora.com</a>.</p>
      <Link className="btn bronze" href="/contact?type=quote">Request a quote</Link></div>
    </div>
  </section>
</>}
