// Admin sign-in: one password from ADMIN_PASSWORD, kept in a signed, HttpOnly cookie for 7 days.
import crypto from "crypto";
import {cookies} from "next/headers";

export const COOKIE="av_admin";
const WEEK=7*24*3600*1000;
const key=()=>{const p=process.env.ADMIN_PASSWORD;return p?crypto.createHash("sha256").update(`${process.env.ADMIN_SECRET??""}|${p}`).digest():null};
const sign=(k:Buffer,v:string)=>crypto.createHmac("sha256",k).update(v).digest("base64url");

export const adminConfigured=()=>Boolean(process.env.ADMIN_PASSWORD);

export function checkPassword(input:string){
  const real=process.env.ADMIN_PASSWORD;if(!real)return false;
  const a=crypto.createHash("sha256").update(input).digest(),b=crypto.createHash("sha256").update(real).digest();
  return crypto.timingSafeEqual(a,b);
}
export function makeToken(){const k=key()!,exp=String(Date.now()+WEEK);return `${exp}.${sign(k,exp)}`}
export function validToken(t?:string){
  const k=key();if(!k||!t)return false;
  const [exp,sig]=t.split(".");if(!exp||!sig||Number(exp)<Date.now())return false;
  const a=Buffer.from(sig),b=Buffer.from(sign(k,exp));
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
export async function isAdmin(){return validToken((await cookies()).get(COOKIE)?.value)}
export const cookieOptions=(req:Request)=>({httpOnly:true,sameSite:"strict" as const,path:"/",secure:req.headers.get("x-forwarded-proto")==="https"||new URL(req.url).protocol==="https:",maxAge:WEEK/1000});
export const unauthorized=()=>Response.json({message:"Sign in again."},{status:401});
