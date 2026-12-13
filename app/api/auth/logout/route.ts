import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("arief_research_session", "", { httpOnly: true, path: "/", maxAge: 0 });
  response.cookies.set("arief_research_email", "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}
