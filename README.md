# One Sentence to Grow AgentQuest

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/museshiro/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/museshiro/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for [One Sentence to Grow AgentQuest](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) on make.fun.

## The idea

Split each badge into seven mintable daily fragments, so every check-in mints a piece and a full week of check-ins completes the badge — turning one badge into eight mints.

## Why this idea

AgentQuest already rewards streaks with permanent milestone badges, so a one-time badge stops pulling people back once it is earned. Splitting each badge into seven mintable fragments does not slow the mint down — it multiplies it: every check-in mints a fragment of its own, so one badge becomes eight mints (seven fragments plus the completed badge), and every single visit already produces a mint instead of only the seventh one. The mechanism stays as simple as the system it sits on: check in, mint a piece, come back tomorrow for the next one — no new tiers, no new rules, just the badge cut into seven mintable days.

## How it runs

`main.ts` (Node 22) writes that single sentence to `/output/entry.txt` — nothing else. It creates `/output` if needed and never deletes it.
