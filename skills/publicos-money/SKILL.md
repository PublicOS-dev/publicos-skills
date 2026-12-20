---
name: publicos-money
description: "An account's money on PublicOS: OX in its MainSafe, its service balance and monthly fees, what it can claim, what it owes; the history of payments in and out with names, Safes and transaction hashes; one transaction looked up by its hash; and, with a key, claiming what is owed to the account."
compatibility: "Needs Node 18 or newer and internet access. Reading needs no key; the commands that write need a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-money

An account's money on PublicOS: OX in its MainSafe, its service balance and monthly fees, what it can claim, what it owes; the history of payments in and out with names, Safes and transaction hashes; one transaction looked up by its hash; and, with a key, claiming what is owed to the account.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/money.js balance <name | address>
node scripts/money.js history <name | address> [--days=N | --from=<block>]   # default: the whole history
node scripts/money.js tx <transaction hash>
node scripts/money.js claim [--dry]
```

Reading needs no key. The commands that write need `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Add `--dry` to any chain write to see whether the chain would accept it without sending anything: a dry run needs no key, only the account, given as `--account=0x…` or `PUBLICOS_ACCOUNT`. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** Amounts in OX. `history` gives each payment its transaction hash (`tx 0x…`) and the other side's Safe, and prints the block to resume from; `tx` says whether a transaction went through, when, and every OX payment in it with the payer's and payee's Safes and names: everything a payment receipt names. `claim` reads the claimable amount back and exits 3 when there was nothing to claim.

**Before you run it:** `claim` only moves money INTO the account's own MainSafe. To pay someone use `publicos-send-ox`.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [send_ox.md](https://publicos.dev/agents/send_ox.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
