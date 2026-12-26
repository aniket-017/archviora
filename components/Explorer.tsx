"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {products,categories,spec,img} from "@/data/products";

export default function Explorer(){
  const [cat,setCat]=useState(-1),[q,setQ]=useState(""),[sel,setSel]=useState<string[]>([]),[show,setShow]=useState(false);
  useEffect(()=>{const c=new URLSearchParams(location.search).get("category");if(c)setCat(+c)},[]);
  const list=products.filter(p=>(cat<0||p.cat===cat)&&JSON.stringify(p).toLowerCase().includes(q.toLowerCase()));
  const cmp=products.filter(p=>sel.includes(p.slug));
  return <>
    <div className="filters" role="group" aria-label="Filter by category">
      <button className="chip" aria-pressed={cat<0} onClick={()=>setCat(-1)}>All</button>
      {categories.map((c,i)=><button key={c} className="chip" aria-pressed={cat===i} onClick={()=>setCat(i)}>{c}</button>)}
      <input className="search" aria-label="Search products" placeholder="Search: exterior, aluminium, 84R" value={q} onChange={e=>setQ(e.target.value)}/>
    </div>
    {!list.length&&<p>No systems match. Clear the search or choose another category.</p>}
    <div className="tiles">{list.map(p=><article key={p.slug}>
      <Link href={`/products/${p.slug}`} className="tile">
        <figure>{p.img?<img src={img(p.img)} alt="" loading="lazy"/>:<div className="ph"/>}</figure>
        <h3>{p.name}</h3><p>{p.variants}</p>
      </Link>
      <label className="cmp"><input type="checkbox" checked={sel.includes(p.slug)} disabled={sel.length>2&&!sel.includes(p.slug)} onChange={e=>setSel(e.target.checked?[...sel,p.slug]:sel.filter(s=>s!==p.slug))}/> Compare</label>
    </article>)}</div>
    {cmp.length>0&&<div className="cmp-bar"><span>{cmp.length} of 3 selected for comparison</span><span style={{display:"flex",gap:".5rem"}}><button className="btn ghost" onClick={()=>setSel([])}>Clear</button><button className="btn bronze" onClick={()=>{setShow(true);setTimeout(()=>document.getElementById("compare")?.scrollIntoView({behavior:"smooth"}),50)}}>Compare</button></span></div>}
    {show&&cmp.length>0&&<div className="scroll section" id="compare" style={{paddingBottom:0}}><h2 style={{marginBottom:"2rem"}}>Comparison</h2><table className="specs"><thead><tr><th/>{cmp.map(p=><th key={p.slug}>{p.name}<br/><Link className="link small" href={`/contact?product=${p.slug}`}>Add to quote</Link></th>)}</tr></thead>
    <tbody>{spec(cmp[0]).map(([k],i)=><tr key={k}><th>{k}</th>{cmp.map(p=><td key={p.slug}>{spec(p)[i][1]}</td>)}</tr>)}</tbody></table></div>}
  </>;
}
