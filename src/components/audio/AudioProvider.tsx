"use client";
import {createContext,useContext,useEffect,useRef,useState,useCallback} from "react";
import {usePlayer} from "@/components/PlayerData";
import {loadTrack} from "@/lib/audioStorage";
import type {Track} from "@/lib/tracks";
type Value={tracks:Track[];current:Track|undefined;playing:boolean;message:string;refresh:()=>Promise<void>;toggle:()=>void;next:()=>void;previous:()=>void;select:(id:string)=>void;revision:number};
const Context=createContext<Value|null>(null);
export function useAudio(){const value=useContext(Context);if(!value)throw Error("AudioProvider missing");return value;}
export function AudioProvider({children}:{children:React.ReactNode}){
 const {data}=usePlayer();const [tracks,setTracks]=useState<Track[]>([]);const [selected,setSelected]=useState("");const [playing,setPlaying]=useState(false);const [message,setMessage]=useState("");const [revision,setRevision]=useState(0);const audio=useRef<HTMLAudioElement>(null);const legacyUrl=useRef("");const failed=useRef(new Set<string>());
 const history=useRef<string[]>([]);
 const current=tracks.find(t=>t.id===selected);const currentUrl=current?.url;
 const refresh=useCallback(async()=>{try{const r=await fetch("/api/soundtrack",{cache:"no-store"});if(!r.ok)throw Error();const list:Track[]=await r.json();failed.current.clear();if(list.length){setTracks(list);setSelected(s=>list.some(t=>t.id===s)?s:list[0].id);}else {const old=await loadTrack().catch(()=>undefined);if(old){if(!legacyUrl.current)legacyUrl.current=URL.createObjectURL(old.blob);setTracks([{id:"legacy",url:legacyUrl.current,title:old.name,artist:"Unknown Artist"}]);setSelected("legacy");}else{setTracks([]);setSelected("");}}}catch{setMessage("Playlist tidak dapat dimuat. Coba muat ulang.");}},[]);
 useEffect(()=>{void Promise.resolve().then(refresh);return()=>{if(legacyUrl.current)URL.revokeObjectURL(legacyUrl.current);};},[refresh]);
 const next=()=>{const available=tracks.filter(t=>!failed.current.has(t.id));if(!available.length){audio.current?.pause();setMessage("Tidak ada lagu yang dapat diputar.");return;}const other=available.filter(t=>t.id!==selected);const list=other.length?other:available;const target=data.shuffle?list[Math.floor(Math.random()*list.length)]:available[(available.findIndex(t=>t.id===selected)+1)%available.length];if(target.id===selected){if(audio.current){audio.current.currentTime=0;void audio.current.play().catch(()=>setMessage("Klik piringan untuk memulai."));}setRevision(n=>n+1);}else {history.current.push(selected);setSelected(target.id);}};
 const previous=()=>{const available=tracks.filter(t=>!failed.current.has(t.id));if(!available.length)return;let target:string|undefined;if(data.shuffle){while(history.current.length&&!target){const prior=history.current.pop();if(available.some(t=>t.id===prior))target=prior;}}target??=available[(available.findIndex(t=>t.id===selected)-1+available.length)%available.length].id;if(target===selected){if(audio.current){audio.current.currentTime=0;void audio.current.play().catch(()=>setMessage("Klik piringan untuk memulai."));}setRevision(n=>n+1);}else setSelected(target);};
 useEffect(()=>{
  const el=audio.current;if(!el)return;
  if(!currentUrl){el.pause();el.removeAttribute("src");el.load();return;}
  let active=true;let waitingForInteraction=false;
  const play=()=>{void el.play().then(()=>{waitingForInteraction=false;}).catch((error:unknown)=>{
   if(!active)return;
   if(error instanceof DOMException&&error.name==="NotAllowedError"){
    waitingForInteraction=true;setMessage("Klik atau tekan tombol apa saja untuk memulai soundtrack.");
   }else if(!(error instanceof DOMException&&error.name==="AbortError"))setMessage("Audio belum dapat diputar. Coba klik piringan.");
  });};
  const resume=(event:Event)=>{
   // Player controls already handle playback; avoid starting and pausing on the same click.
   if(!waitingForInteraction||(event.target instanceof Element&&event.target.closest(".vinyl-player")))return;
   waitingForInteraction=false;play();
  };
  document.addEventListener("click",resume);
  document.addEventListener("keydown",resume);
  el.src=currentUrl;el.load();play();
  return()=>{active=false;document.removeEventListener("click",resume);document.removeEventListener("keydown",resume);};
 },[currentUrl]);
 useEffect(()=>{if(audio.current)audio.current.volume=data.volume;},[data.volume]);
 const toggle=()=>{const el=audio.current;if(!el||!current)return;if(!el.paused)el.pause();else void el.play().then(()=>setMessage("")).catch(()=>setMessage("Audio belum dapat diputar. Periksa format musik."));};
 return <Context.Provider value={{tracks,current,playing,message,refresh,toggle,next,previous,select:id=>{failed.current.clear();if(id===selected)void audio.current?.play().catch(()=>setMessage("Klik piringan untuk memulai."));setSelected(id);setRevision(n=>n+1);},revision}}>{children}<audio ref={audio} onPlay={()=>{setPlaying(true);setMessage("");}} onPause={()=>setPlaying(false)} onEnded={next} onError={()=>{if(current){failed.current.add(current.id);setMessage("Lagu tidak didukung; mencoba lagu berikutnya.");next();}}}/></Context.Provider>;
}
