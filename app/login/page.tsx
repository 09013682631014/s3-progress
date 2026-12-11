"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form)),
    });
    const result = await response.json();
    if (!response.ok) setError(result.error || "Login gagal.");
    else router.push("/dashboard");
    setLoading(false);
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-icon"><LockKeyhole size={24} /></div>
        <span className="section-kicker">ADMINISTRATOR ACCESS</span>
        <h1>Sign in to dashboard</h1>
        <p>Kelola profil akademik, konten, perjalanan doktoral, dan modul riset.</p>
        <form onSubmit={submit}>
          <label>Email<input name="email" type="email" required placeholder="admin@example.ac.id" /></label>
          <label>Password<input name="password" type="password" required placeholder="Masukkan kata sandi" /></label>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button primary auth-submit" disabled={loading}>{loading ? "Signing in…" : "Login to dashboard"}</button>
        </form>
        <div className="auth-links"><Link href="/forgot-password">Forgot password</Link><Link href="/">Back to website</Link></div>
        <div className="demo-account">Demo: gunakan <code>ADMIN_EMAIL</code> dan <code>ADMIN_PASSWORD</code> dari environment.</div>
      </section>
    </main>
  );
}
