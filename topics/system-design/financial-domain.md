# Financial domain problems

Transaction authorization, chargebacks, credit decisions, cashback, capital-gains tax,
payment acquiring. Banks and fintechs often use their own domain in take-homes and system
design.

## By the end, you can
- Write the state machine of a financial flow (a card purchase, a chargeback).
- Implement an event processor that applies rules and reports violations.
- Explain how the same flow changes when it runs at large scale.

## Before you start
[Consistency](consistency.md), [idempotency](idempotency.md) and
[functional programming](../fundamentals/functional-programming.md) (useful for pure rules).

## Why it matters in interviews
Knowing the domain vocabulary saves a lot of time: you spend the interview on the design, not
on understanding the problem.

## What to master (vocabulary and flows)
- Card authorization: available limit, violation rules, high-frequency transactions, duplicate
  transactions.
- Chargebacks: disputes, deadlines, process states.
- Credit decisions: data collection, scoring, decision, explainability.
- Cashback and points: calculation, delayed credit, reversal.
- Capital-gains tax on stocks: weighted average price, accumulated losses, exemptions.
- Payment rails and acquiring: card networks, instant payments, settlement.

## Practice questions
- Design the flow of an algorithm for a given financial problem (for example, the tax due on a
  sequence of buys and sells).
- Design a chargeback system that works at large scale.
- Design a credit-decision architecture.
- Redesign a cashback system that no longer scales.

## Practice projects
- **Authorizer:** reads account operations from standard input, applies rules (limit,
  frequency, duplicates) and prints the account state with the list of violations.
- **Tax calculator:** reads stock buy and sell operations and computes the tax due on each
  sale, with average price and loss carry-forward.

Build each one with tests, a README that explains your decisions and a one-line command to run.

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn how a card purchase is authorized: available
limit, violation rules and duplicate transactions, following a sequence of purchases on
one account. Depth 2.
```
