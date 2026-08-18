# Security Architecture & Policies

## 1. Authentication & Session Security
- **Email-Only Identity**: Passwordless sessions generated with cryptographic session tokens.
- **Session Isolation**: Users cannot view or mutate another user's history or saved bookmarks.
- **Unverified Identity Limitation**: System treats unverified emails with appropriate data scoping.

## 2. API & Data Protection
- **Input Validation**: Strict Pydantic schemas on all endpoints.
- **SQL Injection Prevention**: Full SQLAlchemy ORM parameterized queries.
- **XSS Protection**: Frontend sanitization and React JSX automatic HTML escaping.
- **CORS & Rate Limiting**: Controlled API origins and endpoint throttling.
- **Zero API Key Leakage**: No proprietary AI API keys are exposed to client-side code.
