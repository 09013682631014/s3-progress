import Link from "next/link";
import { ArrowRight, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { articles, applications, interests, milestones, news, profile, announcements } from "@/lib/site-data";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">DOCTORAL RESEARCH JOURNEY</div>
            <h1>{profile.name}</h1>
            <p className="hero-role">{profile.position} · <strong>{profile.workplace}</strong></p>
            <p className="hero-programme">{profile.programme}<br />{profile.institution}</p>
            <p className="hero-bio">{profile.biography}</p>
            <div className="interest-list">{interests.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div>
            <div className="hero-actions">
              <Link className="button primary" href="/research">Explore My Research <ArrowRight size={16} /></Link>
              <Link className="button secondary" href="/doctoral-journey">My Doctoral Journey</Link>
            </div>
          </div>
          <aside className="profile-card" aria-label="Academic profile">
            <div className="profile-image"><span>MAR</span><small>Portrait placeholder</small></div>
            <div className="profile-card-body">
              <span className="verified-label">Academic profile</span>
              <h2>{profile.name}</h2>
              <p><GraduationCap size={15} /> Doctoral Student</p>
              <p><MapPin size={15} /> Indonesia</p>
              <div className="profile-links"><Link href="/publications">View Publications</Link><Link href="/aplikasi">Explore Applications</Link></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="research-highlight">
        <div className="container research-highlight-grid">
          <div><span className="section-kicker">CURRENT RESEARCH</span><h2>Integrated research for career development forecasting</h2></div>
          <div><p>{profile.researchTitle}</p><div className="research-tags"><span>Predictive Analytics</span><span>Machine Learning</span><span>Explainable AI</span></div></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><div><span className="section-kicker">DOCTORAL JOURNEY</span><h2>Academic milestones</h2></div><Link href="/doctoral-journey">View timeline <ArrowRight size={15} /></Link></div>
          <div className="timeline-preview">
            {milestones.map((item, index) => (
              <article key={item.title}><div className="timeline-marker">{index + 1}</div><div><span>{item.category}</span><h3>{item.title}</h3><p>{item.status.replaceAll("_", " ").toLowerCase()} · {item.date}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section progress-section">
        <div className="container progress-grid">
          <div><span className="section-kicker">RESEARCH PROGRESS</span><h2>Progress is represented only when validated</h2><p>No research progress percentage is generated automatically. The values below are placeholders and must be confirmed by the administrator.</p></div>
          <div className="progress-card"><div className="progress-header"><span>Literature review</span><strong>Not entered</strong></div><div className="progress-track"><span style={{ width: "0%" }} /></div><p>Overall progress: <strong>Not entered</strong></p></div>
        </div>
      </section>

      <section className="section latest-section">
        <div className="container"><div className="section-heading"><div><span className="section-kicker">LATEST UPDATES</span><h2>Academic and research content</h2></div></div>
          <div className="latest-grid">
            <ContentCard title="Berita" href="/berita" items={news} empty="Belum ada berita yang dipublikasikan." />
            <ContentCard title="Artikel" href="/artikel" items={articles} empty="Belum ada publikasi yang ditambahkan." />
            <ContentCard title="Pengumuman" href="/pengumuman" items={announcements} empty="Tidak ada pengumuman aktif saat ini." />
            <ContentCard title="Aplikasi" href="/aplikasi" items={applications} empty="Belum ada aplikasi riset." />
          </div>
        </div>
      </section>

      <section className="sdg-section"><div className="container"><span className="section-kicker">POTENTIAL CONTRIBUTIONS</span><h2>Sustainable Development Goals</h2><p>This research is designed to explore potential connections with the following SDGs. These are potential contributions, not proven impacts.</p><div className="sdg-grid"><SDG number="4" title="Quality Education" /><SDG number="8" title="Decent Work" /><SDG number="9" title="Innovation" /><SDG number="10" title="Reduced Inequalities" /><SDG number="17" title="Partnerships" /></div></div></section>
    </main>
  );
}

function ContentCard({ title, href, items, empty }: { title: string; href: string; items: unknown[]; empty: string }) {
  return <article className="latest-card"><div className="latest-card-head"><h3>{title}</h3><Link href={href}>View all <ArrowRight size={14} /></Link></div><div className="empty-content"><CalendarDays size={22} /><p>{empty}</p></div></article>;
}

function SDG({ number, title }: { number: string; title: string }) {
  return (
    <article>
      <img src={`/sdg/sdg-${number}.svg`} alt={`United Nations Sustainable Development Goal ${number}: ${title}`} />
      <span>{title}</span>
    </article>
  );
}
