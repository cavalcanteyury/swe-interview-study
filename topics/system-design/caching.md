# Caching

Where and how to keep data in memory to cut latency and load, without serving wrong data.

## By the end, you can
- Choose a caching pattern (cache-aside, read-through, write-through) for a given case.
- Say what can and cannot be cached in a financial system, and why.
- Protect the database when a very hot key expires.

## Before you start
[Databases](../fundamentals/databases.md).

## Why it matters in interviews
Caching is the first tool for scaling reads, and the first source of stale-data bugs.

## What to master
- Patterns: cache-aside, read-through, write-through, write-behind.
- Invalidation and TTLs.
- Local vs. distributed caches (Redis, Memcached); CDNs for static content.
- Problems: stampedes, hot keys, cold cache after deploy.
- Eviction policies (LRU, LFU).

## Practice questions
- Would you cache an account balance? Under what conditions?
- The most visited catalog pages are overloading the database. What do you cache, and where?
- How do you stop a thousand requests from hitting the database when one key expires?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn caching: a very popular product page,
cache-aside with Redis, what happens when the price changes and when the key expires
under load. Depth 2.
```
