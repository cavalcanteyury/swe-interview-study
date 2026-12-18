# Study path

The order below follows each topic's prerequisites: nothing uses a concept before it has been
studied. Behavioral topics and interview skills do not depend on the technical ones and can be
studied in parallel from the first week.

## Dependency map

```mermaid
flowchart LR
  OO[OOP and SOLID] --> DP[Design patterns]
  OO --> DDD
  OO --> CA[Clean architecture]
  CA --> T[Testing]
  CA --> CC[Codebase comprehension]
  T --> CC
  T --> DBG[Debugging]
  CC --> DBG
  T --> CR[Code review]
  DDD --> MS[Microservices]
  API[APIs and HTTP] --> MS
  DB[Databases] --> CACHE[Caching]
  DB --> CONS[Consistency]
  CONC[Concurrency] --> CONS
  API --> IDEM[Idempotency]
  MS --> MSG[Messaging]
  IDEM --> MSG
  MSG --> ORQ[Orchestration and sagas]
  CONS --> ORQ
  CLOUD[Cloud] --> SCALE[Scalability]
  DB --> SCALE
  CACHE --> SCALE
  MS --> RES[Resilience]
  CLOUD --> RES
  CONS --> FIN[Financial domain]
  IDEM --> FIN
  SCALE --> CLAS[Classic problems]
  MSG --> CLAS
  LLM[LLM concepts] --> CTX[Context engineering]
  CC --> PLAN[Planning and delegation]
  CC --> CTX
  CTX --> TOK[Token efficiency]
  CR --> VER[Verifying AI output]
  DBG --> VER
  PLAN --> VER
```

## Phases

### 1. Foundations
[OOP and SOLID](topics/fundamentals/oop-solid.md) →
[design patterns](topics/fundamentals/design-patterns.md) →
[APIs and HTTP](topics/fundamentals/apis-http.md) →
[databases](topics/fundamentals/databases.md) →
[concurrency](topics/fundamentals/concurrency.md) →
[algorithms](topics/fundamentals/algorithms.md) (in parallel, a little every day)

Prepares you for: [online assessment](stages/02-online-assessment.md),
[live coding](stages/04-live-coding.md).

### 2. Working with code
[Clean architecture](topics/fundamentals/clean-architecture.md) →
[testing](topics/fundamentals/testing.md) →
[functional programming](topics/fundamentals/functional-programming.md) →
[codebase comprehension](topics/fundamentals/codebase-comprehension.md) →
[debugging](topics/fundamentals/debugging.md) →
[code review](topics/fundamentals/code-review.md)

Prepares you for: [take-home](stages/03-take-home.md),
[pair programming](stages/06-pair-programming.md). Finish this phase by building one of the
[practice projects](topics/system-design/financial-domain.md#practice-projects).

### 3. Working with AI
[LLM concepts](topics/ai-assisted/llm-concepts.md) →
[planning and delegation](topics/ai-assisted/planning-and-delegation.md) →
[context engineering](topics/ai-assisted/context-engineering.md) →
[verifying AI output](topics/ai-assisted/verifying-ai-output.md) →
[token efficiency](topics/ai-assisted/token-efficiency.md)

Prepares you for: [AI-assisted coding](stages/05-ai-assisted-coding.md). Finish this phase with
[the repository round](stages/05-ai-assisted-coding.md#practice-the-repository-round).

### 4. Architecture
[DDD](topics/fundamentals/ddd.md) →
[microservices](topics/fundamentals/microservices.md) →
[your stack's internals](topics/fundamentals/stack-internals.md)

Prepares you for: [technical deep dive](stages/07-technical-deep-dive.md).

### 5. System design
[cloud](topics/system-design/cloud.md) →
[caching](topics/system-design/caching.md) →
[scalability](topics/system-design/scalability.md) →
[idempotency](topics/system-design/idempotency.md) →
[consistency](topics/system-design/consistency.md) →
[messaging](topics/system-design/messaging.md) →
[orchestration and sagas](topics/system-design/orchestration-choreography.md) →
[resilience](topics/system-design/resilience.md) →
[financial domain](topics/system-design/financial-domain.md) →
[classic problems](topics/system-design/classic-problems.md)

Prepares you for: [system design](stages/08-system-design.md). Finish with
[the marketplace that went down](stages/08-system-design.md#practice-the-marketplace-that-went-down).

### In parallel, from the start
[Thinking out loud](topics/interview-skills/thinking-out-loud.md),
[defending decisions](topics/interview-skills/defending-decisions.md),
[interviewing in English](topics/interview-skills/interviewing-in-english.md) and all the
[behavioral topics](README.md#topics).

Prepares you for: [recruiter screen](stages/01-recruiter-screen.md),
[behavioral](stages/09-behavioral.md), [hiring manager](stages/10-hiring-manager.md).

## Suggested pace

One phase every one or two weeks, with an hour a day. For each topic:

1. Read the page and check whether you can already do what "By the end, you can" lists.
2. If not, generate the topic's [interactive lesson](HOW-TO-STUDY.md).
3. Answer the practice questions out loud, recording yourself.
4. Go back to the topic's objective and check again.
