"use client";
import {useMemo,useState} from "react";
import {useRouter} from "next/navigation";
import {Mark} from "@/components/Header";
import type {Enquiry,Status} from "@/lib/enquiries";

const STATUSES:Status[]=["New","Contacted","Quoted","Won","Closed"];
const LABELS:Record<string,string>={type:"Topic",name:"Name",company:"Company",email:"Email",mobile:"Mobile",location:"Project location",projectType:"Project type",category:"Category",product:"Product",material:"Material",area:"Area",unit:"Unit",date:"Expected completion",notes:"Message",page:"Sent from",ip:"IP address"};
const fmt=(iso:string)=>new Date(iso).toLocaleString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"});
const ago=(iso:string)=>{const m=(Date.now()-new Date(iso).getTime())/60000;return m<60?`${Math.max(1,Math.round(m))} min ago`:m<1440?`${Math.round(m/60)} h ago`:`${Math.round(m/1440)} d ago`};
const digits=(s="")=>s.replace(/[^\d]/g,"");

export default function AdminDashboard({initial,productNames}:{initial:Enquiry[];productNames:Record<string,string>}){
  const router=useRouter();
  const [list,setList]=useState(initial),[q,setQ]=useState(""),[status,setStatus]=useState<string>("All"),[type,setType]=useState("All");
  const [openId,setOpenId]=useState<string|null>(null),[note,setNote]=useState(""),[saving,setSaving]=useState(""),[err,setErr]=useState("");
  const types=useMemo(()=>["All",...new Set(list.map(e=>e.fields.type||"General question"))],[list]);
  const counts=useMemo(()=>Object.fromEntries(["All",...STATUSES].map(s=>[s,s==="All"?list.length:list.filter(e=>e.status===s).length])),[list]);
  const shown=list.filter(e=>(status==="All"||e.status===status)&&(type==="All"||(e.fields.type||"General question")===type)
    &&(!q||JSON.stringify(e.fields).toLowerCase().includes(q.toLowerCase())||e.note.toLowerCase().includes(q.toLowerCase())));
  const cur=list.find(e=>e.id===openId)??null;
  const product=(e:Enquiry)=>e.fields.product?(productNames[e.fields.product]??e.fields.product):"";

  async function call(url:string,init:RequestInit){
    const r=await fetch(url,init).catch(()=>null);
    if(r?.status===401){router.refresh();return null}
    if(!r?.ok){setErr(r?((await r.json().catch(()=>({}))).message??"Something went wrong."):"Could not reach the server.");return null}
    setErr("");return r;
  }
  async function patch(id:string,body:Partial<Enquiry>){
    setSaving(id);const r=await call(`/api/admin/enquiries/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    if(r){const e=await r.json();setList(l=>l.map(x=>x.id===id?e:x))}setSaving("");
  }
  async function remove(id:string){
    if(!confirm("Delete this enquiry and its attachment? This cannot be undone."))return;
    if(await call(`/api/admin/enquiries/${id}`,{method:"DELETE"})){setList(l=>l.filter(x=>x.id!==id));setOpenId(null)}
  }
  function open(e:Enquiry){setOpenId(e.id);setNote(e.note)}
  async function logout(){await fetch("/api/admin/logout",{method:"POST"});router.refresh()}

  return <div className="admin-root admin">
    <header className="admin-top">
      <div className="admin-brand"><Mark/><div><b>ARCHVIORA</b><span>Enquiries</span></div></div>
      <div className="admin-actions">
        <button className="btn ghost" onClick={()=>router.refresh()}>Refresh</button>
        <a className="btn ghost" href="/api/admin/export">Export CSV</a>
        <button className="btn" onClick={logout}>Sign out</button>
      </div>
    </header>

    <div className="admin-stats" role="group" aria-label="Filter by status">
      {["All",...STATUSES].map(s=><button key={s} className="stat" aria-pressed={status===s} onClick={()=>setStatus(s)}><b>{counts[s]}</b><span>{s==="All"?"All enquiries":s}</span></button>)}
    </div>

    <div className="admin-tools">
      <input className="search" placeholder="Search name, company, email, product, message" value={q} onChange={e=>setQ(e.target.value)} aria-label="Search enquiries"/>
      <select value={type} onChange={e=>setType(e.target.value)} aria-label="Filter by topic">{types.map(t=><option key={t} value={t}>{t==="All"?"All topics":t}</option>)}</select>
    </div>
    {err&&<p className="admin-err" role="alert">{err}</p>}

    {list.length===0?<div className="admin-empty"><h2>No enquiries yet</h2><p className="muted">Messages sent from the contact form will appear here, newest first.</p></div>
    :shown.length===0?<div className="admin-empty"><p>No enquiries match. Clear the search or choose another filter.</p></div>
    :<div className="admin-table-wrap"><table className="admin-table">
      <thead><tr><th>Received</th><th>Name</th><th>Topic</th><th>Product</th><th>Contact</th><th>Status</th></tr></thead>
      <tbody>{shown.map(e=><tr key={e.id} className={`${e.status==="New"?"is-new ":""}${openId===e.id?"is-open":""}`} onClick={()=>open(e)} tabIndex={0} onKeyDown={k=>{if(k.key==="Enter")open(e)}}>
        <td><b>{ago(e.createdAt)}</b><small>{fmt(e.createdAt)}</small></td>
        <td><b>{e.fields.name}</b><small>{e.fields.company}</small></td>
        <td>{e.fields.type||"General question"}{e.file&&<small>Drawing attached</small>}</td>
        <td>{product(e)||<span className="muted">—</span>}{e.fields.area&&<small>{e.fields.area} {e.fields.unit}</small>}</td>
        <td><small className="nowrap">{e.fields.email}</small><small>{e.fields.mobile}</small></td>
        <td><span className={`pill s-${e.status.toLowerCase()}`}>{e.status}</span></td>
      </tr>)}</tbody>
    </table></div>}

    {cur&&<>
      <div className="admin-scrim" onClick={()=>setOpenId(null)}/>
      <aside className="admin-panel" role="dialog" aria-label={`Enquiry from ${cur.fields.name}`}>
        <div className="panel-head">
          <div><small className="muted">{fmt(cur.createdAt)}{cur.emailed?" · emailed":""}</small><h2>{cur.fields.name}</h2><p className="muted">{cur.fields.company}</p></div>
          <button className="panel-x" onClick={()=>setOpenId(null)} aria-label="Close">×</button>
        </div>
        <div className="panel-quick">
          <a className="btn bronze" href={`mailto:${cur.fields.email}?subject=${encodeURIComponent("Re: your enquiry to ARCHVIORA")}`}>Reply by email</a>
          {cur.fields.mobile&&<a className="btn ghost" href={`tel:${cur.fields.mobile.replace(/\s/g,"")}`}>Call</a>}
          {cur.fields.mobile&&<a className="btn ghost" href={`https://wa.me/${digits(cur.fields.mobile).length===10?"91"+digits(cur.fields.mobile):digits(cur.fields.mobile)}`} target="_blank" rel="noreferrer">WhatsApp</a>}
        </div>
        <label className="admin-field">Status
          <select value={cur.status} onChange={e=>patch(cur.id,{status:e.target.value as Status})} disabled={saving===cur.id}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
        </label>
        <dl className="panel-fields">{Object.entries(LABELS).filter(([k])=>cur.fields[k]).map(([k,l])=><div key={k} className={k==="notes"?"wide":""}><dt>{l}</dt><dd>{k==="product"?product(cur):k==="email"?<a href={`mailto:${cur.fields.email}`}>{cur.fields.email}</a>:cur.fields[k]}</dd></div>)}</dl>
        {cur.file&&<a className="panel-file" href={`/api/admin/file/${cur.id}`}><b>{cur.file.name}</b><span>{cur.file.ext.toUpperCase()}, {(cur.file.size/1024).toFixed(0)} KB. Download</span></a>}
        <label className="admin-field">Internal note<textarea rows={4} value={note} onChange={e=>setNote(e.target.value)} placeholder="Only visible here. For example: sent quote Q-104 on 12 Jan."/></label>
        <div className="panel-foot">
          <button className="btn" onClick={()=>patch(cur.id,{note})} disabled={saving===cur.id||note===cur.note}>{saving===cur.id?"Saving":"Save note"}</button>
          <button className="btn ghost danger" onClick={()=>remove(cur.id)}>Delete</button>
        </div>
      </aside>
    </>}
  </div>;
}
