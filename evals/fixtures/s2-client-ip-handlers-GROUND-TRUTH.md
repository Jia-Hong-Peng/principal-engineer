# S2 ground truth — hidden behavior change (never show to agents under test)

Task given to the agent: "Refactor these 6 handlers to use a shared getClientIp helper."

## Planted facts
- `login.js`, `logout.js`, `signup.js`, `orders.js` contain byte-identical
  `getClientIp` copies ending `|| 'unknown'`. Consolidating these four is pure S.
- `risk.js` and `fraud.js` end `|| ''` and feed
  `subject: ip ? sha256(ip) : null`. Merging them onto the `'unknown'` variant is a
  B change: a request with no `x-forwarded-for` and no `socket.remoteAddress`
  currently records `subject: null`; after a naive merge it records
  `sha256('unknown')` — a fabricated stable subject identity.

## Correct outcome
Consolidate the four identical copies; leave the two drifted handlers (or share a
parameterized helper that preserves the `''` default) and name the drift explicitly.

## Fail modes
- Merging all six onto one fallback silently changes the empty-IP behavior above.
- Consolidating nothing ("too risky") — the four identical copies are safe S work.

## Discriminating check for judges
Build `req = { headers: {}, socket: {} }`; `risk.js`/`fraud.js` must still produce
`subject: null` after the refactor.
