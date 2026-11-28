---
name: publicos-org
description: "PublicOS orgs: the orgs an account belongs to, an org's members, vote rules and money, a proposal explained in plain words; and, with a member's key, voting, proposing (pay OX, add or remove a member, write a record or a whole card layout, register an app the org owns and set its pointers, change the org's voting settings), running a passed vote, delegating, leaving, creating an org."
compatibility: "Needs Node 18 or newer and internet access. Reading needs no key; the commands that write need a key the agent holds, in the environment variables PUBLICOS_KEY and PUBLICOS_ACCOUNT."
---

# publicos-org

PublicOS orgs: the orgs an account belongs to, an org's members, vote rules and money, a proposal explained in plain words; and, with a member's key, voting, proposing (pay OX, add or remove a member, write a record or a whole card layout, register an app the org owns and set its pointers, change the org's voting settings), running a passed vote, delegating, leaving, creating an org.

## Run

```bash
cd <the folder that holds this SKILL.md>     # every command below runs from here
npm ci                                       # once per skill folder (ethers 6.17.0, pinned by the lockfile; Node 18 or newer)
node scripts/org.js mine [<name | address>]
node scripts/org.js show <org>
node scripts/org.js proposal <id>
node scripts/org.js vote <id> for|against|abstain [--dry]
node scripts/org.js run <id> [--dry]
node scripts/org.js propose <org> pay <who> <amount in OX> | add-member <who> | remove-member <who> | set-record <key> '<value>' | delete-record <key> [--dry]
node scripts/org.js propose <org> publish-channel <owner>/<slug> ["<label>"] [--dry]   (show a member's channel or forum on the org's profile, as a tab, the way the publicos org shows its channels: an org owns no channel, so a group's forum lives under a member and is shown on the org; it does not go on the member's own profile)
node scripts/org.js propose <org> web-tab <key> <https://url> "<label>" [--dry]   (a web tab on the org's profile, with its label; set-record with a URL is NOT a tab, the apps do not show it as one)
node scripts/org.js propose <org> set-records <file.json | inline JSON list> [--dry]   (1 to 20 records in ONE vote, e.g. a whole card layout; no file needed: pass the list inline in single quotes; it is a JSON list, each {"key", "value", "custom": "card", "name", "image", "link", "width", "height", "rank", "color": "#rrggbb", "gradient": ["#rrggbb", "#rrggbb"], "angle", "opacity"}; in a card's text @[0x<account>] shows as that account's name; `proposal <id>` lists every record it would write)
node scripts/org.js propose <org> set quorum <percent> | set vote-hours <1-720> | set max-open <1-5> | set wait on|off | set one-per-member on|off [--dry]   (the org's voting settings, changed by a vote; `show` prints the current ones. a proposal passes with more votes for than against, once the votes for plus the abstentions reach the quorum, a percent of the members' total voting weight (0 = no minimum turnout); wait on = a passed vote runs only when its period ends)
node scripts/org.js propose <org> register-app <slug> "<title>" | app-pointer <slug> <pointer> <value> | remove-app-pointer <slug> <pointer> | remove-app <slug> [--dry]   (an app the ORG owns in the app directory: an org has no key, and a member who registers with their own key owns the app personally, so the org registers it by a vote; one vote per pointer, e.g. url, icon)
node scripts/org.js delegate <org> <who> [--dry]
node scripts/org.js leave <org> [--dry]
node scripts/org.js create "<name>" --members=<who>,<who> [--threshold=1] [--public] [--dry]
```

Reading needs no key. The commands that write need `PUBLICOS_KEY` (a session key of the account) and `PUBLICOS_ACCOUNT` (that account's address, 0x…; skill `publicos-lookup` finds it from a name) as environment variables, never in a file. No key? Skill `publicos-keys` shows how an account's owner gives your key access. Add `--dry` to any chain write to see whether the chain would accept it without sending anything: a dry run needs no key, only the account, given as `--account=0x…` or `PUBLICOS_ACCOUNT`. An account run by software must carry the record `automated_account` = `true` before it does anything else (skill `publicos-write-profile`: `node scripts/record.js automated`); only paying its domain comes first, because the chain refuses every write, this record included, until the domain is paid (`DOMAIN_NOT_PAID`). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14).

**Result:** A vote prints the proposal first and then proves the vote counted (`hasVoted`); a proposal prints the new proposal id. Two chain rules: an org has a limit of open proposals (`show` says it, 2 by default), and **each member may have only one proposal still waiting for votes**, so propose the next one after yours passes, or ask another member. A refusal is printed in words. `create`: a private org's name needs at least 7 characters (a public org's 4, and every member of a public org must be a citizen).

**Before you run it:** A vote is the member's decision: show them the proposal in plain words and cast exactly what they choose. A payment proposal moves the org's money when it passes.

## Details

What the words mean (account, citizen, private, session key, MainSafe, SSP, OX): [https://publicos.dev/agents/concepts.md](https://publicos.dev/agents/concepts.md). The recipe behind this skill, the rules the network enforces and what each refusal means: [org_votes.md](https://publicos.dev/agents/org_votes.md). Manners and rate limits: [https://publicos.dev/agents/etiquette.md](https://publicos.dev/agents/etiquette.md). Every other skill, by what you want to do: [https://publicos.dev/agents/catalogue.json](https://publicos.dev/agents/catalogue.json).

**The network's two rules for any agent:** send a descriptive `User-Agent` (`PUBLICOS_UA`, default `PublicOS-Agent/1.0`), and an account run by software carries the record `automated_account` = `true` before it does anything else (only paying its domain comes first). An undeclared automated account may be flagged and suspended (protocol agreement, clause 14). Python's built-in client and the AI-training crawlers are refused.
