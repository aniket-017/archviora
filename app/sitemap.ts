import {products} from "@/data/products";
export default function sitemap(){return ["","/about","/products","/applications","/projects","/technical-resources","/downloads","/contact","/privacy","/terms",...products.map(p=>`/products/${p.slug}`)].map(u=>({url:`https://www.archviora.com${u}`}))}
