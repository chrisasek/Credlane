# CredLane — Reputation-Gated Task Marketplace

**Tagline:** Earn trust. Unlock work. Get paid.

CredLane is a task marketplace where **on-chain reputation directly controls access to work, earning limits, and payout speed** using **FairScale FairScore**.

> If FairScore is removed, CredLane cannot function.

## Live
- App: (coming)
- Demo video: (coming)
- X/Twitter: (coming)

---

## Problem
Marketplaces fail when they can’t tell who to trust:
- fake accounts
- low-quality submissions
- payment disputes

In web3, wallet creation is free, making it worse.

## Solution
CredLane uses FairScore as the gatekeeper:
- who can apply
- how much they can earn
- how fast they get paid

New wallets start in a **Starter Lane** to build reputation safely.

---

## FairScore Integration (Core Logic)
FairScore is used at every critical decision point:
- application eligibility
- max task value
- concurrent task limits
- payout delay vs instant payout

Rules: see [`docs/fairscore-rules.md`](docs/fairscore-rules.md)

### Authentication
CredLane proxies all FairScale API requests through the backend.

All FairScale endpoints require authentication via the `fairkey` header.
This key is stored securely in the backend environment and never exposed to the frontend.

If the FairScale API is unavailable or the key is missing, users are safely defaulted
to the Starter Lane (Tier 0) to prevent risk.

---

## Architecture
- `apps/web` — Next.js frontend
- `apps/api` — Backend enforcing FairScore rules
- `contracts` — Escrow smart contract
- `packages/shared` — Shared rule engine and types
- `docs` — Architecture, rules, demo script

---

## Business Model
- 5–10% fee on completed tasks
- Reduced fees for high FairScore users
- Future: employer subscriptions for premium task visibility

---

## Traction (will update)
- Users:
- Completed tasks:
- Total value paid:

---

## Getting Started
Details will be added as the project ships.
