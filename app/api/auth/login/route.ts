import { NextResponse } from "next/server";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Email atau kata sandi tidak valid." }, { status: 400 });

  const email = process.env.ADMIN_EMAIL || "admin@example.ac.id";
  const password = process.env.ADMIN_PASSWORD || "admin-demo-password";
  if (parsed.data.email.toLowerCase() !== email.toLowerCase() || parsed.data.password !== password) {
    return NextResponse.json({ error: "Email atau kata sandi tidak sesuai." }, { status: 401 });
  }

  const response = NextResponse.json({ user: { email, role: "SUPER_ADMIN" } });
  response.cookies.set("arief_research_session", "authenticated-demo", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
