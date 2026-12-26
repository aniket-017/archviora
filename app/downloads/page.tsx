import PageHead from "@/components/PageHead";
export const metadata={title:"Downloads",description:"Download the ARCHVIORA product catalogue."};
export default function Page(){return <><PageHead title="Downloads"/><div className="wrap section">
<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"2rem",flexWrap:"wrap",padding:"2rem 0",borderBlock:"1px solid var(--rule)"}}><div><h2 className="d3">Product catalogue</h2><p className="muted" style={{marginTop:".5rem"}}>All systems with indicative specifications. PDF.</p></div><a className="btn" href="/downloads/archviora-catalogue.pdf" download>Download catalogue</a></div>
<p className="muted" style={{marginTop:"2rem",maxWidth:"60ch"}}>Datasheets, DWG, DXF and BIM files are not published yet. Ask for the ones you need with your enquiry.</p></div></>}
