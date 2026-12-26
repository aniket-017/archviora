"use client";
import {useEffect,useState} from "react";
import {consent} from "./SiteGuard";
export default function AreaMap(){
 const [ok,setOk]=useState(false);
 useEffect(()=>{const f=()=>setOk(consent()==="accepted");f();addEventListener("consent",f);return()=>removeEventListener("consent",f)},[]);
 return ok?<iframe style={{border:0,filter:"grayscale(1)"}} title="Map of Viman Nagar, Pune" src="https://www.google.com/maps?q=Viman+Nagar,Pune&output=embed" width="100%" height="360" loading="lazy"/>:<p><a href="https://www.google.com/maps?q=Viman+Nagar,Pune" target="_blank" rel="noreferrer"><u>Open Viman Nagar in Google Maps</u></a></p>;
}
