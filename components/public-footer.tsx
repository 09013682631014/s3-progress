import Link from "next/link";
import { profile, interests } from "@/lib/site-data";

export function PublicFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-name">{profile.name}</div>
          <p>{profile.position} · {profile.workplace}</p>
          <p>{profile.institution} · {profile.programme}</p>
        </div>
        <div><h3>Explore</h3><Link href="/berita">Berita</Link><Link href="/artikel">Artikel</Link><Link href="/pengumuman">Pengumuman</Link><Link href="/aplikasi">Aplikasi</Link></div>
        <div><h3>Research interests</h3>{interests.slice(0, 6).map((item) => <span className="footer-interest" key={item}>{item}</span>)}</div>
        <div><h3>Institutional</h3><a href={`mailto:${profile.email}`}>{profile.email}</a><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms-of-use">Terms of use</Link><Link href="/research-ethics">Research ethics</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Advancing Knowledge, Research, and Innovation.</span></div>
    </footer>
  );
}
