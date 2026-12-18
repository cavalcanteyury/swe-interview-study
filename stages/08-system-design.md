# System design

Designing a system live on a virtual whiteboard. The stage that decides the most offers from mid
level upward.

## What it is
A 45 to 90 minute session where you get an open problem and draw the architecture on a whiteboard
(Excalidraw, draw.io, Miro). Senior roles may have two rounds. Sometimes it is mixed with defending
your take-home. Some teams replace the whiteboard exercise with questions about systems you have
actually built.

## Types of problem
- **From the company's domain**: chargebacks at scale, credit decisions, cashback, transaction
  authorization, a real problem the team once faced.
- **Classic**: URL shortener, notification system.
- **Evolution**: a small system that can no longer handle the load and must be stabilized, then
  evolved.

## How the session usually flows
1. Clarify functional and non-functional requirements (volume, latency, consistency).
2. Estimate orders of magnitude (requests per second, storage).
3. Draw the high-level design.
4. Go deep into one or two components the interviewer chooses.
5. Discuss failures, trade-offs and evolution.

## How interviewers usually lead it
- They interrupt with questions and change subjects to test your depth in each area.
- They dig into every technology you mention: only mention what you can back up.
- Sometimes they impose a constraint ("you can't use that") or suggest something nonsensical on
  purpose, to see whether you adapt the design or push back with arguments.
- They watch how you disagree and how you talk about cost.

## Related topics
[Scalability](../topics/system-design/scalability.md) ·
[Consistency](../topics/system-design/consistency.md) ·
[Idempotency](../topics/system-design/idempotency.md) ·
[Messaging](../topics/system-design/messaging.md) ·
[Orchestration and sagas](../topics/system-design/orchestration-choreography.md) ·
[Caching](../topics/system-design/caching.md) ·
[Resilience](../topics/system-design/resilience.md) ·
[Cloud](../topics/system-design/cloud.md) ·
[Financial domain](../topics/system-design/financial-domain.md) ·
[Classic problems](../topics/system-design/classic-problems.md)

## How to prepare
- Practice out loud, timed, on the whiteboard tool you will use.
- Build a repertoire of building blocks: queues, caches, relational vs. key-value, outbox, sagas,
  rate limiting, CDN, replicas.
- For each classic problem, know the skeleton and where it breaks at scale.
- Study the company's product and imagine how its main flow works inside.
- In financial contexts, bring consistency, idempotency and failures into the conversation early.

## Practice: the marketplace that went down
A simple marketplace (a PHP monolith with MySQL, everything on one cloud machine) went down after
a traffic spike caused by an ad campaign. You were hired to stabilize it now and evolve the
architecture over the coming weeks. Design the solution in 45 minutes and answer the interruptions
below in the order they come:

1. With the site down, do you touch the network first or do something with immediate effect?
2. Where does the database live, and how does it become highly available?
3. Sticky sessions or a stateless application? What if the machines are spot instances?
4. The cart must look the same on the website and in the app. What changes?
5. Seller uploads live on the machine's disk. How do you duplicate the machine without changing
   the code now?
6. Why a layer-7 load balancer?
7. How do you find out what is slow? Which metrics, logs and traces do you want?
8. Is it worth splitting the catalog from the rest? How do you route between the monolith and the
   new service?
9. Marketing wants to notify abandoned carts with a coupon. Do you build or buy?
10. The notification job died halfway. How do you resume without reprocessing everything?
11. Sorting products by one field is bringing the database down. What do you do?
12. The job is slowing down the main database. Where should it read from?

Then generate a lesson on the topic where you struggled most (see
[how to study with interactive lessons](../HOW-TO-STUDY.md)).
