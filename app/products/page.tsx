import Explorer from "@/components/Explorer";
import PageHead from "@/components/PageHead";
export const metadata={title:"Products",description:"Metal ceilings, louvers and cladding. Filter and compare up to three systems."};
export default function Page(){return <><PageHead title="Products" lede="Ceilings, façade louvers, cladding and sun control. Filter the range, or tick up to three systems to compare their specifications."/><div className="wrap section"><Explorer/></div></>}
