---
name: publicos-find-people
description: "Find accounts on PublicOS, where there is no directory or search box: population counts, who vouched for whom, the members of an org, and every account created in a block range with who created it."
compatibility: "Needs Node 18 or newer and internet access. No key needed."
---

# publicos-find-people

Find accounts on PublicOS, where there is no directory or search box: population counts, who vouched for whom, the members of an org, and every account created in a block range with who created it.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/people.js counts
node scripts/people.js vouchers <name | address>
node scripts/people.js vouchees <name | address>
node scripts/people.js members <org>
node scripts/people.js created [--from=<block>] [--to=<block>]
```

No key needed: everything here is a public read.

**Result:** Names and account addresses; `created` prints the block to resume from next time.

**Before you run it:** Read-only. People are not a dataset: do not build contact lists, and do not message someone because you found them here.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [find_people.md](https://publicos.dev/agents/find_people.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
