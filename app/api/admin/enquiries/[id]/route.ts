import {isAdmin,unauthorized} from "@/lib/auth";
import {updateEnquiry,deleteEnquiry} from "@/lib/enquiries";
type P={params:Promise<{id:string}>};
export async function PATCH(req:Request,{params}:P){
  if(!(await isAdmin()))return unauthorized();
  const {id}=await params,body=await req.json().catch(()=>({}));
  const e=await updateEnquiry(id,{status:body.status,note:body.note});
  return e?Response.json(e):Response.json({message:"Enquiry not found."},{status:404});
}
export async function DELETE(_req:Request,{params}:P){
  if(!(await isAdmin()))return unauthorized();
  const {id}=await params;
  return (await deleteEnquiry(id))?Response.json({ok:true}):Response.json({message:"Enquiry not found."},{status:404});
}
