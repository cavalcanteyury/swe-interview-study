# Resilience, availability and observability

What happens when a dependency goes down, slows down or answers wrongly, and how you find out
before your users do.

## By the end, you can
- Prioritize actions on a system that is down: what stabilizes it now and what can wait.
- Protect a service from a slow dependency with timeouts, retries and a circuit breaker.
- Set up database high availability with replicas in different zones.
- Say which metrics, logs and traces you need to understand a failure.

## Before you start
[Microservices](../fundamentals/microservices.md) and [cloud](cloud.md).

## Why it matters in interviews
In distributed systems, something is always failing. Interviewers want to see that you think
about the unhappy path, not only the happy one.

## What to master
- Timeouts, retries with exponential backoff and jitter.
- Circuit breakers, bulkheads, fallbacks; graceful degradation.
- Redundancy, availability zones, replicas and failover.
- Observability: metrics, logs, APM, distributed tracing (OpenTelemetry), alerts.
- Typical distributed-systems problems: clocks, network partitions, duplicated or reordered
  messages.

## Practice questions
- What are the characteristics of a distributed architecture, and what problems does it bring?
- The site is down. Do you start by reorganizing the infrastructure, or do something with
  immediate effect first?
- How do you make the database highly available with replicas in different zones or regions?
- Which tools would you use for APM and distributed tracing, and how would you monitor the
  database?
- The fraud-check service got slow. Do you approve or decline purchases in the meantime?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn resilience: a checkout that depends on a fraud
service that becomes slow, how timeouts, retries with backoff and a circuit breaker change
the behavior, and how tracing shows where the latency is. Depth 2.
```
