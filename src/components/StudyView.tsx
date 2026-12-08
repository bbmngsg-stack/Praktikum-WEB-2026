"use client";
import {useState} from "react";
import Link from "next/link";
import {usePlayer} from "./PlayerData";
import {gradeFill} from "@/lib/player-model";
import {LocalImage} from "./LocalImage";
export function StudyView({section}:{section:"skill"|"project"|"stats"}){
 const {data}=usePlayer();const [selected,setSelected]=useState("");const project=data.projects.find(p=>p.id===selected)??data.projects[0];
 return <section className="study-screen"><div className="page-title"><span className="eyebrow">STUDY / PERSONAL RECORD</span><h1>{section.toUpperCase()}<span>.</span></h1></div>
 {section==="skill"&&<div className="confidant-list">{data.skills.length?data.skills.map(s=><article className="confidant-row" key={s.id}><span>{s.name}</span><strong><small>RANK</small>{s.rank===10?"MAX":s.rank}</strong></article>):<p>Belum ada skill. Tambahkan kemampuanmu melalui Settings.</p>}</div>}
 {section==="stats"&&<div className="course-list">{data.courses.length?data.courses.map(c=><article key={c.id}><h2>{c.name}</h2><div className="course-meter"><div className="grade-track" role="meter" aria-label={c.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={gradeFill[c.grade]} aria-valuetext={c.grade}><div style={{width:gradeFill[c.grade]+"%"}}/></div><strong>{c.grade}</strong></div></article>):<p>Belum ada mata kuliah. Tambahkan melalui Settings.</p>}</div>}
 {section==="project"&&<><div className="project-tabs">{data.projects.map(p=><button aria-pressed={project?.id===p.id} onClick={()=>setSelected(p.id)} key={p.id}>{p.name}</button>)}</div>{project?<><div className="project-layout"><div className="project-dossier"><div className="project-owner"><LocalImage src={data.character||"/media/characters/unknown.svg"} alt={data.name}/><strong>{data.name}</strong></div><div className="project-story"><LocalImage className="tarot-card" src={project.tarot||"/media/tarot/default.svg"} alt={"Tarot "+project.name}/><h2>{project.name}</h2><p>{project.description}</p><p>Kelompok: {[data.name,...project.members.map(m=>m.name)].join(", ")}</p></div></div>{project.members.length>0&&<div className="project-companions">{project.members.map((m,i)=><figure key={i}><LocalImage src={m.image||"/media/characters/unknown.svg"} alt={m.name}/><figcaption>{m.name}</figcaption></figure>)}</div>}</div></>:<p>Belum ada proyek. Tambahkan proyek individu atau kelompok melalui Settings.</p>}</>}
 <Link className="p5-button" href="/settings">EDIT IN SETTINGS ↗</Link></section>;
}
