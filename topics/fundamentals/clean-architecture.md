# Clean architecture and code organization

Layers, dependency inversion, hexagonal architecture and folder structure.

## By the end, you can
- Organize a small project so business rules depend on neither the database nor the framework.
- Swap an infrastructure dependency without touching business rules.
- Defend how you organized a project's folders.

## Before you start
[Object-oriented design and SOLID](oop-solid.md) and [testing](testing.md).

## Why it matters in interviews
It shows whether you isolate business rules from infrastructure, which makes code testable and
easy to change. In a take-home, your project structure becomes a question.

## What to master
- Clean architecture, hexagonal (ports and adapters) and layered architectures.
- The dependency rule: the domain knows nothing about the database or the framework.
- When the separation is worth it and when it is overkill for a small project.
- The counterpoint: database choices do shape the design and cannot be ignored.
- Clean code: naming, small functions, explicit side effects.

## Practice questions
- Why did you use this folder structure in your project?
- How would you replace the database without touching business rules?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn hexagonal architecture: a transfer service
coupled to the database and the framework, reorganized into ports and adapters, with the
business-rule test running without a database. Depth 2.
```
