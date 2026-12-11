import { NextResponse } from "next/server";
import { z } from "zod";
import { builtinAccounts, registeredAccounts, verifyPassword } from "@/lib/accounts";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Email atau kata sandi tidak valid." }, { status: 400 });

  const email = parsed.data.email.toLowerCase();
  const builtin = builtinAccounts.find((account) => account.email.toLowerCase() === email);
  const registered = registeredAccounts.get(email);
  const validBuiltin = builtin?.password ? parsed.data.password === builtin.password : false;
  const validRegistered = registered?.passwordHash ? verifyPassword(parsed.data.password, registered.passwordHash) : false;
  const account = validBuiltin ? builtin : validRegistered ? registered : null;
  if (!account) {
    return NextResponse.json({ error: "Email atau kata sandi tidak sesuai." }, { status: 401 });
  }

  const response = NextResponse.json({ user: { email: account.email, name: account.name, role: account.role } });
  response.cookies.set("arief_research_session", `authenticated-${account.role}`, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  response.cookies.set("arief_research_email", account.email, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
