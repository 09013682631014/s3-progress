import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("academic identity is configured and contains no fabricated publication seed", async () => {
  const data = await readFile("lib/site-data.ts", "utf8");
  assert.match(data, /M\. Arief Rahman/);
  assert.match(data, /Politeknik Negeri Sriwijaya/);
  assert.match(data, /Universitas Sriwijaya/);
  assert.equal(/publication/.test(data) && /doi/.test(data), false);
});

test("Prisma schema includes core normalized academic and audit entities", async () => {
  const schema = await readFile("prisma/schema.prisma", "utf8");
  for (const model of ["AcademicProfile", "AcademicMilestone", "News", "Article", "Announcement", "ResearchApplication", "ActivityLog", "AuditLog"]) {
    assert.match(schema, new RegExp(`model ${model}\\b`));
  }
});

test("required public and protected routes exist", async () => {
  const routes = [
    "app/page.tsx",
    "app/login/page.tsx",
    "app/berita/page.tsx",
    "app/artikel/page.tsx",
    "app/pengumuman/page.tsx",
    "app/aplikasi/page.tsx",
    "app/dashboard/page.tsx",
  ];
  for (const route of routes) await readFile(route);
});

test("three account roles and anti-bot account flow are configured", async () => {
  const accounts = await readFile("lib/accounts.ts", "utf8");
  const login = await readFile("app/login/page.tsx", "utf8");
  const register = await readFile("app/api/auth/register/route.ts", "utf8");
  assert.match(accounts, /SUPER_ADMIN/);
  assert.match(accounts, /ADMIN/);
  assert.match(accounts, /REGISTERED_USER/);
  assert.match(login, /Create account/);
  assert.match(register, /captchaChallenges/);
  assert.match(register, /429/);
});
