import Link from "next/link";
import PageHead from "@/components/PageHead";
export default function NF(){return <><PageHead title="This page is not here" lede="The link may be old, or the page has moved."/><div className="wrap section"><Link className="btn" href="/products">Browse products</Link></div></>}
