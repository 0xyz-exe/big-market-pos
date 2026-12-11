# Security Policy

## Scope

This repository is maintained as an evolving project. No formal support window, security audit, or production-readiness guarantee is asserted.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/0xyz-exe/big-market-pos/security/advisories/new) (if enabled); otherwise request a private contact channel from the maintainer without posting vulnerability details publicly. Include the affected commit/version, reproducible steps, impact, and sanitized evidence. Do not include credentials or personal data. Coordinate disclosure with the maintainer; no fixed response or remediation SLA is promised.

## Deployment checklist

- Use unique secrets, disable debug output, enforce HTTPS, and restrict database access.
- Review authentication, authorization and validation before exposing the application to untrusted users.
- Run dependency audits and tests using a disposable database; back up and test restoration before deploying updates.
- Review branch isolation, cashier permissions, concurrent checkout, stock updates, and financial record integrity.

See [README.md](README.md) and [engineering status](docs/ENGINEERING-STATUS.md) for scope and verification gaps.
