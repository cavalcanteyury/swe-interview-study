# Debugging

Finding the cause of a bug systematically instead of guessing. Many multi-part interview
problems start with "this is broken, fix it", and code comprehension rounds ask you to debug
and optimize existing code.

## By the end, you can
- Reproduce a bug, form a hypothesis and test it before changing code.
- Narrow down the cause using logs, a debugger, tests and bisection.
- Fix the cause, not the symptom, and add a test that would have caught it.

## Before you start
[Testing](testing.md) and [codebase comprehension](codebase-comprehension.md).

## Why it matters in interviews
Debugging shows how you think under uncertainty. With AI, it also shows whether you can tell
when the assistant's fix is a guess.

## What to master
- Reproduce first; write the failing case down.
- Hypothesis → experiment → conclusion, one variable at a time.
- Reading stack traces and logs; using breakpoints.
- Bisection: in the input, in the code and in history (`git bisect`).
- Common classes: off-by-one, null or missing data, concurrency, time zones, caching,
  configuration.
- Performance debugging: measure before optimizing; profilers; query plans.

## Practice questions
- This endpoint fails for some users and not others. How do you start?
- The AI proposed a fix that makes the error disappear. How do you know it fixed the cause?
- This function got ten times slower after a change. How do you find out why?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn systematic debugging: a service that fails
only for some inputs, reproducing the bug, forming and testing hypotheses, bisecting and
writing the test that would have caught it. Depth 2.
```
