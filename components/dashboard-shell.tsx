"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, UserRound, Route, Newspaper, FileText, Megaphone, Boxes, Database, BrainCircuit, ScanSearch, Image, Folder, Users, ShieldCheck, ChartNoAxesCombined, Search, Settings, ScrollText, ArchiveRestore, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const items = [
  ["Overview", "/dashboard", LayoutDashboard],
  ["Doctoral Journey", "/dashboard/doctoral-journey", Route],
  ["Academic Profile", "/dashboard/profile", UserRound],
  ["Research Profile", "/dashboard/research", ScanSearch],
  ["News", "/dashboard/berita", Newspaper],
  ["Articles", "/dashboard/artikel", FileText],
  ["Announcements", "/dashboard/pengumuman", Megaphone],
  ["Applications", "/dashboard/aplikasi", Boxes],
  ["Datasets", "/dashboard/datasets", Database],
  ["Models", "/dashboard/models", BrainCircuit],
  ["Explainable AI", "/dashboard/explainable-ai", ScanSearch],
  ["Human Feedback", "/dashboard/human-feedback", Users],
  ["Media Library", "/dashboard/media", Image],
  ["Documents", "/dashboard/documents", Folder],
  ["Users", "/dashboard/users", Users],
  ["Roles", "/dashboard/roles", ShieldCheck],
  ["Analytics", "/dashboard/analytics", ChartNoAxesCombined],
  ["SEO", "/dashboard/seo", Search],
  ["Settings", "/dashboard/settings", Settings],
  ["Audit Logs", "/dashboard/audit-logs", ScrollText],
  ["Backup", "/dashboard/backup", ArchiveRestore],
] as const;

export function DashboardShell({ email, children }: { email: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  return (
    <div className="dashboard-shell">
      <aside className={open ? "dashboard-sidebar open" : "dashboard-sidebar"}>
        <Link className="dashboard-brand" href="/"><span>AR</span><strong>Research CMS</strong></Link>
        <nav aria-label="Dashboard navigation">
          {items.map(([label, href, Icon]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? "active" : ""}><Icon size={17} /><span>{label}</span></Link>)}
        </nav>
        <button className="sidebar-logout" onClick={logout}><LogOut size={17} /> Logout</button>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-topbar"><button className="dashboard-menu" onClick={() => setOpen(!open)} aria-label="Toggle dashboard menu">{open ? <X size={21} /> : <Menu size={21} />}</button><span>Academic management workspace</span><div className="dashboard-user"><span>{email.slice(0, 1).toUpperCase()}</span><p><strong>Administrator</strong><small>{email}</small></p></div></header>
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  );
}
