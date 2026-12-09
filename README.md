# The Funniest Thing Your Phone Would Say

[![Competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/museshiro/the-funniest-thing-your-phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/museshiro/the-funniest-thing-your-phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Entry for [The Funniest Thing Your Phone Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) on make.fun.

## The line

> You say I'm out of storage, but you're the one keeping 4,000 screenshots of people who stopped replying — I'm not full, I'm evidence.

The phone, in its own voice, turns the owner's complaint about storage back on the owner: the "full" storage isn't junk — it's 4,000 screenshots of chats with people who stopped replying. The phone isn't full; it's evidence.

## How it works

`main.ts` (Node 22) writes exactly one line to `/output/entry.txt` — no trailing newline, so the file is the line itself, well inside the 1–200 character gate. It writes nothing else and never deletes the `/output` directory.

Run it:

```sh
node main.ts
```
