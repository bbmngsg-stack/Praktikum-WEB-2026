import {readdir} from "node:fs/promises";
import path from "node:path";
import {parseFile} from "music-metadata";
import type {Track} from "@/lib/tracks";
export async function GET(){
 const root=path.join(process.cwd(),"public","media","music");
 const entries=await readdir(root,{withFileTypes:true}).catch(()=>[]);
 const tracks:Track[]=await Promise.all(entries.filter(e=>e.isFile()&&/\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(e.name)).sort((a,b)=>a.name.localeCompare(b.name)).map(async e=>{
 if(e.name==="Persona 5 OST - Last Surprise Extended.mp3")return {id:e.name,url:"/media/music/"+encodeURIComponent(e.name),title:"Last Surprise",artist:"Lyn",cover:"/media/covers/last-surprise.png"};
 const common=await parseFile(path.join(root,e.name),{duration:false,skipCovers:true}).then(m=>m.common).catch(()=>null);
 return {id:e.name,url:"/media/music/"+encodeURIComponent(e.name),title:common?.title||e.name.replace(/\.[^.]+$/,""),artist:common?.artist||common?.artists?.join(", ")||"Unknown Artist"};
 }));
 return Response.json(tracks,{headers:{"Cache-Control":"no-store"}});
}
