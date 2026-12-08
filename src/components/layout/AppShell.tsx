"use client";
import {useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Settings, Menu, X} from "lucide-react";
import {games} from "@/data/games";
import {MiniPlayer} from "@/components/audio/MiniPlayer";
export function AppShell({children}:{children:React.ReactNode}) {
 const path=usePathname();const [open,setOpen]=useState(false);const [group,setGroup]=useState("");
 const sub=group==="Study"?[{href:"/study/skill",name:"Skill"},{href:"/study/project",name:"Project"},{href:"/study/stats",name:"Stats"}]:games.map(g=>({href:"/games/"+g.slug,name:g.name}));
 return <><a className="skip" href="#main">Skip to content</a><aside className={"command-sidebar "+(open?"is-open":"")}><Link href="/" className="brand" onClick={()=>setOpen(false)}>THE PLAYER<br/>FILE<span>.</span></Link><nav aria-label="Main navigation">
 {["Dashboard","About Me"].map((name,i)=><Link className={"command-link "+(path===(i?"/about":"/")?"selected":"")} key={name} href={i?"/about":"/"} onClick={()=>setOpen(false)}><span>{name}</span></Link>)}
 {["Study","Hobby"].map(name=><div key={name}><button className={"command-link "+(group===name?"selected":"")} aria-expanded={group===name} aria-controls={"group-"+name} onClick={()=>setGroup(group===name?"":name)}><span>{name}</span><b>{group===name?"−":"+"}</b></button>{group===name&&<div id={"group-"+name} className="command-sub">{sub.map((s,i)=><Link style={{"--order":i} as React.CSSProperties} aria-current={path===s.href?"page":undefined} href={s.href} key={s.href} onClick={()=>setOpen(false)}>{s.name}</Link>)}</div>}</div>)}
 </nav><MiniPlayer/></aside><div className="persona-shell"><header className="persona-topbar"><button className="menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><Link href="/">PLAYER FILE</Link><Link href="/settings" className="settings-square" aria-label="Settings"><Settings/></Link></header><main id="main" className="main">{children}</main></div></>;
}
