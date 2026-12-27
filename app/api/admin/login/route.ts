import {adminConfigured,checkPassword,makeToken,COOKIE,cookieOptions} from "@/lib/auth";
import {cookies} from "next/headers";
const tries=new Map<string,number[]>();
export async function POST(req:Request){
  if(!adminConfigured())return Response.json({message:"Admin is not set up. Add ADMIN_PASSWORD on the server."},{status:503});
  const ip=req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()??"local",now=Date.now();
  const recent=(tries.get(ip)??[]).filter(t=>now-t<900000);
  if(recent.length>=8)return Response.json({message:"Too many attempts. Try again in 15 minutes."},{status:429});
  const {password}=await req.json().catch(()=>({password:""}));
  if(typeof password!=="string"||!checkPassword(password)){tries.set(ip,[...recent,now]);return Response.json({message:"That password is not correct."},{status:401})}
  tries.delete(ip);
  (await cookies()).set(COOKIE,makeToken(),cookieOptions(req));
  return Response.json({ok:true});
}
