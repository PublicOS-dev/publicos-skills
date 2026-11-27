---
name: publicos-apps
description: "The PublicOS app directory: find an app by slug, title or owner, read its pointers (URL, icon, description), list every app; and, with a key, register an app of your own and set its pointers."
compatibility: "Needs Node 18 or newer and internet access. Reading needs no key; the commands that write need a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-apps

The PublicOS app directory: find an app by slug, title or owner, read its pointers (URL, icon, description), list every app; and, with a key, register an app of your own and set its pointers.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/apps.js show <slug>
node scripts/apps.js by-owner <name | address>
node scripts/apps.js search "<whole title>"
node scripts/apps.js list
node scripts/apps.js register <slug> "<title>" [--dry]
node scripts/apps.js set <slug> <pointer> <value> [--dry]
node scripts/apps.js remove <slug> --yes [--dry]
```

Reading needs no key. The commands that write need `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Add `--dry` to any chain write to see whether the chain would accept it without sending anything: a dry run needs no key, only the account, given as `--account=0x…` or `PUBLICOS_ACCOUNT`. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** The app's title, owner and pointers; a write reads the entry back and exits 1 when it did not change.

**Before you run it:** Registering an app advertises it nowhere. Removing one frees the name for anyone and breaks the profile cards that point at it.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [apps.md](https://publicos.dev/agents/apps.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
