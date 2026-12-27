import {isAdmin,unauthorized} from "@/lib/auth";
import {listEnquiries} from "@/lib/enquiries";
const cols=["createdAt","status","type","name","company","email","mobile","location","projectType","category","product","material","area","unit","date","notes","note","attachment"];
const cell=(s:string)=>{let x=String(s??"");if(/^[=+\-@]/.test(x)&&!/^\+[\d\s-]+$/.test(x))x="'"+x;return /[",\n\r]/.test(x)?`"${x.replace(/"/g,'""')}"`:x};
export async function GET(){
  if(!(await isAdmin()))return unauthorized();
  const rows=(await listEnquiries()).map(e=>cols.map(c=>c==="createdAt"?e.createdAt:c==="status"?e.status:c==="note"?e.note:c==="attachment"?(e.file?.name??""):(e.fields[c]??"")).map(cell).join(","));
  const csv="\uFEFF"+[cols.join(","),...rows].join("\r\n");
  return new Response(csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":`attachment; filename="archviora-enquiries-${new Date().toISOString().slice(0,10)}.csv"`,"Cache-Control":"no-store"}});
}
