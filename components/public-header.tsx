"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";

export function PublicHeader() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Berita", "/berita"],
    ["Artikel", "/artikel"],
    ["Pengumuman", "/pengumuman"],
    ["Aplikasi", "/aplikasi"],
  ];

  return (
    <header className="public-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Beranda M. Arief Rahman">
          <span className="brand-mark">AR</span>
          <span><strong>M. Arief Rahman</strong><small>Doctoral Research Journey</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <Link href="/">Home</Link>
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="header-tools">
          <Link className="icon-link" href="/search" aria-label="Cari"><Search size={18} /></Link>
          <span className="language-switch" aria-label="Bahasa"><strong>ID</strong><i /><span>EN</span></span>
          <Link className="login-link" href="/login">Login</Link>
          <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Tutup menu" : "Buka menu"}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Navigasi mobile">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
        </nav>
      )}
    </header>
  );
}
