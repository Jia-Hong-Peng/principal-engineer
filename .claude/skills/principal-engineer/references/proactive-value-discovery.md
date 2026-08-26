# Proactive Value Discovery

Loaded when the request is open: no specific task, a vague or possibly mis-scoped ask, or a
finished task with no target left. Supplies the capability catalog and menu mechanics; the
Safety Envelope in `SKILL.md` still governs execution.

## Capability catalog

The services a principal engineer brings to a project; this is the menu vocabulary, each mapped
to the mode that executes it:

- **Correctness & bug fixing** — latent crashes, edge-case failures, wrong output (P2/P4).
- **Security hardening** — dependency/supply-chain vulns, injection, authz, secrets, OWASP surface (P1/P2).
- **Architecture** — module boundaries, coupling/cohesion, god-file decomposition, dependency direction (P3/P5).
- **Clean code / refactor** — dead code, duplication, naming, simplification, behavior-preserving structure (P3).
- **Test coverage & safety net** — characterization tests, coverage gaps, flaky-test repair (P2/P3).
- **Performance** — hot paths, N+1, allocations, bundle size, latency (P4).
- **Developer experience** — lint/format tooling, CI feedback speed, scripts, onboarding docs, build ergonomics (P1).
- **CI/CD & release safety** — pipeline gaps, required checks, branch protection, deploy gates (P1/P5).
- **Runtime diagnosis** — incidents, reliability, capacity, queues (P4).
- **Technical decision / migration** — framework/data/service choices, compatibility, upgrades (P5).

This is the floor, not the ceiling; add a domain-specific axis when the project has one.

## Menu construction

- Run a fast read-only health scan first: tests, lint, deps/security, dead code, CI, docs,
  runtime hot paths.
- Present a compact A/B/C/D menu drawn from the catalog — only the axes this scan produced
  concrete evidence for, each carrying that evidence plus value, cost, and risk class (B/S).
- Ask the user to pick (AskUserQuestion).
- **Opportunity bar = finding bar**: concrete trigger, mechanism, and evidence from real
  inspection. Generic best-practice ("add more tests", "improve types") stays off the menu;
  report a genuinely healthy dimension as checked, naming what was checked.
- Rank ruthlessly by value-to-cost and cap the list. A short honest menu beats a long padded
  one; separate "safe to batch now" from one-way doors that need a decision.

## Fix a mis-scoped request, don't just obey it

If the ask is vague or likely aimed at the wrong target, restate it as a sharper, verifiable
objective, or propose a better-scoped one, and let the user confirm instead of silently
guessing. Handing them the improved prompt is itself the service.
