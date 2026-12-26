# Known technical debt register (honest, not aspirational)
Last reviewed: 2026-12-26, on branch `student-hub-2.0`.

## Accepted, documented
1. **Read-after-write staleness (~2–40 s)** on central storage. Root cause: overwrites propagate through a cached read path. Mitigated (saves echo the payload; clients trust responses). Real fix is an immutable versioned-write design; deliberate decision to defer (live forms and Studio save flows never re-GET immediately, so users are unaffected).
2. **Throttle races**: the login lockout counter can lose an increment under concurrent failures (serverless concurrency on a shared store). Effect: occasionally a 6th failure is needed before lock. Acceptable for a coarse throttle.
3. **Token invalidation**: sessions are stateless signed cookies (7-day expiry). Logout clears the cookie but a stolen token stays valid until expiry. Fix needs a server-side token registry on every request (latency cost); deferred.
4. **Web3Forms key is client-visible** on landing-page fallback forms. That is the vendor's public-by-design model; server-side key now env-first.
5. **Upload cap reality**: the platform's request-body limit rejects decoded uploads above ~3.3 MB with a non-JSON 413 before the app's 4 MB check runs. The in-app check stays as defense in depth.
6. **`deployed_posts.js` + `sat_posts.json` uncommitted** on the working tree (post-campaign data, predates this directive; left untouched).

## Flagged, not debt
- Two courses marked `requires_confirmation` (AI in Business, Applied Business Psychology) need institutional confirmation before any marketing copy may feature them.
