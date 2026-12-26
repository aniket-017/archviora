import nodemailer from "nodemailer";
const hits=new Map<string,number[]>();
const magic:Record<string,number[]>={pdf:[37,80,68,70],png:[137,80,78,71],jpg:[255,216,255],jpeg:[255,216,255],dwg:[65,67,49,48]};
const no=(message:string,status=400)=>Response.json({message},{status});
export async function POST(req:Request){
 const ip=req.headers.get("x-forwarded-for")?.split(",")[0]??"local",now=Date.now();
 const recent=(hits.get(ip)??[]).filter(t=>now-t<600000);if(recent.length>=5)return no("Too many attempts. Try again in 10 minutes.",429);hits.set(ip,[...recent,now]);
 if(+(req.headers.get("content-length")??0)>4.4e6)return no("The upload is larger than 4 MB.",413);
 let f:FormData;try{f=await req.formData()}catch{return no("The form could not be read.")}
 const v=(k:string)=>String(f.get(k)??"").trim().slice(0,3000);
 if(v("website"))return no("The enquiry was rejected.");
 if(!v("name")||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))||!/^[+\d][\d\s-]{7,17}$/.test(v("mobile"))||!v("consent"))return no("Check your name, email, mobile number and consent.");
 const attachments:{filename:string;content:Buffer}[]=[];const file=f.get("file");
 if(file instanceof File&&file.size){const ext=file.name.split(".").pop()!.toLowerCase(),buf=Buffer.from(await file.arrayBuffer());
  if(file.size>4e6||!magic[ext]?.every((b,i)=>buf[i]===b))return no("Attach a valid PDF, DWG, JPG or PNG under 4 MB.");
  attachments.push({filename:`drawing.${ext}`,content:buf})}
 const {SMTP_HOST:host,SMTP_USER:user,SMTP_PASS:pass,SMTP_PORT,MAIL_FROM,ENQUIRY_TO}=process.env;
 if(!host||!user||!pass)return no("Online enquiries are not set up yet, so nothing was sent. Email info@archviora.com.",503);
 const text=["name","company","email","mobile","location","projectType","category","product","material","area","unit","date","notes"].map(k=>`${k}: ${v(k)}`).join("\n");
 try{const port=+(SMTP_PORT||587);await nodemailer.createTransport({host,port,secure:port===465,auth:{user,pass}}).sendMail({from:MAIL_FROM||user,to:ENQUIRY_TO||"info@archviora.com",replyTo:v("email"),subject:"Website enquiry",text,attachments});
  return Response.json({message:"Enquiry sent to ARCHVIORA."})}catch(e){console.error(e);return no("Your enquiry was not sent. Email info@archviora.com instead.",502)}
}
