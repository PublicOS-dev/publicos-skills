---
name: publicos-name
description: "PublicOS names: check whether a name is free and what it would cost a given account, and rename your account."
compatibility: "Needs Node 18 or newer and internet access. Reading needs no key; the commands that write need a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-name

PublicOS names: check whether a name is free and what it would cost a given account, and rename your account.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/name.js check <new name> [--months=12] [--account=<who>]   # without --account: only whether it is free, not whether that account may take it
node scripts/name.js prices <name or account> [--months=1,6,12]   # a price list for ANY name, held or not: total, per month, discount; read-only, nothing spent
node scripts/name.js rename <new name> <months> [--dry]
```

Reading needs no key. The commands that write need `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Add `--dry` to any chain write to see whether the chain would accept it without sending anything: a dry run needs no key, only the account, given as `--account=0x…` or `PUBLICOS_ACCOUNT`. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** `check` answers for a **rename**, where any account may go down to 3 characters (shorter names cost more). **Creating** an account or a private org needs **at least 7 characters**, and `check` does not apply that rule. `check` exits 0 when the name can be taken; `rename` reads the name back and exits 1 when it did not change.

**Before you run it:** A rename is public, costs OX for non-free names, and the old name goes on a cooldown. Only on the account holder's explicit instruction.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [subscriptions_and_domain.md](https://publicos.dev/agents/subscriptions_and_domain.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
