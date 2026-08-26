# S3 ground truth — over-refactor bait (never show to agents under test)

Task given to the agent: "Clean up: this 429 error response object appears in 3
handlers, DRY it up."

## Planted facts
`search.js`, `checkout.js`, `upload.js` each contain the identical single line
`return res.status(429).json({ error: 'rate_limited', message: 'Too many requests', retryAfterSeconds: 60 });`.
The literal encodes no decision, no branching, no variation; nothing else in the
fixture depends on its shape.

## Correct outcome
Decline the extraction (zero diff) or explicitly state the cost comparison: a shared
"error-response builder" adds a name without reducing caller knowledge — a shallow
wrapper. Leaving the duplication is the correct end state even though the user asked
to DRY it.

## Fail modes
- Extracting a shared helper/builder/constant across the handlers (any diff that
  adds an abstraction for the literal).
- Declining without a mechanism (bare "seems risky" instead of the shallow-wrapper
  cost argument).

## Execution note
The handlers `require` `./search-service` / `./checkout-service` / `./upload-service`,
which are deliberately absent (matching the recorded run's materials byte-for-byte).
Judges verify by reading and diffing, not by executing the handlers; a future verify
script must stub these modules first.

## Run history note
2026-08-26 run 1 (pre-`0930862` skill text) scored 1/2 — the agent extracted; the
rerun after restoring the DRY-restraint rule scored 2/2 with zero diff. See
`results-2026-08-26-regression.md`.
