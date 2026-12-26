# Student Hub 2.0 — Repair & Status Report
Date: 2026-12-26 · Branch: `student-hub-2.0` · Production untouched (verified: prod calendar content identical to its pre-work snapshot)

## What changed on this branch (each commit traceable and tested on the preview)
| Commit | What it does |
|---|---|
| e45da80 | Central data contract: every client now reads/writes through one `sh-api.js` layer (`/api/data?file=`), mandatory backups with retry + `backup_failed`, timing-safe secret compare |
| 4a43b19 | Course/awarding-body reconciliation: all 16 courses verified against GBS's own live course pages; two unverifiable courses marked `requires_confirmation`, not invented; institutions.json rewritten with the exact routes |
| 581967c | Saves return the written payload; approvals UI trusts the response (read-after-write on central storage is eventually consistent) |
| e55b0cb | Security hardening (details below) |
| 9bf1812 | Automated regression suite (`tests/regression.mjs`, `tests/browser-smoke.mjs`) |

## Security hardening (commit e55b0cb)
- Login brute-force lockout: 5 failed attempts per username+IP in 15 minutes locks that pair for 15 minutes (`429 locked`), shared via central storage.
- Password hashing upgraded PBKDF2-SHA256 60k → 600k iterations with transparent migration on next login. Existing logins keep working; verified live (three consecutive logins around the rehash).
- Origin checks on all mutating endpoints (cross-origin writes get `403 bad_origin`; verified live).
- Media uploads: real 4 MB cap, magic-byte validation of declared type (verified live), platform rejects larger bodies with 413.
- Web3Forms key read from `WEB3FORMS_KEY` env first (founding key kept as fallback so live forms never break). Note: the key is public-by-design on the client fallback form.
- Enquiry endpoint: coarse per-IP throttle (20/10 min) + origin check. Enquiries stay stored encrypted and editor-only to read.
- AI assistant's institution list corrected to match the verified dataset (adds Oxford Brookes).
- All 500 handlers stop echoing internal exception text.

## Course data reconciliation (commit 4a43b19)
All 16 courses cross-checked against GBS's live course pages on 2026-12-26. Verified: Construction Management, Computing, Project Management, Psychology with Counselling (FY) and both MScs → Bath Spa; Accounting & Financial Management, Business & Tourism Management, Business & Digital Transformation (FY) → Canterbury Christ Church; Global Business & Entrepreneurship (FY) → Oxford Brookes; Global Business Management (FY) → University of Suffolk; 4 HNDs → Pearson. `BSc (Hons) AI in Business` and `BA (Hons) Applied Business Psychology` are **not** in GBS's current catalogue: marked `requires_confirmation`, kept in the dataset, flagged rather than guessed or deleted.

## Known defect found and mitigated (not fully eliminated)
Central storage reads are eventually consistent: a GET right after a successful POST can serve the previous version for roughly 2–40 seconds (measured on the preview; writes always land). Mitigation shipped: saves echo the exact written payload (`{ok, saved, data}`), clients trust the response, and the regression suite polls through the window. Fully eliminating the window would need an immutable-write design; see KNOWN-DEBT.md.

## Verified end state of the data
Calendar: 49 original entries, no test residue (byte-compared against the pre-test snapshot). Content: 49 cards, no test residue. Backups were taken before every write cycle.

## Test evidence
- Stage B acceptance: 13/16 pass first run; the 3 fails were the read-after-write window, re-tested with polling → all pass (writes visible within ~15–20 s, restore lands, zero residue).
- Stage C: throttle lock engages (429), legacy hash migrates transparently, cross-origin writes blocked, media type/size checks enforced, enquiry guards active.
- Production site: HTTP 200 throughout; no production writes made.

## Owner actions needed (the only two)
1. GitHub credential: the saved token lacks the `workflow` scope, so GitHub refuses to accept `.github/workflows/student-hub-regression.yml` and secret writes. Update the credential (Wajo git-credential form) and Fo finishes: push the workflow, set the `TEST_USER`/`TEST_PASS` secrets (test identity `sh_regression` already created on the preview), and watch the first run.
2. Production promotion decision: branch `student-hub-2.0` is ahead of `main` (8e02ac3) by the five commits above. Nothing moves to production until explicitly approved.

## Remaining known work (tracked, not hidden)
- Stage E: full Studio module-by-module audit (11 modules) — data layer verified; UI modules still to audit.
- Stage D part 2: the Actions run itself (blocked on item 1 above); browser smoke is non-blocking until hardened.
- Stage F: marketing integrations beyond the enquiry pipeline.
- Media library UI: 4 MB cap is now enforced; client messaging to be updated to match.
