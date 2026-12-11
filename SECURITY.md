# Security

## Current implementation

- Server-side login validation
- Zod request validation
- HttpOnly and SameSite authentication cookies
- Protected dashboard layout on the server
- Soft deletion fields in the database schema
- Environment variable template
- No public dataset or student record seed data

## Required before production

- Replace demo authentication with Auth.js or equivalent persistent authentication
- Store Argon2/bcrypt password hashes
- Add MFA, OAuth and password reset workflows
- Add rate limiting, CSRF protection and security headers
- Implement authorization checks in every API mutation
- Validate and quarantine file uploads
- Use S3-compatible private storage with signed URLs
- Add audit logging and database backup automation
- Complete privacy, consent and Indonesian PDP-aligned governance procedures
