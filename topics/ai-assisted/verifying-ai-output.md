# Verifying AI output

Reviewing, running and testing what the AI generates before trusting it. Interviewers watch
this more closely than anything else in an AI-assisted round.

## By the end, you can
- Review a generated diff line by line and explain what every part does.
- Run and test after each meaningful change, before moving on.
- Find the subtle bugs AI tends to introduce (edge cases, off-by-one, type coercion,
  concurrency, error handling).
- Decide when generated code is ready to be a pull request and when it is still a draft.

## Before you start
[Testing](../fundamentals/testing.md), [code review](../fundamentals/code-review.md) and
[debugging](../fundamentals/debugging.md).

## Why it matters in interviews
AI assistants produce plausible code with subtle mistakes often enough that interviewers do
not need to plant bugs. Accepting output without review, skipping tests under time pressure
and being unable to explain generated logic are among the most cited reasons for failing.

## What to master
- Treating AI output as a draft, never as finished.
- Running the code after every generation so failures do not pile up.
- Writing or asking for tests that encode the requirements, and checking that they would fail
  without the change.
- Checking output against the source: documentation, the existing code, the spec.
- Typical AI failure patterns: invented APIs, ignored edge cases, silent changes to
  unrelated code, overly broad error handling, insecure defaults.
- Saying "I'm not sure this is right; let me check" out loud.

## Practice questions
- What does this generated function do? Walk me through it.
- The tests pass. Are you done? What else would you check?
- The AI changed three files when you asked for one. What do you do?
- How would you know this code is correct without running it in production?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn to verify AI-generated code: a generated
function that passes the happy-path test but fails on edge cases, how to review the
diff, which tests expose the bug and how to fix it. Depth 2.
```
