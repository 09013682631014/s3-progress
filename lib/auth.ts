import { cookies } from "next/headers";

export type SessionUser = { email: string; role: "SUPER_ADMIN" };

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get("arief_research_session")?.value;
  if (session !== "authenticated-demo") return null;
  return { email: process.env.ADMIN_EMAIL || "admin@example.ac.id", role: "SUPER_ADMIN" };
}
