---
name: publicos-send-ox
description: "Pay another PublicOS account in OX, by name or account address, from the account's MainSafe to theirs; simulates first and proves the payment by its Transfer event."
compatibility: "Needs Node 18 or newer and internet access, and a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-send-ox

Pay another PublicOS account in OX, by name or account address, from the account's MainSafe to theirs; simulates first and proves the payment by its Transfer event.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/send_ox.js <payee: name or account address> <amount in OX> [--dry]
```

Needs `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Without both, the script stops and nothing is written. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** Prints who is paid and both Safes, then the transaction and whether the Transfer event is present; exits 1 when nothing moved.

**Before you run it:** Moves money and cannot be undone. Only on the account holder's explicit instruction, amount and payee confirmed every time.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [send_ox.md](https://publicos.dev/agents/send_ox.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
