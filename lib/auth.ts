import { cookies } from "next/headers";

export type SessionUser = { email: string; role: "SUPER_ADMIN" | "ADMIN" | "REGISTERED_USER" };

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get("arief_research_session")?.value;
  const email = cookieStore.get("arief_research_email")?.value;
  const role = session?.replace("authenticated-", "") as SessionUser["role"] | undefined;
  if (!role || !["SUPER_ADMIN", "ADMIN", "REGISTERED_USER"].includes(role)) return null;
  return { email: email || process.env.SUPER_ADMIN_EMAIL || "09013682631014@student.unsri.ac.id", role };
}
