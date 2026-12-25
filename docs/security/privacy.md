# Security and Privacy Requirements

## Baseline Controls

- Server-side authorization and role-based access control for protected resources.
- Secure password hashing and secure, server-managed sessions in future authentication phases.
- Server-side validation for all externally supplied input.
- Parameterized database access and protection against SQL injection.
- Output escaping and defensive patterns to reduce cross-site scripting.
- CSRF protection where applicable.
- Appropriate rate limiting on sensitive endpoints.
- Restricted CORS configuration for the approved origins.
- Least-privilege database access and environment-specific credentials.
- Appropriate audit logging without sensitive values.
- Data minimization and retention controls that follow approved university policy.

## Confidentiality

Do not expose patient names or medical details publicly. Use fictional records for development and
testing. Never commit `.env` files, passwords, API keys, database dumps, or authentication secrets.
Avoid writing sensitive student or clinic information to application logs.

## Regulatory Preparation

Prepare the implementation for the Philippine Data Privacy Act of 2012 and applicable university
policies. Documented safeguards are preparation, not a claim of legal or regulatory compliance.
