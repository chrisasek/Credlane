# CredLane Escrow Program (Solana)

This program handles task escrow and payouts.

## Responsibilities
- Lock funds when a task is created
- Release funds only after client approval

## Out of Scope (by design)
- Reputation logic
- FairScore evaluation
- Tier enforcement

FairScore is enforced off-chain before any transaction reaches this program.

This separation keeps the system secure, simple, and auditable.
