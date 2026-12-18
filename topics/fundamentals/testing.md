# Automated testing

The testing pyramid: unit, integration and end-to-end tests.

## By the end, you can
- Pick the right test level for each part of a system.
- Test a business rule without a database or network.
- Describe what runs in the pipeline before a deploy and what blocks it.

## Before you start
[Clean architecture](clean-architecture.md) helps make code testable.

## Why it matters in interviews
A take-home without tests is often rejected, and "how would you test this?" appears in every
technical stage. With AI assistants, tests are also how you verify generated code.

## What to master
- The testing pyramid and the cost of each level.
- Mocks, stubs and fakes; the risk of testing implementation instead of behavior.
- Integration tests with databases and queues (test containers).
- Contract tests between services.
- Tests in CI/CD; static analysis.

## Practice questions
- Which testing frameworks do you know? What does your testing process look like, from the
  pyramid to the pipeline?
- How would you test a card's limit rule?
- Which tests run before a production deploy?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn the testing pyramid with one case: a card-limit
rule tested as a unit, as an integration with the database and as a contract with
another service, and what each level catches. Depth 1.
```
