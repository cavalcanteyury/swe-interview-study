# Data consistency and transactions

Keeping balances, limits and state correct under concurrency, failures and multiple services.
The central system design theme for anything that moves money.

## By the end, you can
- Point out where a flow needs strong consistency and where eventual consistency is fine.
- Show, with an example, how two concurrent operations corrupt a balance, and pick a
  mechanism that prevents it.
- Design a flow across two services that recovers when one step fails.

## Before you start
[Databases](../fundamentals/databases.md) and [concurrency](../fundamentals/concurrency.md).

## Why it matters in interviews
In financial products, inconsistent data becomes wrong money. Interviewers want to see that
you know where consistency is non-negotiable and what it costs.

## What to master
- ACID transactions, isolation levels and anomalies (dirty read, non-repeatable read,
  phantom, lost update).
- Pessimistic locking (`SELECT ... FOR UPDATE`) vs. optimistic concurrency (version,
  compare-and-set).
- Strong vs. eventual consistency; CAP and PACELC applied to a concrete case.
- Why to avoid distributed transactions (2PC) and the alternatives: sagas, outbox,
  compensation.
- Double-entry ledgers: immutable entries instead of overwriting a balance.
- Reconciliation: detecting and fixing divergence between systems.

## Practice questions
- How do you make sure two simultaneous purchases don't exceed a card limit?
- Should the balance be a column you update or derived from ledger entries? Why?
- One service debited the account, but the call to credit the other failed. Now what?
- Design a high-throughput, resilient distributed system that keeps data consistent.

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn consistency in money transfers: two concurrent
transfers from the same account, how the balance goes wrong, and how pessimistic locking,
optimistic concurrency and a ledger fix it. Depth 2.
```
