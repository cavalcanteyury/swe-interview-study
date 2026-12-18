# Databases, indexes and SQL vs. NoSQL

Modeling, indexes, query plans and choosing between relational and non-relational stores.

## By the end, you can
- Read a query plan and say why a query is slow.
- Create the right index for a query and explain its cost on writes.
- Choose a database type for a case and defend the choice.
- Move search and sorting load off the main database when indexes are not enough.

## Before you start
Basic SQL (SELECT, JOIN, GROUP BY).

## Why it matters in interviews
Almost every performance problem ends in the database. Questions range from basic SQL to how an
index works internally.

## What to master
- Relational vs. non-relational (document, key-value, wide-column, search, graph).
- Indexes: B-trees, composite indexes, column order, write cost.
- Full table scan vs. index scan; `EXPLAIN`.
- Normalization and when to denormalize.
- Read replicas and search engines (with eventual consistency).
- Transactions and isolation (see [consistency](../system-design/consistency.md)).
- ORMs: what happens underneath, the N+1 problem.

## Practice questions
- What are the pros and cons of an index? What is the difference between a full table scan and
  an index scan?
- Sorting products by one field is bringing the database down. What do you do?
- What criteria do you use to choose the database for a new application?
- How do you keep a shopping cart in sync between the website and the mobile app?
- When would you choose a NoSQL database for financial data?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn indexes: an orders table with millions of rows,
a slow query, the query plan before and after a composite index, and the index's cost on
writes. Depth 2.
```
