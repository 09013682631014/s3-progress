import { NextResponse } from "next/server";
import { z } from "zod";
import { captchaChallenges, hashPassword, registeredAccounts, registrationAttempts } from "@/lib/accounts";

const registerSchema = z.object({
  name: z.string().trim().min(3).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(12).max(128),
  captchaToken: z.string().length(48),
  captchaAnswer: z.coerce.number().int().min(0).max(99),
});

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || "local";
  const now = Date.now();
  const attempts = (registrationAttempts.get(ip) || []).filter((time) => now - time < 15 * 60 * 1000);
  if (attempts.length >= 3) {
    return NextResponse.json({ error: "Terlalu banyak percobaan. Coba lagi dalam 15 menit." }, { status: 429 });
  }
  attempts.push(now);
  registrationAttempts.set(ip, attempts);

  const parsed = registerSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Lengkapi data dan kata sandi minimal 12 karakter." }, { status: 400 });

  const challenge = captchaChallenges.get(parsed.data.captchaToken);
  captchaChallenges.delete(parsed.data.captchaToken);
  if (!challenge || challenge.expiresAt < now || challenge.answer !== parsed.data.captchaAnswer) {
    return NextResponse.json({ error: "Captcha tidak valid atau sudah kedaluwarsa." }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  if (registeredAccounts.has(email)) return NextResponse.json({ error: "Email sudah terdaftar." }, { status: 409 });

  registeredAccounts.set(email, {
    name: parsed.data.name,
    email,
    role: "REGISTERED_USER",
    passwordHash: hashPassword(parsed.data.password),
  });
  return NextResponse.json({ ok: true, role: "REGISTERED_USER" }, { status: 201 });
}
