"use client";
import {useEffect,useState} from "react";
import {products,categories} from "@/data/products";

const TYPES=["Request a quote","General question","Samples","Technical data or drawings","Dealer or partnership"] as const;
const projectTypes=new Set<string>(["Request a quote","Samples"]);

export default function EnquiryForm(){
 const [msg,setMsg]=useState(""),[ok,setOk]=useState(false),[busy,setBusy]=useState(false),[product,setProduct]=useState(""),[type,setType]=useState<string>("General question");
 useEffect(()=>{const q=new URLSearchParams(location.search),p=q.get("product")??"",t=q.get("type");
  setProduct(p);if(t==="quote"||p)setType("Request a quote");else if(t==="samples")setType("Samples")},[]);
 async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;setBusy(true);setMsg("");setOk(false);
  try{const r=await fetch("/api/enquiry",{method:"POST",body:new FormData(f)});const j=await r.json();setMsg(j.message);setOk(r.ok);if(r.ok){f.reset();setProduct("")}}
  catch{setMsg("Your message was not sent. Email info@archviora.com instead.")}setBusy(false)}
 const I=(name:string,label:string,type="text",req=false)=><label>{label}{req&&" *"}<input name={name} type={type} required={req} maxLength={150} autoComplete={name==="name"?"name":name==="email"?"email":name==="mobile"?"tel":name==="company"?"organization":undefined}/></label>;
 const S=(name:string,label:string,o:readonly string[])=><label>{label}<select name={name}><option value="">Select</option>{o.map(x=><option key={x}>{x}</option>)}</select></label>;
 const project=projectTypes.has(type);
 return <form className="form" onSubmit={send}>
  <fieldset className="wide topics"><legend>What can we help with?</legend>
   {TYPES.map(t=><label key={t} className="topic"><input type="radio" name="type" value={t} checked={type===t} onChange={()=>setType(t)}/><span>{t}</span></label>)}
  </fieldset>
  {I("name","Your name","text",true)}{I("company","Company")}{I("email","Email","email",true)}{I("mobile","Mobile number","tel",true)}
  {project&&<>
   {I("location","Project location")}
   {S("projectType","Project type",["Commercial","IT park","Hospitality","Healthcare","Education","Residential","Industrial","Transport","Other"])}
   {S("category","Product category",categories)}
   <label>Product<select name="product" value={product} onChange={e=>setProduct(e.target.value)}><option value="">Not sure yet</option>{products.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
   {S("material","Material preference",["Aluminium","Galvanized steel","Stainless steel (to be confirmed)","Advise me"])}
   {I("area","Estimated area","number")}{S("unit","Area unit",["sq ft","sq m"])}{I("date","Expected completion","date")}
  </>}
  <label className="wide">{project?"Requirements (profile size, finish, perforation)":"Your message"} *<textarea name="notes" rows={5} maxLength={3000} required/></label>
  {type!=="General question"&&type!=="Dealer or partnership"&&<label className="wide">Drawing or specification (PDF, DWG, JPG, PNG; up to 4 MB)<input type="file" name="file" accept=".pdf,.dwg,.jpg,.jpeg,.png"/></label>}
  <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden/>
  <label className="wide check"><input type="checkbox" name="consent" required/> I agree to be contacted about this enquiry. *</label>
  <button className="btn bronze" disabled={busy}>{busy?"Sending":"Send message"}</button>
  <p role="status" className={`wide form-msg${ok?" ok":""}`}>{msg}</p>
 </form>;
}
