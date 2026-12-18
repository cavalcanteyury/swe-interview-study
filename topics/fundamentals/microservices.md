# Microservices vs. monolith

The benefits, costs and problems of splitting a system into services. One of the most frequent
conceptual topics in technical interviews.

## By the end, you can
- List the costs of microservices and how to mitigate each one.
- Plan the gradual extraction of part of a monolith (Strangler Fig, API gateway).
- Say when **not** to split, considering team size and maturity.

## Before you start
[DDD](ddd.md) and [APIs and HTTP](apis-http.md).

## Why it matters in interviews
The question is rarely "what is it", but "what problems does it bring and how do you solve them".

## What to master
- Benefits: independent deploys, independent scaling, team autonomy.
- Costs: network, distributed consistency, observability, integration testing, operations.
- The modular monolith as an alternative.
- Synchronous (REST, gRPC) vs. asynchronous (events) communication.
- Database per service and its consequences.
- Team prerequisites: CI/CD, observability and easy deploys before multiplying services.
- Supporting patterns: API gateway, BFF, service discovery, circuit breaker.

## Practice questions
- What are microservices? How are they different from a monolith?
- What are the downsides of microservices, and how do you mitigate each one?
- Is it worth splitting out a very busy part (like the catalog) to scale only what is needed? How
  do you route between the monolith and the new service?
- When would you **not** split a system into services?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn to extract a service from a monolith: a store's
catalog moved behind an API gateway with the Strangler Fig pattern, and the costs that
show up after the split. Depth 2.
```
