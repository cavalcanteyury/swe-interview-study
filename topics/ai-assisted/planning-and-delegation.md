# Planning and delegation

Deciding what you do yourself and what you hand to an AI assistant or agent, and in what
order. This is the first thing interviewers look at in an AI-assisted round: are you steering
the AI, or is it steering you?

## By the end, you can
- Break a task into steps before opening the AI chat, and say out loud which steps you will
  delegate and why.
- Keep architectural decisions for yourself and use the AI to execute them.
- Notice when the AI drifts from your plan and redirect it.

## Before you start
[Codebase comprehension](../fundamentals/codebase-comprehension.md) and
[thinking out loud](../interview-skills/thinking-out-loud.md).

## Why it matters in interviews
When the AI can write most of the code, what is left to evaluate is judgment: how you break
the problem down, what you prioritize and which decisions you keep. Pasting the raw problem
into the chat before having your own plan is one of the most common ways to fail.

## What to master
- Reading the requirements and spotting ambiguities before writing a single prompt.
- Writing a short plan (in your head, in a file or in the chat) with ordered steps.
- What is safe to delegate: boilerplate, unfamiliar APIs, routine implementation, test
  scaffolding, research.
- What to keep: architecture, data model, trade-offs, edge cases that depend on the business.
- Small steps: one change at a time, verified before the next.
- Planning with an agent: asking it for a plan, critiquing the plan, then executing.
- Recognizing the failure modes: "AI showcase" (demonstrating prompting tricks instead of
  solving the task), "feature marathon" (accepting output fast to add more features) and
  "hands-off" (letting the AI generate everything without review).

## Practice questions
- Before using the AI, how would you break this task down? Which parts would you delegate?
- The AI suggested an abstraction you did not ask for. Do you keep it? Why?
- You have 60 minutes and a three-part problem. How do you split your time?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn how to plan and delegate work to a coding
agent: a three-part task in an unfamiliar repository (fix a bug, add a feature, handle
scale), what to delegate at each step and what to decide myself. Depth 2.
```
