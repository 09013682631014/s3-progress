# M. Arief Rahman — Doctoral Research Journey

Production-oriented academic personal and research website built with Next.js App Router, React, TypeScript, Prisma, and PostgreSQL. The public portal includes the academic profile, doctoral journey, research overview, news, articles, announcements, application modules, publications, and institutional policy pages.

## Academic identity

The configured identity is M. Arief Rahman, Lecturer and Researcher at Politeknik Negeri Sriwijaya and a Doctoral Student in Computer Science at Universitas Sriwijaya, Indonesia.

No publication, achievement, supervisor, research result, dataset, or performance metric is fabricated. Profile images and progress fields are placeholders until the administrator provides verified data.

## Local setup

Requirements:

- Node.js 22+
- PostgreSQL 16+
- npm

```sh
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

Configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the demo login. The current demo login is a secure-boundary starter, not production authentication.

## Database

```sh
createdb doctoral_research
DATABASE_URL='postgresql://postgres:postgres@localhost:5432/doctoral_research' npx prisma generate
DATABASE_URL='postgresql://postgres:postgres@localhost:5432/doctoral_research' npx prisma migrate dev --name init
```

Docker alternative:

```sh
docker compose up --build
```

The Prisma schema includes academic profile, education, experience, milestones, content, announcements, applications, media, users, roles, permissions, research entities and audit models.

## Quality checks

```sh
npm run lint
npx prisma validate
npm run build
npm test
```

## Authentication status

The included demo login validates environment credentials and sets an HttpOnly, SameSite session cookie. Before production use, replace it with Auth.js or another production authentication provider, hash passwords, add password recovery, MFA, OAuth, CSRF/rate-limit controls, and persistent RBAC sessions.

## Demo account roles

The MVP includes three account levels:

- **Super User**: full access to dashboard and system administration.
- **Admin**: content and research management access.
- **Registered User**: account area and authorized application access.

Configure these values with environment variables:

```text
SUPER_ADMIN_EMAIL=09013682631014@student.unsri.ac.id
SUPER_ADMIN_PASSWORD=<long-random-password>
ADMIN_EMAIL=admin@unsri.ac.id
ADMIN_PASSWORD=<long-random-password>
USER_EMAIL=user@unsri.ac.id
USER_PASSWORD=<long-random-password>
```

Account registration is available from `/login`, creates only Registered User accounts, uses an arithmetic captcha, expires challenges after 10 minutes, and applies a 3-attempt-per-IP registration limit. The captcha is suitable for a demo but must be replaced with Turnstile, reCAPTCHA, or an equivalent managed anti-bot service before public production deployment.

## Research data status

The repository includes architecture and placeholders for:

- Integrated dataset management
- Predictive analytics
- Explainable AI
- Graduate career analysis
- Human-in-the-loop review

Real training, dataset access and prediction features must remain disabled until validated data, ethics approvals and trained/evaluated models exist.

## Deployment

- Deploy Next.js to Vercel or another Node hosting platform.
- Provision managed PostgreSQL and migrate with Prisma.
- Store media in S3-compatible object storage.
- Set all secrets through environment variables.
- Enable HTTPS and a restrictive Content Security Policy.
- Use GitHub Actions for lint, tests and migrations.
- Keep raw research and student data out of public repositories.
