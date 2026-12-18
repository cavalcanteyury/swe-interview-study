# Contributing

This repository is a place to study. Welcome contributions:

- improving or fixing a topic or a stage;
- adding practice questions;
- creating a new topic;
- improving the interactive-lesson requests.

## Content rules

- **English.** Clear, short sentences.
- **No company names and no interview reports.** Describe formats, questions and cases
  generically. Instead of "company X asks...", write "a common format is...".
- **No real take-home briefs.** Do not publish full briefs or solutions from real hiring
  processes. Create your own exercises inspired by the type of problem.
- **No identifying people.**
- **Use your own words.** Do not copy passages from books, articles or other material.

## Topic structure

Files live in `topics/<group>/<name>.md` with these sections, in this order:

```markdown
# Title

One or two sentences about the subject.

## By the end, you can
- Objectives you can check (explain, design, implement, compare, decide).

## Before you start
Links to prerequisites.

## Why it matters in interviews
## What to master
## Practice questions

## Learn it with an interactive lesson
(a `text` block with `/aula-interativa English. I want to learn <subject with a concrete case>. Depth N.`)
```

Behavioral and interview-skills topics may replace "What to master" with "What interviewers
expect" and "How to prepare", and do not need the lesson block.

When you create a topic, add it to the [README](README.md#topics) and the
[study path](STUDY-PATH.md).

## Before opening a pull request

```bash
python3 scripts/check.py
```

The script checks that every internal link works and that each topic has the required sections.
CI runs the same command.

Do not change `.claude/skills/aula-interativa/`: it is a copy of the original skill. Suggestions
for the skill go to [its repository](https://github.com/gabrielgreco1/skills).
