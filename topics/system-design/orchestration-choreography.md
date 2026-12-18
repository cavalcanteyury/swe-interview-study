# Orchestration, choreography and sagas

Coordinating a business flow that spans several services, either with a central coordinator or
through events, and undoing steps when something fails.

## By the end, you can
- Design the same flow both ways and compare coupling, visibility and failure handling.
- Write the compensating actions of a saga for a step that fails halfway.
- Explain how to trace a flow that crosses many services.

## Before you start
[Messaging](messaging.md) and [consistency](consistency.md).

## Why it matters in interviews
Flows like order → payment → delivery, or a credit approval, cross several services. The
difference between orchestration and choreography is a classic conceptual question.

## What to master
- Orchestration: one service coordinates the steps (for example a workflow engine). Easier to
  observe, more coupled.
- Choreography: each service reacts to events. More decoupled, harder to see the whole flow.
- Sagas and compensating actions.
- Traceability: correlation IDs and distributed tracing.
- When a choreographed flow grows into "event spaghetti".

## Practice questions
- What is the difference between an orchestrated and a choreographed system?
- Design a food-delivery order flow both ways and compare them.
- The payment was approved, but the restaurant rejected the order. How do you compensate?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn orchestration vs. choreography with sagas: a
food-delivery order that goes through payment, restaurant and courier, and what happens
when the restaurant rejects it after payment is approved. Depth 2.
```
