# Take-home assignment

A small project delivered within a few days. It evaluates code organization, testing, decisions
and written communication, and often becomes the basis for later stages.

## What it is
You get a brief and between 72 hours and two weeks to deliver a working program. A common format
is a command-line program that reads operations from standard input, applies business rules and
writes the result to standard output. Other times it is an API or a small application.

## Why it matters more than it seems
The take-home often **does not end at delivery**: the next stage is defending the code, extending
it live in [pair programming](06-pair-programming.md) or using it as the starting point for
[system design](08-system-design.md). Code you do not fully understand becomes a problem later.
That includes code an AI wrote for you.

## What is usually evaluated
- Clear domain modeling and separation of responsibilities.
- Tests for the rules and at least one end-to-end test.
- A README explaining choices, trade-offs and what was left out.
- Easy to run: short instructions, ideally with Docker.
- Language: when the choice is free, prefer the one you know best.
- AI policy: some companies allow AI in take-homes, others ask you not to use it, and some
  ask you to disclose how you used it. Follow the rules and be transparent.

## Related topics
[Financial domain](../topics/system-design/financial-domain.md) ·
[Functional programming](../topics/fundamentals/functional-programming.md) ·
[Clean architecture](../topics/fundamentals/clean-architecture.md) ·
[Testing](../topics/fundamentals/testing.md) ·
[Defending decisions](../topics/interview-skills/defending-decisions.md)

## How to prepare
- Keep your own project template (structure, tests, Docker, README) in your language.
- Write the README as if it were your first conversation with the interviewer.
- Before the next stage, reread your code and list three likely extensions.

## Practice
Build one of the [practice projects](../topics/system-design/financial-domain.md#practice-projects)
in at most four hours. Then ask someone (or an AI) for three new requirements and implement them
without rewriting everything.

> Do not publish full briefs or solutions of real take-homes when the company asks for
> confidentiality.

> **Safety:** fake recruiters send malicious repositories disguised as take-homes. Verify the role
> on the company's official site and run unknown code only in a disposable container or virtual
> machine.
