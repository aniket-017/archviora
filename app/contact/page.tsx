import Link from "next/link";
import AreaMap from "@/components/AreaMap";
import EnquiryForm from "@/components/EnquiryForm";
import PageHead from "@/components/PageHead";
import {PHONE,PHONE_TEL} from "@/data/contact";
export const metadata={title:"Contact us",description:"Contact ARCHVIORA in Viman Nagar, Pune, for quotes, samples and technical questions on metal ceilings, cladding and sun louvers."};

export default function Page(){
  const wa=process.env.NEXT_PUBLIC_WHATSAPP;
  return <>
  <PageHead title="Contact us" lede={`A quote for a project, samples for a drawing review, or a question about a system. Send it here, call us on ${PHONE}, or write to us directly.`}/>
  <section className="reach" aria-label="Ways to reach us">
    <a className="reach-card" href="mailto:info@archviora.com"><span>Email</span><b>info@archviora.com</b><small>For quotes, samples and technical questions</small></a>
    <a className="reach-card" href={`tel:${PHONE_TEL}`}><span>Phone</span><b>{PHONE}</b><small>Call to discuss a project or a site visit</small></a>
    {wa&&<a className="reach-card" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer"><span>WhatsApp</span><b>Message us</b><small>Share photos or drawings from site</small></a>}
    <a className="reach-card" href="https://www.google.com/maps?q=Viman+Nagar,Pune" target="_blank" rel="noreferrer"><span>Studio</span><b>Viman Nagar, Pune</b><small>Maharashtra, India. Open in Google Maps</small></a>
    <a className="reach-card" href="/downloads/archviora-catalogue.pdf" download><span>Catalogue</span><b>Product catalogue</b><small>All systems, finishes and profiles (PDF)</small></a>
  </section>
  <div className="wrap section split contact">
    <div><h2 className="d3" style={{marginBottom:"2rem"}}>Send a message</h2><EnquiryForm/></div>
    <aside>
      <h3>What helps us quote quickly</h3>
      <ol className="checklist">
        <li>Plans or a reflected ceiling plan, as PDF or DWG</li>
        <li>Approximate area and project location</li>
        <li>The look you want: profile, spacing or a reference image</li>
        <li>Finish or RAL colour, if chosen</li>
        <li>When you need it on site</li>
      </ol>
      <p className="small muted" style={{marginTop:"1.5rem"}}>Not sure which system fits? Choose "General question" and describe the space. You can also <Link href="/products">browse the range</Link> first.</p>
    </aside>
  </div>
  <section className="map-band" aria-label="Map of Viman Nagar, Pune"><AreaMap/></section>
  </>;
}
