import { articles } from "@/lib/site-data";
import { EmptyList } from "@/components/empty-list";
import { PageHeading } from "@/components/page-heading";
export default function PublicationsPage() { return <main className="public-page"><div className="container"><PageHeading kicker="ACADEMIC PUBLICATIONS" title="Publications" description="Verified scientific publication records will appear here." /><EmptyList text="Belum ada publikasi terverifikasi." /></div></main>; }
