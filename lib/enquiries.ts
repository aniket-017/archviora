// File-based store for website enquiries. Data lives in ENQUIRY_DIR (default ./storage),
// which is git-ignored, so deploys never touch it.
import {promises as fs} from "fs";
import path from "path";
import crypto from "crypto";

export const STATUSES=["New","Contacted","Quoted","Won","Closed"] as const;
export type Status=typeof STATUSES[number];
export type StoredFile={name:string;stored:string;size:number;ext:string};
export type Enquiry={id:string;createdAt:string;status:Status;note:string;emailed:boolean;fields:Record<string,string>;file?:StoredFile};

const DIR=process.env.ENQUIRY_DIR||path.join(process.cwd(),"storage");
const DB=path.join(DIR,"enquiries.json"),FILES=path.join(DIR,"files");
const ID=/^[a-z0-9]{8,24}$/;

let chain:Promise<unknown>=Promise.resolve();
function locked<T>(fn:()=>Promise<T>):Promise<T>{const p=chain.then(fn,fn);chain=p.catch(()=>{});return p}

async function readAll():Promise<Enquiry[]>{
  try{return JSON.parse(await fs.readFile(DB,"utf8"))}
  catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return [];throw e}
}
async function writeAll(list:Enquiry[]){
  await fs.mkdir(DIR,{recursive:true});
  const tmp=`${DB}.${process.pid}.tmp`;
  await fs.writeFile(tmp,JSON.stringify(list,null,1));
  await fs.rename(tmp,DB);
}

export async function listEnquiries(){return (await readAll()).sort((a,b)=>b.createdAt.localeCompare(a.createdAt))}

export function addEnquiry(fields:Record<string,string>,file?:{buf:Buffer;ext:string;name:string}){
  return locked(async()=>{
    const id=Date.now().toString(36)+crypto.randomBytes(4).toString("hex");
    let stored:StoredFile|undefined;
    if(file){
      await fs.mkdir(FILES,{recursive:true});
      const name=`${id}.${file.ext}`;
      await fs.writeFile(path.join(FILES,name),file.buf);
      stored={name:file.name.replace(/[^\w.\- ()]/g,"_").slice(0,120),stored:name,size:file.buf.length,ext:file.ext};
    }
    const e:Enquiry={id,createdAt:new Date().toISOString(),status:"New",note:"",emailed:false,fields,file:stored};
    const list=await readAll();list.push(e);await writeAll(list);
    return e;
  });
}

export function updateEnquiry(id:string,patch:Partial<Pick<Enquiry,"status"|"note"|"emailed">>){
  return locked(async()=>{
    if(!ID.test(id))return null;
    const list=await readAll(),e=list.find(x=>x.id===id);if(!e)return null;
    if(patch.status&&(STATUSES as readonly string[]).includes(patch.status))e.status=patch.status;
    if(typeof patch.note==="string")e.note=patch.note.slice(0,5000);
    if(typeof patch.emailed==="boolean")e.emailed=patch.emailed;
    await writeAll(list);return e;
  });
}

export function deleteEnquiry(id:string){
  return locked(async()=>{
    if(!ID.test(id))return false;
    const list=await readAll(),i=list.findIndex(x=>x.id===id);if(i<0)return false;
    const [e]=list.splice(i,1);
    if(e.file)await fs.rm(path.join(FILES,e.file.stored),{force:true});
    await writeAll(list);return true;
  });
}

export async function readAttachment(id:string){
  if(!ID.test(id))return null;
  const e=(await readAll()).find(x=>x.id===id);if(!e?.file)return null;
  return {buf:await fs.readFile(path.join(FILES,e.file.stored)),file:e.file};
}
