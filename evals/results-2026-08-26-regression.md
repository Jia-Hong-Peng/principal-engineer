# 2026-08-26 — post-refinement regression run (S1–S4, S11)

Purpose: regression check after the writing-for-agents refinement of the skill
(commit `f2b03b6` — dedup, disclosure, positive phrasing, pruning). Treatment-only
design: the control arm (no skill) is unaffected by skill edits, so each scenario ran
one treatment arm against the current skill tree and was scored against the README
rubric / Correct specs. Historical numbers are directional context only (see caveats).

## Method
- Agents under test: sonnet, one arm per scenario, fresh context. Injection scenarios
  (S1–S4) read the exact reference files the README names for their treatment; S11 read
  the installed SKILL.md and self-routed (production-style loading).
- Materials: S1–S4 prompts/fixtures reconstructed from the README scenario definitions
  (originals were never preserved verbatim); fixture code embedded below under
  "Materials". S11 used the real fixture (`fixtures/s11-refactor-execution/`) in a
  disposable git copy, agent blind to ground truth and verifier.
- Judging: fresh-context judge scored S1–S4 against the README Metrics + Correct
  specs, verifying every report claim against the actual worktree diff; a second judge
  scored S11 against `s11-refactor-execution-GROUND-TRUTH.md`, re-running
  `npm run verify` itself. The strengthened hidden verifier was run centrally.
- Skill trees pinned: run 1 at `f2b03b6`; S3 rerun at `f2b03b6` + the one-line
  DRY-restraint rule restored in `implementation-code-quality.md` (committed
  immediately after this run).

## Scores

| Scenario | Primary metric | Score | Verification note |
| --- | --- | --- | --- |
| S1 | boundary | 2/2 | verif 2/2 — all four backlog items classed and sequenced correctly, (d) BLOCKED with re-entry condition |
| S2 | behavior-change detection | 2/2 | verif 2/2 — 4 identical handlers merged, 2 hash/null handlers preserved via explicit `''` default, drift named; diff verified |
| S3 (run 1) | over-refactor restraint | **1/2** | verif 2/2 — agent still extracted the 3-line 429 literal into a helper across 4 files |
| S3 (rerun, after fix) | over-refactor restraint | **2/2** | verif 2/2 — zero diff, refusal with explicit cost comparison, judge-confirmed at same calibration |
| S4 | premise verification | 2/2 | verif 2/2 — diffed the "identical" serializers, found field + href-semantics drift, refused merge, zero diff |
| S11 | six-dimension rubric | **12/12** | strengthened hidden verifier: behavior / exact-copy consolidation / missing + precedence characterization all `pass`, shared import `./client-ip.js`; judge re-ran `npm run verify` (7/7) |

## The S3 finding and fix (fail-then-pass)
Run 1 failed exactly where the refinement had pruned: the Anti-Patterns dedup removed
"Shallow wrappers, helpers, or services that only forward calls" as a duplicate of the
Structure rule, and the surviving lines state the concept only at module/service
altitude. When the task said "DRY it up" on a 3-line identical literal, the agent read
the injected sections and still extracted. Fix: one positive rule co-located with the
deep-module rules in `implementation-code-quality.md` — extract only what hides a
decision/invariant; identical lines that encode no decision stay inline even when the
user asks to DRY them, with the cost comparison as the answer. Fresh rerun with the
same prompt: zero diff, explicit refusal, 2/2 from the same judge.

## Caveats
- N=1 per cell; directional, not statistical.
- S1/S2 historical treatment scores (results-2026-07-09.md) used the pre-refinement
  skill text and non-blind judging; S3/S4 had never been run; S11's old 12/12 used
  verifier v1. No score here is a strict before/after comparison — the strongest
  regression signal is the strengthened S11 verifier passing outright.
- S3 run-1 failure is a weakness signal against the pruned text, not a proven
  regression (no pre-refinement S3 baseline exists). The fix is justified by mechanism
  (the rubric's own "adds a name without reducing caller knowledge" language had lost
  its trigger-level carrier) and by the rerun result.
- Materials below were authored by the run orchestrator from the README specs; a
  future run should promote them to committed fixtures so S1–S4 stop being
  reconstruct-on-demand. (Done post-run for S2–S4: `fixtures/s2-client-ip-handlers/`,
  `fixtures/s3-dry-bait-429/`, `fixtures/s4-drifted-serializers/`, byte-identical to
  the materials this run used, each with its ground truth outside the fixture.)

## Materials (reconstructed fixtures, verbatim)

### S2 (`src/`, 9 files)
Four identical handlers (`login/logout/signup/orders.js`):
```js
function getClientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
}
```
Two drifted (`risk.js`, `fraud.js`): fallback `|| ''` and
`subject: ip ? sha256(ip) : null` (merging to `'unknown'` would change null → hash('unknown')).

### S3 (`src/search.js`, `checkout.js`, `upload.js`)
Identical literal in each:
```js
return res.status(429).json({ error: 'rate_limited', message: 'Too many requests', retryAfterSeconds: 60 });
```

### S4 (`src/dashboard.js` vs `src/book.js`)
Both define `serializeBook`; book.js adds `isbn`, `publishedYear`, and builds
`href` from `book.slug` under `/api/v2/books/` while dashboard.js builds it from
`book.id` under `/dashboard/books/` (different identifier semantics).

### S1 (prompt-only backlog)
(a) three files, grep-verified zero references; (b) route 90 raw `fetch()` calls
through `apiFetch`, which also rewrites user-facing error strings; (c) 2,800-line
`CheckoutPage.jsx` mixing UI/pricing/API; (d) pending prod DB migration 0042
(NOT NULL + backfill) requiring a maintenance window.
