# APIs and HTTP

API design, HTTP verbs and status codes, versioning and alternatives (gRPC, GraphQL).

## By the end, you can
- Design the resources, verbs and status codes of a small API.
- Evolve an API without breaking old clients.
- Say which HTTP verbs are idempotent and why that matters.

## Before you start
Basic HTTP (request, response, headers).

## Why it matters in interviews
Every service exposes or consumes APIs. It appears in multiple-choice assessments and at the
start of technical conversations.

## What to master
- What makes an API RESTful; resources, verbs and status codes.
- Idempotency of verbs (see [idempotency](../system-design/idempotency.md)).
- Pagination, versioning, contracts and backward compatibility.
- Authentication and authorization (tokens, OAuth).
- REST vs. gRPC vs. GraphQL; BFFs for different clients.

## Practice questions
- What is a RESTful API?
- How do you evolve an API used by old app versions you do not control?
- Which status code do you return when a client repeats an already processed request?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn to design a REST API: resources, verbs and status
codes for a shopping cart, and how to version it without breaking the old mobile app.
Depth 1.
```
