import { news } from "@/lib/site-data";
import { EmptyList } from "@/components/empty-list";
import { PageHeading } from "@/components/page-heading";
export default function NewsPage() { return <main className="public-page"><div className="container"><PageHeading kicker="ACADEMIC & RESEARCH NEWS" title="Berita" description="Pengumuman kegiatan akademik, riset, seminar, konferensi, dan perkembangan perjalanan doktoral." /><EmptyList text="Belum ada berita yang dipublikasikan." /></div></main>; }
