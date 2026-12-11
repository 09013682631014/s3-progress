import { articles } from "@/lib/site-data";
import { EmptyList } from "@/components/empty-list";
import { PageHeading } from "@/components/page-heading";
export default function ArticlePage() { return <main className="public-page"><div className="container"><PageHeading kicker="SCIENTIFIC & RESEARCH WRITING" title="Artikel dan Publikasi" description="Publikasi ilmiah, artikel riset, working papers, dan catatan akademik yang telah terverifikasi." /><EmptyList text="Belum ada publikasi yang ditambahkan oleh administrator." /></div></main>; }
