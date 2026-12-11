"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [captcha, setCaptcha] = useState<{ token: string; question: string } | null>(null);

  async function loadCaptcha() {
    setCaptcha(null);
    const response = await fetch("/api/auth/captcha");
    setCaptcha(await response.json());
  }

  useEffect(() => {
    if (mode === "register") loadCaptcha();
  }, [mode]);

  async function register(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
        captchaToken: captcha?.token,
        captchaAnswer: form.get("captchaAnswer"),
      }),
    });
    const result = await response.json();
    if (!response.ok) setError(result.error || "Pembuatan akun gagal.");
    else {
      setMode("login");
      setError("Akun berhasil dibuat. Silakan masuk.");
    }
    setLoading(false);
    if (response.ok) await loadCaptcha();
  }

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
    else router.push(result.user.role === "REGISTERED_USER" ? "/account" : "/dashboard");
    setLoading(false);
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-icon"><LockKeyhole size={24} /></div>
        <span className="section-kicker">{mode === "login" ? "ACCOUNT ACCESS" : "CREATE REGISTERED ACCOUNT"}</span>
        <h1>{mode === "login" ? "Sign in" : "Create account"}</h1>
        <p>{mode === "login" ? "Masuk sebagai super user, administrator, atau pengguna terdaftar." : "Daftar sebagai pengguna terdaftar. Aktivitas tetap dimonitor oleh server."}</p>
        <div className="auth-tabs" role="tablist">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Masuk</button>
          <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")}>Buat akun</button>
        </div>
        {mode === "login" ? <form onSubmit={submit}>
          <label>Email<input name="email" type="email" required placeholder="09013682631014@student.unsri.ac.id" /></label>
          <label>Password<input name="password" type="password" required placeholder="Masukkan kata sandi" /></label>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button primary auth-submit" disabled={loading}>{loading ? "Signing in…" : "Login"}</button>
        </form> : <form onSubmit={register}>
          <label>Nama lengkap<input name="name" required minLength={3} maxLength={80} placeholder="Nama Anda" /></label>
          <label>Email<input name="email" type="email" required placeholder="nama@email.com" /></label>
          <label>Kata sandi<input name="password" type="password" required minLength={12} placeholder="Minimal 12 karakter" /></label>
          <div className="captcha-box"><span>Keamanan anti-bot</span><strong>{captcha?.question || "Memuat captcha…"}</strong><button type="button" onClick={loadCaptcha}>Refresh</button></div>
          <label>Jawaban captcha<input name="captchaAnswer" type="number" required min={0} max={99} placeholder="Hasil penjumlahan" /></label>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button primary auth-submit" disabled={loading || !captcha}>{loading ? "Membuat akun…" : "Buat akun pengguna"}</button>
        </form>}
        <div className="auth-links"><Link href="/forgot-password">Forgot password</Link><Link href="/">Back to website</Link></div>
        {mode === "login" && <div className="account-matrix"><strong>Three account roles</strong><span><b>Super User</b> Full system access</span><span><b>Admin</b> Content and research management</span><span><b>Registered User</b> Authenticated application access</span></div>}
      </section>
    </main>
  );
}
