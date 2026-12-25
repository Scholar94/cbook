# Security Specification & Red Team Test Matrix

## Data Invariants
1. Every document under `/users/{userId}` and its subcollections (`progress`, `students`) is readable and writable **only** by the verified authenticated user matching `userId`.
2. Every write requires `request.auth != null && request.auth.token.email_verified == true`.
3. Every document creation validates exact required/allowed keys (`hasAll` + `hasOnly`), preventing shadow fields.
4. Every update enforces `isValid[Entity](incoming())`, `affectedKeys().hasOnly(...)`, immutable `ownerId`/`uid`/`createdAt`, and server `request.time` timestamps.
5. `certificates/{verifyCode}` allows single-document `get` by exact code (no PII stored) for verification, forbids `list` queries (prevents scraping), and restricts `create`/`delete` to the verified owner.
6. Default-deny catch-all closes every unrecognised path.

## Dirty Dozen Malicious Payloads
1. **Unauthenticated read of `/users/alice`** -> DENIED (`request.auth == null`).
2. **Cross-user read of `/users/alice` by `bob`** -> DENIED (`isOwner('alice')` false).
3. **Cross-user write to `/users/alice/progress/state` by `bob`** -> DENIED.
4. **Shadow field injection** on `/users/alice` (`{ ..., isAdmin: true }`) -> DENIED (`hasOnly`).
5. **Unverified email write** (`email_verified: false`) -> DENIED.
6. **Spoofed `ownerId`** on `/users/alice/students/s1` (`ownerId: 'bob'`) -> DENIED.
7. **Out-of-range score** (`attendance: 99` or `finalExam: -5`) -> DENIED.
8. **Oversized string poisoning** (`name` > 60 chars, `note` > 200 chars, or ID > 128 chars) -> DENIED.
9. **Client-forged timestamp** (`createdAt: '2020-01-01'`) -> DENIED (`== request.time`).
10. **Unbounded array injection** (`readModules` with 50 items) -> DENIED (`size() <= 25`).
11. **Certificate list scraping** (`list /certificates`) -> DENIED (`allow list: if false`).
12. **Mutating immutable `createdAt` or `verifyCode`** on update -> DENIED.
