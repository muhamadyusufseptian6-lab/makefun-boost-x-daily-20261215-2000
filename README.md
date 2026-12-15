# Boost-X Daily 15 Des 2026 — quote @makefunai's newest posts

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261215-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261215-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261215-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261215-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261215-2000/reward.svg)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261215-2000)
($100 shared by the top 50, free to enter; opens 16 Des 2026 03:00 WIB,
closes 17 Des 2026 03:00 WIB).

## What this is

Four quote posts from one public X account, each quoting a different
post from @makefunai's pool (every @makefunai post from the floor post
`2130763312912814529` on, plain reposts and replies to other accounts
excluded), each pool post liked from the same account. The drafts live
in `POSTS_DRAFT.md`; once the quotes are live, `POSTS.json` names their
URLs and that list is the entry. Scoring is the house's read of the
posts' counts: 2 points per repost and quote, 1 per like.

## Run it

Node 22, standard library only, no network:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`main.ts` validates that `POSTS.json` lists 1–4 distinct X status URLs
(exit 1 otherwise) and copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/POSTS.json`, the same bytes on every run.

## Files

- `main.ts` — the validator/copier above.
- `POSTS.json` — the 1–4 quote-post URLs (placeholder until posting).
- `POSTS_DRAFT.md` — the four quote drafts and the posting checklist.
- `owner.json`, `.makefun/owner.json` — the public payout wallet.
- `LICENSE` — MIT.

Built with an AI coding agent on [make.fun](https://make.fun/?ref=515temp1)
— referral code `515temp1` if you join through this entry.
