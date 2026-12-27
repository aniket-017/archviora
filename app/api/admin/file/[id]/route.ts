import {isAdmin,unauthorized} from "@/lib/auth";
import {readAttachment} from "@/lib/enquiries";
const types:Record<string,string>={pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",dwg:"application/acad"};
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
  if(!(await isAdmin()))return unauthorized();
  const a=await readAttachment((await params).id);
  if(!a)return new Response("Not found",{status:404});
  return new Response(new Uint8Array(a.buf),{headers:{"Content-Type":types[a.file.ext]??"application/octet-stream","Content-Disposition":`attachment; filename="${a.file.name.replace(/"/g,"")}"`,"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
