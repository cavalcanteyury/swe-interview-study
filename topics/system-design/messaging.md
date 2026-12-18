# Messaging and event-driven architecture

Queues, topics and brokers (Kafka, RabbitMQ, SQS) to decouple services and absorb spikes. One
of the most frequent themes in both conceptual questions and system design.

## By the end, you can
- Decide whether a flow should be synchronous or asynchronous and justify it.
- Explain how partitions and keys preserve the order of events for the same entity.
- Design retries, a dead-letter queue and an outbox for a flow that cannot lose events.

## Before you start
[Microservices](../fundamentals/microservices.md) and [idempotency](idempotency.md).

## Why it matters in interviews
Almost every large system uses asynchronous communication. "Have you worked with queues?"
quickly turns into trade-offs about ordering, failure and consistency.

## What to master
- Queue (point to point) vs. topic (pub/sub); Kafka vs. RabbitMQ vs. SQS/SNS in model,
  ordering and retention.
- Partitions, consumer groups and ordering by key.
- Delivery guarantees, acks, retries with backoff, dead-letter queues.
- The outbox pattern to publish events consistently with the database.
- When **not** to go async: when the user needs the answer now.
- Backpressure, and how a queue absorbs spikes.

## Practice questions
- Have you worked with queues? In what situation, and why?
- How do you implement event-driven communication with a broker like Kafka or RabbitMQ?
- Why make the create-transfer endpoint asynchronous? What are the pros and cons?
- How do you keep the events of one account in order?
- A batch notification job crashed halfway. How do you parallelize it and resume where it
  stopped?
- The consumer was down for an hour. What happens when it comes back?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn messaging: an order that emits events to
payment and notification services, how a queue decouples them, what happens when the
consumer goes down and how outbox and dead-letter queues prevent lost events. Depth 2.
```
