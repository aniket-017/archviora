import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import Link from "next/link";
import type {Metadata,Viewport} from "next";
import Header,{Mark} from "@/components/Header";
import Reveal from "@/components/Reveal";
import SiteGuard from "@/components/SiteGuard";
import {categories} from "@/data/products";
import {PHONE,PHONE_TEL} from "@/data/contact";

export const metadata:Metadata={
  metadataBase:new URL("https://www.archviora.com"),
  title:{default:"Metal ceilings, cladding and sun louvers, Pune | ARCHVIORA",template:"%s | ARCHVIORA"},
  description:"Linear ceilings, baffles, metal tiles, façade cladding and sun louvers in aluminium and galvanized steel, for architects and contractors. Based in Pune.",
  icons:{icon:"/brand/favicon.svg"},
  openGraph:{siteName:"ARCHVIORA Architectural Systems",images:["/media/facade.webp"],type:"website"},
};
export const viewport:Viewport={themeColor:"#1F2427"};

const links:[string,string][]=[["/products","Products"],["/applications","Applications"],["/technical-resources","Technical resources"],["/projects","Inspiration"],["/downloads","Downloads"],["/about","About"],["/contact","Contact us"]];

export default function Layout({children}:{children:React.ReactNode}){
  const wa=process.env.NEXT_PUBLIC_WHATSAPP;
  return <html lang="en"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Organization",name:"ARCHVIORA Architectural Systems",url:"https://www.archviora.com",email:"info@archviora.com",telephone:PHONE_TEL,address:{"@type":"PostalAddress",addressLocality:"Viman Nagar, Pune",addressRegion:"Maharashtra",addressCountry:"IN"}})}}/>
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main id="main">{children}</main>
    <footer className="site-foot">
      <div className="foot-grid">
        <div>
          <Link href="/" className="logo" style={{color:"#F4F5F3",marginBottom:"1.2rem"}}><Mark/><div><b>ARCHVIORA</b><span>Architectural systems</span></div></Link>
          <p style={{maxWidth:"34ch"}}>Metal ceilings, cladding and sun louvers.<br/>Viman Nagar, Pune, Maharashtra, India</p>
          <p style={{marginTop:".8rem"}}><a className="link" href={`tel:${PHONE_TEL}`}>{PHONE}</a></p>
          <p style={{marginTop:".5rem"}}><a className="link" href="mailto:info@archviora.com">info@archviora.com</a></p>
        </div>
        <div><h4>Company</h4>{links.map(([h,t])=><Link key={h} href={h}>{t}</Link>)}</div>
        <div><h4>Systems</h4>{categories.map((c,i)=><Link key={c} href={`/products?category=${i}`}>{c}</Link>)}</div>
        <div><h4>Legal</h4><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms and conditions</Link></div>
      </div>
      <div className="foot-word" aria-hidden>ARCHVIORA</div>
      <div className="foot-base"><span>© {new Date().getFullYear()} ARCHVIORA Architectural Systems</span><span>Specifications are indicative until confirmed for your project.</span></div>
    </footer>
    <Reveal/><SiteGuard/>
    {wa&&<a className="wa btn bronze" href={`https://wa.me/${wa}`}>WhatsApp</a>}
  </body></html>;
}
