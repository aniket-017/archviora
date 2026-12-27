import type {Metadata} from "next";
import {adminConfigured,isAdmin} from "@/lib/auth";
import {listEnquiries} from "@/lib/enquiries";
import {products} from "@/data/products";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Enquiries admin",robots:{index:false,follow:false}};

export default async function Admin(){
  if(!adminConfigured())return <div className="admin-root admin-center"><div className="admin-card"><h1>Admin is not set up</h1><p className="muted">Add <code>ADMIN_PASSWORD</code> to <code>.env.local</code> on the server, then restart the site with <code>pm2 restart archviora</code>.</p></div></div>;
  if(!(await isAdmin()))return <AdminLogin/>;
  const names=Object.fromEntries(products.map(p=>[p.slug,p.name]));
  return <AdminDashboard initial={await listEnquiries()} productNames={names}/>;
}
