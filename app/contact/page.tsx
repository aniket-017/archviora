import AreaMap from "@/components/AreaMap";
import EnquiryForm from "@/components/EnquiryForm";
import PageHead from "@/components/PageHead";
export const metadata={title:"Request a quote",description:"Send a project enquiry to ARCHVIORA in Pune."};
export default function Page(){return <><PageHead title="Request a quote" lede="Tell us about the project and attach a drawing if you have one. We reply by email."/>
<div className="wrap section split contact">
 <EnquiryForm/>
 <aside><h3>ARCHVIORA Architectural Systems</h3><p className="muted" style={{margin:".6rem 0 1rem"}}>Viman Nagar, Pune, Maharashtra, India</p><p><a className="link" href="mailto:info@archviora.com">info@archviora.com</a></p><div style={{marginTop:"2rem"}}><AreaMap/></div></aside>
</div></>}
