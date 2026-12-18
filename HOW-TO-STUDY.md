# How to study with interactive lessons

This repository includes the [`aula-interativa`](.claude/skills/aula-interativa/) skill, which
generates an HTML lesson about any subject: short screens, a single **Continue** button, animated
diagrams, mock-ups of the tool or situation, and practice with feedback. The finished lesson opens
in any browser.

## What you need

- [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) or another agent that
  supports skills, such as Codex.
- To generate lessons: Node.js 18 or newer, Playwright, Sharp and an installed Chrome or
  Chromium. The skill uses them to capture and review the screens before delivering. The next
  section installs them.
- To take a lesson: a browser.

The skill's internal guides are written in Portuguese, but the lesson it generates follows the
language you choose. The requests in this repository ask for English.

## Set up the tools (once)

From the repository root:

```bash
npm install              # installs Playwright and Sharp into ./node_modules (git-ignored)
npm run check:lessons    # checks Node.js, the packages and the browser, and opens it once
```

If the check finds no browser, install Google Chrome or run `npx playwright install chromium`.
The skill's scripts find `./node_modules` on their own, so there is nothing to configure.

When you open Claude Code in this folder, a [startup hook](.claude/settings.json) runs a quick
check ([`scripts/lesson-env.mjs`](scripts/lesson-env.mjs)). It stays silent when everything is
ready and tells you what is missing otherwise. It never installs anything by itself.

## How to generate a lesson

1. Clone this repository and open Claude Code in its folder. The skill lives in
   `.claude/skills/`, so Claude Code finds it automatically in this project.
2. Open the page of the topic you want to study and copy the block
   **Learn it with an interactive lesson**.
3. Paste it into Claude Code. For example:

```text
/aula-interativa English. I want to learn idempotency: a mobile app that retries a payment
after a timeout, how that charges twice, and how an idempotency key prevents the double
charge. Depth 2.
```

The skill only asks for what is missing: language, subject and depth.

| Depth | Scope | Screens |
|---|---|---|
| 1 | One core mechanism, one real case, one application | 10–14 |
| 2 | Mechanism, variations, a solved case, two practice exercises | 18–26 |
| 3 | Internal mechanisms, limits, operation, transfer to new cases | 30–40 |

## How to write a good request

The skill's [teaching guide](.claude/skills/aula-interativa/references/01-didatica.md) says that a
subject is not an objective. "Learn queues" describes a territory; "predict what happens when the
consumer is down for an hour" describes something you can demonstrate. That is why every request
in this repository includes:

- **a concrete case** with few entities (a payment, an account, an order);
- **an observable consequence** (a double charge, a wrong balance, a slow database);
- **the mechanism** you want to understand and **the variation** that changes the outcome.

To write your own, use the topic's **By the end, you can** section as the objective and pick a case
from your own work.

## Where lessons go

The skill produces each lesson in its own working folder, outside this repository. Do not commit
generated lessons or review captures here.
