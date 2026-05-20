# Authentication Flows

1. User submits email and password to `POST /api/auth/login`.
2. API validates credentials with bcrypt.
3. API signs short-lived access token and longer-lived refresh token.
4. Client stores access token in memory and refresh token in a secure cookie in production.
5. API middleware validates `Authorization: Bearer <token>`.
6. RBAC middleware checks route-level roles.

## Security roadmap

- Add refresh-token rotation with device sessions.
- Add TOTP or email OTP for two-factor authentication.
- Persist session revocation and login anomaly detection.
- Use CSRF protection for cookie-authenticated browser requests.
