"use client";
import {useEffect,useState} from "react";
import {products,categories} from "@/data/products";
export default function EnquiryForm(){
 const [msg,setMsg]=useState(""),[busy,setBusy]=useState(false),[product,setProduct]=useState("");
 useEffect(()=>setProduct(new URLSearchParams(location.search).get("product")??""),[]);
 async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;setBusy(true);setMsg("");
  try{const r=await fetch("/api/enquiry",{method:"POST",body:new FormData(f)});const j=await r.json();setMsg(j.message);if(r.ok)f.reset()}
  catch{setMsg("Your enquiry was not sent. Email info@archviora.com instead.")}setBusy(false)}
 const I=(name:string,label:string,type="text",req=false)=><label>{label}{req&&" *"}<input name={name} type={type} required={req} maxLength={150}/></label>;
 const S=(name:string,label:string,o:readonly string[])=><label>{label}<select name={name}><option value="">Select</option>{o.map(x=><option key={x}>{x}</option>)}</select></label>;
 return <form className="form" onSubmit={send}>
  {I("name","Your name","text",true)}{I("company","Company")}{I("email","Email","email",true)}{I("mobile","Mobile number","tel",true)}{I("location","Project location")}
  {S("projectType","Project type",["Commercial","IT park","Hospitality","Healthcare","Education","Residential","Industrial","Transport","Other"])}
  {S("category","Product category",categories)}
  <label>Product<select name="product" value={product} onChange={e=>setProduct(e.target.value)}><option value="">Not sure yet</option>{products.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
  {S("material","Material preference",["Aluminium","Galvanized steel","Stainless steel (to be confirmed)","Advise me"])}
  {I("area","Estimated area","number")}{S("unit","Area unit",["sq ft","sq m"])}{I("date","Expected completion","date")}
  <label className="wide">Requirements (profile size, finish, perforation)<textarea name="notes" rows={4} maxLength={3000}/></label>
  <label className="wide">Drawing or specification (PDF, DWG, JPG, PNG; up to 4 MB)<input type="file" name="file" accept=".pdf,.dwg,.jpg,.jpeg,.png"/></label>
  <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden/>
  <label className="wide check"><input type="checkbox" name="consent" required/> I agree to be contacted about this enquiry. *</label>
  <button className="btn bronze" disabled={busy}>{busy?"Sending":"Send enquiry"}</button><p role="status" className="wide">{msg}</p>
 </form>;
}
