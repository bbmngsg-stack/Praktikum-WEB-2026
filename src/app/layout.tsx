import type { Metadata } from "next"; import "./globals.css"; import {AudioProvider} from "@/components/audio/AudioProvider"; import {AppShell} from "@/components/layout/AppShell";
import {PlayerDataProvider} from "@/components/PlayerData";
import "./persona.css";
export const metadata: Metadata = {title:"The Player File",description:"Biodata mahasiswa dan profil game."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="id" data-scroll-behavior="smooth"><body><PlayerDataProvider><AudioProvider><AppShell>{children}</AppShell></AudioProvider></PlayerDataProvider></body></html>}
