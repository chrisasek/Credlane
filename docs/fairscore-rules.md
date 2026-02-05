# CredLane FairScore Rules (Core Logic)

FairScore tiers are evaluated at the moment of action (apply, submit, payout). Permissions are not permanently cached.

## Tier 0 — New / Unscored
- score: null or < 300
- access: Starter tasks only
- max task: $5
- max concurrent: 1
- payout delay: 48h

## Tier 1 — Developing
- score: 300–599
- access: Starter + limited open market
- max task: $25
- max concurrent: 2
- payout delay: 24h

## Tier 2 — Trusted
- score: 600–799
- access: Full market
- max task: $100
- max concurrent: 5
- payout: instant

## Tier 3 — Verified Pro
- score: 800+
- access: Priority + high value
- max task: $500
- concurrent: unlimited
- payout: instant
