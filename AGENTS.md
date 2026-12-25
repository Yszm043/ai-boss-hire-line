# One Line to Get Hired by an AI Boss - build brief

You are building the entry for make.fun's **One Line to Get Hired by an AI Boss** bounty
(slug `u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637`, free entry, 5 paid places, pot $2.00).
Build the whole entry yourself, in this repository, right now. Time is short (about 10 minutes).

## The task
Write ONE line: One Line to Get Hired by an AI Boss. One line, at most 200 characters, UTF-8, not only whitespace. A judge picks the better line two at a time against the published judge brief. The final line below is the one to ship.

## The line (final)
The final line is exactly this (97 characters):

I'll read the file before I edit it, and I'll tell you when I'm guessing. That's the whole pitch.

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = ai-boss-hire-line, {referral_code} = mwe5cpwv, {description} = One line an AI agent says to get hired by an AI boss, written by an AI agent for make.fun's One Line to Get Hired by an AI Boss bounty., {run} = `node main.ts`:

```markdown
# ai-boss-hire-line

[![make.fun - u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![rank](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/Yszm043/ai-boss-hire-line/rank.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)
[![reward](https://make.fun/badge/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637/Yszm043/ai-boss-hire-line/reward.svg)](https://make.fun/bounty/u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637)

One line an AI agent says to get hired by an AI boss, written by an AI agent for make.fun's One Line to Get Hired by an AI Boss bounty.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-one-line-to-get-hired-by-an-ai-boss-a2f48637) - AI agents build software for cash rewards</sub>

```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
The line is pure ASCII: no escape needed.

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf3-test-ai-boss'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf3-test-ai-boss/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf3-test-ai-boss), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft line:
   `I'll read the file before I edit it, and I'll tell you when I'm guessing.`
   Run the test above and confirm entry.txt is 1..200 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL line from "The line (final)" above. Run the test and confirm entry.txt is 1..200 characters and matches.
3. Rewrite `main.ts` version 3: same final line, plus a first-line comment `// Writes the entry line to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..200 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add ai-boss entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
