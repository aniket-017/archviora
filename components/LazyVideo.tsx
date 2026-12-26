"use client";
import {useEffect,useRef} from "react";
/* Loads and plays the clip only when it scrolls near the viewport; pauses it when away. */
export default function LazyVideo({src,poster}:{src:string;poster:string}){
  const v=useRef<HTMLVideoElement>(null);
  useEffect(()=>{const el=v.current;if(!el)return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const io=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){if(!el.src)el.src=src;el.play().catch(()=>{})}else el.pause();
    },{rootMargin:"200px"});
    io.observe(el);return()=>io.disconnect()},[src]);
  return <video ref={v} muted loop playsInline poster={poster} preload="none" aria-hidden/>;
}
