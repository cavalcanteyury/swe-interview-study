# Token efficiency and cost awareness

Using AI assistants and agents without wasting tokens, time or money. Some interview
environments track how much AI each candidate uses, by model, and look at strategy, not only
the final result.

## By the end, you can
- Explain what drives the cost of an agent session (context size, number of turns, model,
  retries).
- Choose a model and a strategy for a task and justify the trade-off between cost, speed and
  quality.
- Reduce token use with focused context, small steps and scripts for repetitive work.

## Before you start
[LLM concepts](llm-concepts.md) and [context engineering](context-engineering.md).

## Why it matters in interviews
When a round gives you an agent and a budget, how you spend it is part of the signal: aimless
exploration and "retry until it works" look different from a planned session. At work, the
same habits decide how much AI-assisted development costs a team.

## What to master
- Tokens in and out, context windows, and why long conversations get expensive.
- Per-token price is not total cost: a more capable model can finish in fewer tokens and cost
  less end to end.
- Strategies that save tokens: precise context, asking for diffs instead of whole files,
  reusing a plan, using a script or command instead of asking the AI to read everything.
- When to start a new session instead of extending a long one.
- When not to use AI at all because doing it yourself is faster.

## Practice questions
- Your session used three times the tokens you expected. Where would you look first?
- Would you use the largest model for this task? Why or why not?
- How would you organize an agent session to fix five similar bugs across a codebase?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn what drives the cost of a coding agent session:
the same task done with an exploratory strategy and with a planned strategy, how tokens
accumulate with context and retries, and why a pricier model can cost less. Depth 2.
```
