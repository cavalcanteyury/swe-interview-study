# Concurrency and parallelism

Threads, locks, semaphores and race conditions.

## By the end, you can
- Find the race condition in a piece of code and fix it.
- Implement a semaphore with your language's primitives.
- Limit how many tasks run at once in a worker pool.

## Before you start
Basic knowledge of threads or your language's concurrency model.

## Why it matters in interviews
Financial systems process many operations on the same data at once. Implementing a
synchronization primitive is a common live-coding exercise.

## What to master
- Race conditions, deadlock, starvation.
- Mutexes, semaphores, condition variables, atomic operations.
- Your language's model: threads, goroutines and channels, event loop, actors.
- Worker pools and concurrency limits.

## Practice questions
- Implement a semaphore with your language's primitives.
- Two requests update the same balance at the same time. Where is the race, and how do you
  prevent it?
- How would you process a batch of records in parallel without overloading the database?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn race conditions: two workers incrementing the
same balance, the wrong value that appears, and how a mutex and a semaphore fix it.
Depth 1.
```
