"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useState} from "react";
import {PHONE,PHONE_TEL} from "@/data/contact";

const nav:[string,string][]=[["/products","Products"],["/applications","Applications"],["/technical-resources","Technical"],["/projects","Inspiration"],["/about","About"],["/contact","Contact"]];

export function Mark(){return <svg viewBox="0 0 72 64" aria-hidden><path d="M6 60 L34 6 L62 60 M18 38 H50 M44 60 L58 33" fill="none" stroke="#B68B4B" strokeWidth="4.4"/></svg>}

export default function Header(){
  const path=usePathname(),home=path==="/";
  const [y,setY]=useState(0),[vh,setVh]=useState(900);
  const [open,setOpen]=useState(false);
  useEffect(()=>{const f=()=>{setY(scrollY);setVh(innerHeight)};f();addEventListener("scroll",f,{passive:true});addEventListener("resize",f);return()=>{removeEventListener("scroll",f);removeEventListener("resize",f)}},[]);
  useEffect(()=>setOpen(false),[path]);
  useEffect(()=>{document.body.classList.toggle("menu-open",open);const k=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false)};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[open]);
  const over=home&&y<vh*.88,solid=!over&&!open&&y>40;
  return <><header className={`site-head${over?" over":""}${solid?" solid":""}${open?" open":""}`}>
    <Link href="/" className="logo" aria-label="ARCHVIORA Architectural Systems, home"><Mark/><div><b>ARCHVIORA</b><span>Architectural systems</span></div></Link>
    <nav className="nav" aria-label="Main">
      {nav.map(([h,t])=><Link key={h} href={h} aria-current={path.startsWith(h)?"page":undefined}>{t}</Link>)}
      <Link className="btn" href="/contact?type=quote">Request a quote</Link>
    </nav>
    <button className="menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}><i/><i/><i/></button>
  </header>
  {open&&<nav id="mobile-menu" className="menu-panel" aria-label="Mobile">{[["/","Home"] as [string,string],...nav,["/downloads","Downloads"],["/contact?type=quote","Request a quote"]].map(([h,t])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{t}</Link>)}<a className="menu-phone" href={`tel:${PHONE_TEL}`}>{PHONE}</a></nav>}
  </>;
}
