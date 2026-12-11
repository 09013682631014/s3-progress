import Link from "next/link";
import { CalendarDays, FileText, Megaphone, Boxes, Route, Newspaper, CircleAlert } from "lucide-react";

export default function DashboardOverview() {
  const stats = [
    ["Published news", "0", Newspaper],
    ["Published articles", "0", FileText],
    ["Announcements", "0", Megaphone],
    ["Research applications", "3", Boxes],
  ] as const;
  return (
    <main>
      <div className="dashboard-page-heading"><div><span className="section-kicker">ADMINISTRATOR OVERVIEW</span><h1>Academic dashboard</h1><p>Actual database statistics will appear after records are connected to PostgreSQL.</p></div><Link className="button primary" href="/dashboard/artikel">Manage content</Link></div>
      <div className="dashboard-stats">{stats.map(([label, value, Icon]) => <article key={label}><div><Icon size={18} /><span>{label}</span></div><strong>{value}</strong></article>)}</div>
      <div className="dashboard-grid">
        <section className="dashboard-panel"><div className="panel-heading"><h2>Research progress</h2><Link href="/dashboard/research">Update</Link></div><div className="dashboard-empty"><CircleAlert size={22} /><p>No validated progress has been entered.</p></div></section>
        <section className="dashboard-panel"><div className="panel-heading"><h2>Upcoming deadlines</h2><Link href="/dashboard/pengumuman">View all</Link></div><div className="dashboard-empty"><CalendarDays size={22} /><p>No upcoming deadlines.</p></div></section>
      </div>
      <section className="dashboard-panel"><div className="panel-heading"><h2>Recent academic activity</h2><Link href="/dashboard/audit-logs">Activity log</Link></div><div className="activity-empty"><Route size={20} /><div><strong>No academic activity records yet</strong><p>Content and milestone changes will appear here.</p></div></div></section>
      <div className="demo-notice"><strong>Database status:</strong> this MVP uses the provided Prisma PostgreSQL schema. Connect <code>DATABASE_URL</code> and run migrations before storing real records.</div>
    </main>
  );
}
