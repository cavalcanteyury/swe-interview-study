# AI-assisted coding

A coding round where you may, or are expected to, use an AI assistant or a coding agent. The AI
writes much of the code; you are evaluated on how you lead it. This format is spreading quickly
and replacing some traditional algorithm rounds.

## Know which format you are in

Before the interview, ask in writing what the AI policy is for each round. Three situations
coexist today:

- **AI not allowed.** Many companies still forbid AI in live rounds unless they say otherwise.
  Using it anyway can end the process.
- **AI allowed.** You may use it; doing well without it is fine too.
- **AI expected.** The round is designed around AI and the interviewer watches how you use it.

## Common variations

- **Structured, in the browser.** A coding environment with a built-in AI chat and a fixed set of
  models. Usually about 60 minutes and one multi-part problem in an existing multi-file codebase:
  fix a bug, add a feature, then handle scale. The code can reach hundreds of lines; you do not
  type it all, but you must understand all of it.
- **Open-ended, with your own tools.** You share your screen and use your own editor and assistant,
  building a realistic, somewhat ambiguous product feature from scratch or on top of a codebase.
- **Repository and agent.** You get a repository, a terminal coding agent with access to models,
  and a list of tasks. You must understand the codebase, plan, delegate to the agent and verify.
  Some environments record your prompts and how much AI you used, by model, and the reviewers look
  at your strategy, not only the result.
- **Code comprehension.** You read, debug and optimize an existing codebase with an AI assistant,
  with an interviewer leading the conversation.

## How the session usually flows

1. **Plan, without AI.** Read the requirements and the existing code, ask about scope, sketch the
   approach. Say out loud that you are doing this first.
2. **Build with AI, in small steps.** Before each prompt, say what you will ask for. Keep the
   architectural decisions. Run and test after every meaningful change.
3. **Discuss.** Explain your choices, the trade-offs, what is missing for production and how the
   solution would scale. Interviewers may point to any generated line and ask what it does.

When the interviewer asks you a question along the way, give your own answer before turning to
the AI.

## What is evaluated

- **Problem solving and approach**: breaking the problem down and tackling it in the right order.
- **Control over the AI**: you make the decisions; the AI executes them.
- **Verification**: reviewing and testing everything the AI produces.
- **Communication**: keeping the interviewer informed while you work with the AI.
- **AI skills in detail**: giving the AI the context it needs, iterating on a poor first result,
  checking output against the source, deciding what to delegate and spotting where the AI is wrong.
- **Strategy and cost**: in agent-based tasks, how you planned and how efficiently you used the
  tools.

## Ways to fail

- Pasting the raw problem into the AI before having your own plan.
- Letting the AI make architectural decisions (an abstraction nobody asked for, a new dependency).
- "AI showcase": spending the time on prompting tricks instead of the task.
- "Feature marathon": accepting output quickly to pile up features.
- "Hands-off": letting the AI generate everything without critical review.
- Not running the code after each generation, so failures accumulate.
- Going silent while prompting, or narrating after the fact.
- Not being able to explain generated logic.

## Related topics
[Planning and delegation](../topics/ai-assisted/planning-and-delegation.md) ·
[Context engineering](../topics/ai-assisted/context-engineering.md) ·
[Verifying AI output](../topics/ai-assisted/verifying-ai-output.md) ·
[Token efficiency](../topics/ai-assisted/token-efficiency.md) ·
[LLM concepts](../topics/ai-assisted/llm-concepts.md) ·
[Codebase comprehension](../topics/fundamentals/codebase-comprehension.md) ·
[Debugging](../topics/fundamentals/debugging.md) ·
[Algorithms](../topics/fundamentals/algorithms.md) ·
[Thinking out loud](../topics/interview-skills/thinking-out-loud.md)

## How to prepare
- Prepare your environment before the interview: editor, assistant or agent, a basic project
  template, and a project instruction file if you use one.
- Practice with the assistants you will use so you know their strengths and failure modes.
- Keep your fundamentals sharp: patterns, complexity and testing are how you judge AI output.
- Do at least one full timed practice session before the real interview.

## Practice: the repository round
Simulate the agent-based format on your own:

1. Pick an open-source repository you have never seen, in a language you know, with tests.
2. Write three tasks for yourself: fix a bug (or break something on purpose and fix it), add a
   small feature and improve the performance of one path.
3. Set a timer for 60 minutes. Spend the first 10 reading the code and writing a plan, with no AI.
4. Do the tasks with a coding agent, narrating out loud and recording your screen.
5. At the end, write down how many prompts and roughly how many tokens you used, which outputs
   you rejected and why, and what you verified.
6. Watch the recording and score yourself on the five evaluation areas above.

Then generate a lesson on the topic where you struggled most (see
[how to study with interactive lessons](../HOW-TO-STUDY.md)).
