"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { type PlayerData, grades, validRank } from "@/lib/player-model";
const initial: PlayerData = {name:profile.name,bio:profile.bio,photo:profile.photo,character:"",cover:"/media/covers/default.svg",skills:[],courses:[],projects:[],trackEdits:{},shuffle:false,volume:.35};
const Context = createContext<{data:PlayerData; update:(change:Partial<PlayerData>)=>void; message:string} | null>(null);
export function PlayerDataProvider({children}:{children:React.ReactNode}) {
  const [data,setData]=useState(initial); const [ready,setReady]=useState(false); const [message,setMessage]=useState("");
  useEffect(()=>{Promise.resolve().then(()=>{try {const raw=localStorage.getItem("player-file-data-v2");if(raw){const saved=JSON.parse(raw);const next={...initial};
    for(const key of ["name","bio","photo","character","cover"] as const) if(typeof saved[key]==="string") next[key]=saved[key];
    if(Array.isArray(saved.skills)) next.skills=saved.skills.filter((s: {id?:unknown;name?:unknown;rank:number})=>typeof s.id==="string"&&typeof s.name==="string"&&validRank(s.rank));
    if(Array.isArray(saved.courses)) next.courses=saved.courses.filter((s: {id?:unknown;name?:unknown;grade:typeof grades[number]})=>typeof s.id==="string"&&typeof s.name==="string"&&grades.includes(s.grade));
    if(Array.isArray(saved.projects)) next.projects=saved.projects.filter((p: {id?:unknown;name?:unknown;description?:unknown;tarot?:unknown;members?:unknown[]})=>typeof p.id==="string"&&typeof p.name==="string"&&typeof p.description==="string"&&typeof p.tarot==="string"&&Array.isArray(p.members)&&p.members.length<=3&&p.members.every(m=>!!m&&typeof m==="object"&&"name" in m&&typeof m.name==="string"&&"image" in m&&typeof m.image==="string"));
    if(saved.trackEdits&&typeof saved.trackEdits==="object"&&!Array.isArray(saved.trackEdits)) next.trackEdits=saved.trackEdits;
    if(typeof saved.shuffle==="boolean") next.shuffle=saved.shuffle;
    if(typeof saved.volume==="number"&&saved.volume>=0&&saved.volume<=1) next.volume=saved.volume;
    setData(next);
  }}catch{setMessage("Data tersimpan tidak dapat dibaca. Data awal ditampilkan.");}setReady(true);});},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem("player-file-data-v2",JSON.stringify(data));}catch{queueMicrotask(()=>setMessage("Penyimpanan browser penuh atau tidak tersedia. Perubahan belum tersimpan."));}},[data,ready]);
  return <Context.Provider value={{data,update:change=>setData(d=>({...d,...change})),message}}>{children}</Context.Provider>;
}
export function usePlayer(){const value=useContext(Context);if(!value)throw Error("PlayerDataProvider missing");return value;}
