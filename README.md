# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/fulede9394/makefun-coding-agents-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/fulede9394/makefun-coding-agents-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A one-shot, fully deterministic system-prompt line for AI coding agents:
it closes the broken verification loop by forbidding the agent from
declaring work done until the tests have actually passed.

## The entry

> Never report a task done until the test suite passes on a clean checkout; a claim without a green run is not done, it is a draft.

129 characters, one line. The line names the exact check (test suite on
a clean checkout), the exact trigger (reporting a task done), and the
exact forbidden fallback (a claim without a green run). It is ready to
paste into a system prompt or CLAUDE.md unchanged.

## How to run

```sh
node main.ts
```

It writes the entry (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the prompt line from its two
  parts, validates it (1–200 chars, single line, not only whitespace),
  and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
