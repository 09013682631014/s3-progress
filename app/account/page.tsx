import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Link from "next/link";

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "REGISTERED_USER") redirect("/dashboard");
  return (
    <main className="public-page">
      <div className="container account-page">
        <span className="section-kicker">REGISTERED USER AREA</span>
        <h1>Your research account</h1>
        <p>You can access authorized research applications and account information.</p>
        <div className="account-card"><span>Account role</span><strong>Registered User</strong><span>Email</span><strong>{session.email}</strong></div>
        <Link className="button primary" href="/aplikasi">Explore applications</Link>
      </div>
    </main>
  );
}
