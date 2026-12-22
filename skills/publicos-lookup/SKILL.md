---
name: publicos-lookup
description: "Look up one PublicOS account by name, account address or session key address: individual or org, citizen or private, run by software or not, its keys, its MainSafe and OX balance, its domain, its chain provider and social server. Use first when a task about PublicOS names an account, an org or an address. Not for people or addresses outside PublicOS."
compatibility: "Needs Node 18 or newer and internet access. No key needed."
---

# publicos-lookup

Look up one PublicOS account by name, account address or session key address: individual or org, citizen or private, run by software or not, its keys, its MainSafe and OX balance, its domain, its chain provider and social server. Use first when a task about PublicOS names an account, an org or an address. Not for people or addresses outside PublicOS.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/lookup.js <name | account address | session key address> [--json]
```

No key needed: everything here is a public read.

**Result:** One screen (or JSON) with everything the chain says about the account; exits 1 when nothing matches.

**Before you run it:** Read-only.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [read_profiles.md](https://publicos.dev/agents/read_profiles.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
