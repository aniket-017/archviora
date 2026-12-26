"use client";
import Link from "next/link";
import {useState} from "react";
import {products,families,img} from "@/data/products";

export default function RangeIndex(){
  const withImg=products.filter(p=>p.img);
  const [on,setOn]=useState(withImg[0].slug);
  const current=products.find(p=>p.slug===on)!;
  return <div className="range">
    <div>{families.map(f=><div className="family" key={f.name}>
      <h3>{f.name}</h3>
      {products.filter(p=>f.cats.includes(p.cat)).map(p=><Link key={p.slug} href={`/products/${p.slug}`} className={`row${on===p.slug?" on":""}`}
        onMouseEnter={()=>p.img&&setOn(p.slug)} onFocus={()=>p.img&&setOn(p.slug)}>
        {p.img&&<img src={img(p.img)} alt="" loading="lazy"/>}
        <span>{p.name}</span><span>{p.uses.split(",").slice(0,2).join(",")}</span>
      </Link>)}
    </div>)}</div>
    <figure className="range-view" aria-hidden>
      {withImg.map(p=><img key={p.slug} src={img(p.img)} alt="" loading="lazy" className={on===p.slug?"on":""}/>)}
      <figcaption>{current.name}. {current.variants.split(",").slice(0,3).join(",")}</figcaption>
    </figure>
  </div>;
}
