# Idempotency and deduplication

Making sure that repeating the same request or message does not repeat its effect, such as a
double charge. It shows up in every design with retries, queues or webhooks.

## By the end, you can
- Explain, with a timeline, how a timeout followed by a retry causes a double charge.
- Design an endpoint with an idempotency key and say where the key is stored and for how long.
- Make a queue consumer idempotent when messages are delivered more than once.

## Before you start
[APIs and HTTP](../fundamentals/apis-http.md) and [messaging](messaging.md).

## Why it matters in interviews
Networks fail, clients retry and queues deliver duplicates. Without idempotency, a timeout
becomes a duplicate payment. Experienced interviewers look for it early in any payments design.

## What to master
- Client-supplied idempotency keys: unique constraint, TTL, stored response.
- At-least-once vs. exactly-once delivery, and why the latter is really "at least once plus an
  idempotent consumer".
- Naturally idempotent operations (set a value) vs. non-idempotent ones (increment).
- Deduplication in queue consumers and webhook receivers.
- What to return when a retry arrives while the original request is still in progress.

## Practice questions
- Design the create-transfer endpoint so that the mobile app's retries are safe.
- Where do you store idempotency keys, and for how long?
- How does a queue consumer avoid processing the same payment event twice?
- A payment webhook arrived twice. What happens in your system?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn idempotency: a mobile app that retries a payment
after a timeout, how that charges twice, and how an idempotency key prevents the double
charge. Depth 2.
```
