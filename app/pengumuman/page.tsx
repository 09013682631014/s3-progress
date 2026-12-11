import { announcements } from "@/lib/site-data";
import { EmptyList } from "@/components/empty-list";
import { PageHeading } from "@/components/page-heading";
export default function AnnouncementsPage() { return <main className="public-page"><div className="container"><PageHeading kicker="ACADEMIC CALENDAR" title="Pengumuman" description="Jadwal akademik, kesempatan riset, call for papers, webinar, dan tenggat penting." /><EmptyList text="Tidak ada pengumuman aktif saat ini." /></div></main>; }
