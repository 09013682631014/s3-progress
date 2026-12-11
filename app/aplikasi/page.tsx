import Link from "next/link";
import { applications } from "@/lib/site-data";
import { PageHeading } from "@/components/page-heading";
export default function ApplicationsPage() { return <main className="public-page"><div className="container"><PageHeading kicker="RESEARCH APPLICATIONS" title="Aplikasi Riset" description="Aplikasi dan infrastruktur pendukung riset yang dikembangkan dalam perjalanan doktoral." /><div className="application-grid">{applications.map((item) => <article key={item.slug}><span className={`status-chip status-${item.status.toLowerCase()}`}>{item.status}</span><h2>{item.name}</h2><p>{item.description}</p><Link href={`/aplikasi/${item.slug}`}>View project details →</Link></article>)}</div></div></main>; }
