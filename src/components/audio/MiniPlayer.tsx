"use client";
import {useEffect,useState} from "react";
import {useAudio} from "./AudioProvider";
import {usePlayer} from "@/components/PlayerData";
import {LocalImage} from "@/components/LocalImage";
export function MiniPlayer(){const a=useAudio();const {data}=usePlayer();const [reveal,setReveal]=useState(false);const id=a.current?.id;const edit=id?data.trackEdits[id]:undefined;
 useEffect(()=>{if(!id)return;const start=setTimeout(()=>setReveal(true),0);const end=setTimeout(()=>setReveal(false),5000);return()=>{clearTimeout(start);clearTimeout(end);};},[id,a.revision]);
 return <aside className={"vinyl-player "+(reveal?"revealed":"")} aria-label="Soundtrack"><button className={"vinyl "+(a.playing?"spinning":"")} disabled={!a.current} onClick={a.toggle} aria-label={a.playing?"Pause soundtrack":"Play soundtrack"}><LocalImage src={edit?.cover||a.current?.cover||data.cover||"/media/covers/default.svg"} alt="Sampul soundtrack"/><span className="vinyl-state">{a.playing?"Ⅱ":"▶"}</span></button><div className="song-capsule"><strong>{edit?.title||a.current?.title||"SOUNDTRACK"}</strong><span>{edit?.artist||a.current?.artist||"Tambahkan musik ke folder proyek"}</span><div><button disabled={!a.current} onClick={a.previous} aria-label="Previous track">PREV</button><button disabled={!a.current} onClick={a.next} aria-label="Next track">NEXT</button></div></div>{a.message&&<p className="soundtrack-message" role="status">{a.message}</p>}</aside>;
}
