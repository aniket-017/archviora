"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";

const N=16,OPEN=82;

/* A wall of louver blades over the façade film. They open on arrival and
   close again as the visitor scrolls, the way an adjustable sun louver does. */
export default function Hero(){
  const track=useRef<HTMLDivElement>(null),blades=useRef<(HTMLDivElement|null)[]>([]);
  const copy=useRef<HTMLDivElement>(null),statement=useRef<HTMLDivElement>(null),bar=useRef<HTMLDivElement>(null);
  const [angle,setAngle]=useState(0);
  useEffect(()=>{
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vid=track.current?.querySelector("video");if(reduce&&vid){vid.pause();vid.removeAttribute("autoplay")}
    let intro=reduce?1:0,start=0,raf=0,last=-1;
    const ease=(t:number)=>1-Math.pow(1-t,3);
    const frame=(now:number)=>{
      if(!start)start=now;
      if(intro<1)intro=Math.min(1,(now-start-250)/1900);
      const el=track.current;if(!el)return;
      const r=el.getBoundingClientRect(),span=el.offsetHeight-innerHeight;
      const p=reduce?0:Math.min(1,Math.max(0,-r.top/span));
      let avg=0;
      blades.current.forEach((b,i)=>{if(!b)return;
        const open=ease(Math.min(1,Math.max(0,intro*1.35-i/N*.35)));
        const close=ease(Math.min(1,Math.max(0,p*1.5-(i/N)*.5)));
        const a=OPEN*open*(1-close);avg+=a;
        b.style.setProperty("--a",`${a.toFixed(2)}deg`);
      });
      avg/=N;
      if(copy.current){copy.current.style.opacity=String(Math.max(0,1-p*2.2));copy.current.style.transform=`translateY(${(-p*80).toFixed(1)}px)`}
      if(statement.current)statement.current.style.opacity=String(Math.max(0,Math.min(1,(p-.62)*3.2)));
      if(bar.current)bar.current.style.setProperty("--g",`${(avg/OPEN*100).toFixed(1)}%`);
      const rounded=Math.round(avg);if(rounded!==last){last=rounded;setAngle(rounded)}
      raf=requestAnimationFrame(frame);
    };
    raf=requestAnimationFrame(frame);
    return()=>cancelAnimationFrame(raf);
  },[]);
  return <div className="hero-track" ref={track}>
    <section className="hero-stage" aria-label="Introduction">
      <img className="hero-media" src="/media/hero-poster.webp" alt="" fetchPriority="high"/>
      <video className="hero-media" autoPlay muted loop playsInline poster="/media/hero-poster.webp" preload="metadata" aria-hidden>
        <source src="/media/hero.mp4" type="video/mp4"/>
      </video>
      <div className="hero-shade"/>
      <div className="blades" aria-hidden>{Array.from({length:N},(_,i)=><div className="blade" key={i} ref={e=>{blades.current[i]=e}}/>)}</div>
      <div className="hero-copy" ref={copy}>
        <div>
          <h1 className="d1">Ceilings and façades, resolved in metal.</h1>
          <p className="lede">Linear ceilings, baffles, tiles, cladding and sun louvers in aluminium and galvanized steel, for architects and contractors. From Pune.</p>
          <div className="hero-actions"><Link className="btn bronze" href="/products">Browse the range</Link><Link className="btn" href="/contact?type=quote">Request a quote</Link></div>
        </div>
        <div className="gauge" aria-hidden>Blade angle<strong>{angle}°</strong><div className="gauge-bar" ref={bar}><i/></div></div>
      </div>
      <div className="hero-statement" ref={statement}><p>Every blade, panel and joint is a decision about light, air and rhythm.</p></div>
    </section>
  </div>;
}
