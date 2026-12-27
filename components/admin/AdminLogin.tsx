"use client";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Mark} from "@/components/Header";

export default function AdminLogin(){
  const [msg,setMsg]=useState(""),[busy,setBusy]=useState(false);const router=useRouter();
  async function go(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setMsg("");
    const password=String(new FormData(e.currentTarget).get("password")??"");
    const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})}).catch(()=>null);
    if(r?.ok){router.refresh();return}
    setMsg(r?(await r.json()).message:"Could not reach the server. Try again.");setBusy(false)}
  return <div className="admin-root admin-center">
    <form className="admin-card" onSubmit={go}>
      <div className="admin-brand"><Mark/><div><b>ARCHVIORA</b><span>Enquiries admin</span></div></div>
      <label className="admin-field">Password<input name="password" type="password" autoComplete="current-password" required autoFocus/></label>
      <button className="btn bronze" disabled={busy}>{busy?"Signing in":"Sign in"}</button>
      {msg&&<p className="admin-err" role="alert">{msg}</p>}
    </form>
  </div>;
}
