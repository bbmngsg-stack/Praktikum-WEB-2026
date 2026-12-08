"use client";
import {useState} from "react";
import Image from "next/image";
function ImageContent({src,alt,className}:{src:string;alt:string;className?:string}){
 const [failed,setFailed]=useState(false);
 if(failed)return <Image src="/media/characters/unknown.svg" alt={alt} fill unoptimized className={className}/>;
 return <Image src={src} alt={alt} fill unoptimized sizes="(max-width: 760px) 100vw, 40vw" className={className} onError={()=>setFailed(true)}/>;
}
export function LocalImage({src,alt,className}:{src?:string;alt:string;className?:string}){if(!src)return null;return <ImageContent key={src} src={src} alt={alt} className={className}/>}
