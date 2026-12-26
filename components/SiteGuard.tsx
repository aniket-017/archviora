"use client";
import {useEffect,useState} from "react";
export const consent=()=>document.cookie.match(/(?:^|; )cookie_consent=(\w+)/)?.[1];
export default function SiteGuard(){
 const [show,setShow]=useState(false);
 useEffect(()=>{setShow(!consent());
  const block=(e:Event)=>{if(!(e.target as Element).closest?.("input,textarea"))e.preventDefault()};
  document.addEventListener("contextmenu",block);document.addEventListener("dragstart",block);
  return()=>{document.removeEventListener("contextmenu",block);document.removeEventListener("dragstart",block)}},[]);
 const choose=(v:string)=>{document.cookie=`cookie_consent=${v}; Max-Age=15552000; Path=/; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;setShow(false);dispatchEvent(new Event("consent"))};
 if(!show)return null;
 return <div className="cookie" role="region" aria-label="Cookie choices"><p>We use a cookie to remember your choice. If you accept, the contact page also loads Google Maps, which may set Google cookies. <a href="/privacy"><u>Privacy policy</u></a></p><button className="btn ghost" onClick={()=>choose("accepted")}>Accept</button><button className="btn ghost" onClick={()=>choose("declined")}>Decline</button></div>;
}
