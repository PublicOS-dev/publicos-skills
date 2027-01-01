---
name: publicos-my-data
description: "Take everything a PublicOS account keeps on its social server out in one file: channels, posts, comments, lists, public and private files, the home page. Use for a backup, before changing social server, or after a subscription ended and before the server deletes the data."
compatibility: "Needs Node 18 or newer and internet access, and a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-my-data

Take everything a PublicOS account keeps on its social server out in one file: channels, posts, comments, lists, public and private files, the home page. Use for a backup, before changing social server, or after a subscription ended and before the server deletes the data.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/pack.js [--out=<path>]
```

Needs `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Without both, the script stops and nothing is written. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** Writes `publicos-my-data-<day>.tar` and prints its size and which server signed it. Any program that opens a tar reads it: `data.json` first, then the files. To move to another social server, join it, then give it the file in the app: Account, "Take my data with me", "Bring a file in" (there is no script for that half yet). The other server refuses the whole file if one of your uploads has no signature of yours: run `node scripts/upload.js sign` (skill publicos-upload) first. Private messages are not in it.

**Before you run it:** It changes nothing on the server. The file holds private things: private channels and files, and your lists. Our servers make 2 packs for an account in 30 days (`PACK_LIMIT` says when the next one can be made); asked again within 24 hours, it is the same pack and does not count. It works after a subscription ended, while the server still keeps the data: 30 days on ours.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [subscriptions_and_domain.md](https://publicos.dev/agents/subscriptions_and_domain.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
