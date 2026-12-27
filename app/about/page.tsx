import Link from "next/link";
import PageHead from "@/components/PageHead";
export const metadata={title:"About ARCHVIORA",description:"Our approach to architectural metal systems."};
export default function Page(){return <>
<PageHead title="Ceilings and façades deserve the same care as the architecture." lede="ARCHVIORA Architectural Systems is a Pune-based business for architectural metal ceilings, cladding and sun louvers."/>
<figure style={{margin:0}}><img src="/media/finishes.webp" alt="Edges of aluminium profiles in several finishes" className="about-img"/></figure>
<div className="wrap section split">
 <div><h2 className="d3">What we do</h2></div>
 <div className="prose"><p>We help architects, interior designers, builders, contractors and industrial clients choose, detail and specify metal systems that suit the space, the climate and the way the building will be maintained.</p><p>We start with the drawing: module, joints, services and light. New profiles and patterns are developed through consultation and samples.</p></div>
 <div><h2 className="d3">How we work</h2></div>
 <div className="prose"><p>Specifications, samples and drawings are agreed in writing before manufacture. Sizes, spacing, perforation and colour are discussed per project.</p><p>We prefer durable, repairable and recyclable metals and consider solar shading early. Performance claims need project-specific data, and we say so when a figure is not yet confirmed.</p><p><Link className="btn" href="/contact?type=quote">Start a project</Link></p></div>
</div></>}
