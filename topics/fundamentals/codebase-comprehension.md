# Codebase comprehension

Finding your way around an unfamiliar codebase quickly: entry points, data flow, conventions
and where a change belongs. Newer interview rounds start from an existing repository instead
of a blank editor.

## By the end, you can
- Locate the entry point, the main data flow and the tests of an unfamiliar project in
  minutes.
- Explain what a module does and how it connects to the rest before changing it.
- Decide where a new feature or a bug fix belongs, following the existing conventions.

## Before you start
[Clean architecture](clean-architecture.md) and [testing](testing.md).

## Why it matters in interviews
Some rounds hand you a multi-file codebase and a list of tasks, with or without an AI
assistant. Jumping into code (or into the AI chat) before reading the existing codebase is a
common mistake. At work, most of your time is spent changing code you did not write.

## What to master
- Reading order: README and build files, entry points, tests, then the code paths the task
  touches.
- Tracing a request or an input through the system.
- Using search, "go to definition", the debugger and git history.
- Using an AI assistant to summarize modules, and checking the summary against the code.
- Spotting the project's conventions (naming, error handling, layering) and following them.

## Practice questions
- You have ten minutes with this repository. What do you look at first?
- Where would you add this feature, and why there?
- Explain what this module does and who calls it.

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn to read an unfamiliar codebase: a small web
service with several modules, how to find the entry point, trace one request end to end
and decide where a new feature belongs. Depth 2.
```
