import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { captchaChallenges } from "@/lib/accounts";

export async function GET() {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 2;
  const token = randomBytes(24).toString("hex");
  captchaChallenges.set(token, { answer: a + b, expiresAt: Date.now() + 10 * 60 * 1000 });
  return NextResponse.json({ token, question: `${a} + ${b} = ?` });
}
