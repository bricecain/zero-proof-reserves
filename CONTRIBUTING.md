# Contributing

Thanks for helping improve `Zero-Proof Reserves`.

## Setup

1. Install dependencies with `npm install`.
2. Install workspace contracts and generated clients with
   `npm run install:contracts`.
3. Use `npm run dev` for the local UI loop.
4. Run `npm run build` before opening a pull request.

## Coding Expectations

- Keep cryptography-related changes explicit and reviewable.
- Prefer small, deterministic helpers for proof construction and verification.
- Handle sensitive wallet-history data conservatively and avoid logging secrets
  or raw payloads.
- Match the existing Rust and TypeScript formatting conventions.

## Testing Expectations

- Add or update Soroban tests whenever proof logic, verification logic, or data
  handling changes.
- Add regression tests for malformed inputs, failed verification, and privacy
  boundary issues.
- Run `npm run lint`, `npm run typecheck`, and `npm run build` before asking
  for review.

## Scoped Issue Categories

Use one of these scopes when filing an issue:

- `crypto`: zk-SNARK/STARK integration, hashing, commitments, or verification
- `security`: vulnerability research, threat modeling, or hardening work
- `data-handling`: ingestion, retention, redaction, or serialization concerns
- `contracts`: Soroban logic, proof orchestration, or on-chain interfaces
- `frontend`: homepage copy, proof status UX, or wallet-flow changes
- `docs`: README, security policy, issue templates, or contributor guidance

## Pull Requests

- Link the issue number or describe the change clearly in the PR body.
- Include test output or note why a test update was not needed.
- Keep PRs focused on a single issue or cohesive change set.
