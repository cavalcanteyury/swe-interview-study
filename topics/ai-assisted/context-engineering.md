# Context engineering

Giving an AI assistant or agent exactly the information it needs to do a task well: the
relevant files, constraints, conventions and the definition of done. Good context is the
difference between a useful first answer and five rounds of corrections.

## By the end, you can
- Write a prompt that states the goal, the constraints, the relevant files and how the
  result will be checked.
- Point an agent to the right part of a codebase instead of letting it explore everything.
- Iterate on a poor first result by fixing the context, not by repeating the request.

## Before you start
[LLM concepts](llm-concepts.md) and [codebase comprehension](../fundamentals/codebase-comprehension.md).

## Why it matters in interviews
Some interview platforms rate explicitly how well you give the AI the context it needs and
how you iterate on a weak first result. Unfiltered or wrong context also makes agents slower,
more expensive and less accurate.

## What to master
- The parts of a good request: goal, constraints, inputs, expected output, how to verify.
- Selecting context: which files, interfaces, examples and error messages matter.
- Project instruction files (such as `AGENTS.md` or `CLAUDE.md`) with conventions, commands
  and boundaries.
- Breaking a large request into smaller ones with focused context each.
- Iterating: diagnosing why an answer was wrong (missing context, ambiguous goal, wrong
  assumption) and fixing that.
- Keeping the session clean: starting fresh when the conversation drifts or gets too long.

## Practice questions
- The agent produced code that ignores the project's error-handling convention. What do you
  change: the prompt, the context or the code?
- What would you put in a project instruction file for an agent working in this repository?
- How do you ask the AI for help with a bug when the stack trace points to three files?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn context engineering for coding agents: the
same bug-fix request sent with poor context and with good context (goal, relevant files,
constraints, how to verify), and how the agent's result changes. Depth 2.
```
