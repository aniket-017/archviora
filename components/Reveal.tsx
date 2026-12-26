"use client";
import {usePathname} from "next/navigation";
import {useEffect} from "react";

/* Marks [data-reveal] elements with .in once they enter the viewport. */
export default function Reveal(){
  const path=usePathname();
  useEffect(()=>{
    const els=document.querySelectorAll("[data-reveal]:not(.in)");
    if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px"});
    els.forEach(e=>io.observe(e));
    return()=>io.disconnect();
  },[path]);
  return null;
}
