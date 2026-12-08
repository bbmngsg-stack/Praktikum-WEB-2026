import Link from "next/link"; import {Button} from "@/components/ui/button";
export default function NotFound(){return <div className="page-title"><span className="eyebrow">ERROR / 404</span><h1>FILE NOT<br/><em>FOUND<span>.</span></em></h1><p>Halaman yang kamu cari tidak ditemukan.</p><Button asChild><Link href="/">Back to Dashboard</Link></Button></div>}
