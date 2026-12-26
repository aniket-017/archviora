import Link from "next/link";
export default function PageHead({title,lede,crumbs}:{title:string;lede?:React.ReactNode;crumbs?:[string,string][]}){
  return <header className="page-head">
    {crumbs&&<p className="crumbs">{crumbs.map(([h,t],i)=><span key={h}>{i>0&&" / "}<Link href={h}>{t}</Link></span>)}</p>}
    <h1 style={{maxWidth:"18ch"}}>{title}</h1>{lede&&<p className="lede">{lede}</p>}
  </header>;
}
