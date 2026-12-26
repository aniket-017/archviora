import type {ProfileKey} from "@/data/products";

/* Indicative cross-sections in millimetres (y down, visible face at the bottom).
   Dimensions follow the reference catalogue values; not fabrication drawings. */
type Def={label:string;w:number;h:number;d:string;dims:string;module?:string};
export const PROFILES:Record<Exclude<ProfileKey,"plain">,Def>={
  c84:{label:"84C closed linear",w:84,h:13,d:"M5,0 H0 V13 H84 V0 H79",dims:"84 × 13",module:"100 mm module"},
  r84:{label:"84R round edge",w:84,h:15,d:"M4,0 H0 V8 Q0,15 7,15 H77 Q84,15 84,8 V0 H80",dims:"84 × 15",module:"Gap 16 mm"},
  r184:{label:"184R round edge",w:184,h:15,d:"M4,0 H0 V8 Q0,15 7,15 H177 Q184,15 184,8 V0 H180",dims:"184 × 15",module:"Gap 16 mm"},
  u50:{label:"U-baffle 50 × 100",w:50,h:100,d:"M6,0 H0 V100 H50 V0 H44",dims:"50 × 100",module:"Gaps 25–100 mm"},
  f150:{label:"150F interlocking",w:150,h:17,d:"M0,0 V17 H150 V5 H157 V0 M150,0 H146",dims:"150 × 17",module:"150 mm module"},
  s300:{label:"300S plank",w:300,h:24,d:"M8,0 H0 V19 L5,24 H295 L300,19 V0 H292",dims:"300 × 24",module:"Bevel joint"},
  cell:{label:"Open cell, 100 grid",w:115,h:40,d:"M0,0 V40 H15 V0 M100,0 V40 H115 V0",dims:"15 × 40",module:"100 mm cells"},
  box50:{label:"U-louver 50 × 50",w:50,h:50,d:"M0,0 V50 H50 V0",dims:"50 × 50",module:"Gaps in 25 mm steps"},
  h3:{label:"Sun louver blade",w:84,h:16,d:"M0,3 Q0,16 12,16 H72 Q84,16 84,3 L81,0 M0,3 L3,0",dims:"84 × 16",module:"86 mm module"},
  tile:{label:"Metal tile edge",w:120,h:22,d:"M0,0 V22 H120 M0,0 H6",dims:"600 × 600 tile",module:"Square or bevel edge"},
};

export default function Profile({k,scale=1.15,dims=true,className=""}:{k:ProfileKey;scale?:number;dims?:boolean;className?:string}){
  if(k==="plain")return null;
  const p=PROFILES[k],u=1.15/scale,padL=dims?30*u:4,pad=dims?8*u:4,W=p.w+padL+pad,H=p.h+pad+(dims?20*u:4);
  return <svg className={className} viewBox={`${-padL} ${-pad} ${W} ${H}`} width={W*scale} height={H*scale} role="img" aria-label={`${p.label} cross-section, ${p.dims} mm`}>
    {k==="cell"&&<path className="dim" strokeDasharray="2 3" d="M15,20 H100"/>}
    <path className="shape" d={p.d}/>
    {dims&&<g style={{fontSize:9*u}}>
      <path className="dim" d={`M0,${p.h+6*u} V${p.h+12*u} M${p.w},${p.h+6*u} V${p.h+12*u} M0,${p.h+9*u} H${p.w}`}/>
      <text className="dimt" style={{fontSize:9*u}} x={p.w/2} y={p.h+19*u} textAnchor="middle">{k==="tile"?"edge detail":p.w}</text>
      {p.h>=12&&k!=="tile"&&<><path className="dim" d={`M${-6*u},0 H${-10*u} M${-6*u},${p.h} H${-10*u} M${-8*u},0 V${p.h}`}/>
      <text className="dimt" style={{fontSize:9*u}} x={-11*u} y={p.h/2+3*u} textAnchor="end">{p.h}</text></>}
    </g>}
  </svg>;
}
