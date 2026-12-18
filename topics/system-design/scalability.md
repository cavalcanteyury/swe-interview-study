# Scalability and high throughput

How a service handles more load, sudden spikes and high write volume. "How would you scale
this?" is the most common open question in system design.

## By the end, you can
- Take a single-machine monolith to an architecture that scales horizontally, pointing out
  what must change before you duplicate machines.
- Find a system's first bottleneck and choose the next intervention.
- Estimate orders of magnitude (requests per second, storage).

## Before you start
[Databases](../fundamentals/databases.md), [caching](caching.md) and [cloud](cloud.md).

## Why it matters in interviews
Large systems face predictable spikes (sales events, payday, lunchtime) and unpredictable
ones. Interviewers want to see where you start and in what order.

## What to master
- Vertical vs. horizontal scaling; stateless services.
- User sessions: sticky sessions vs. state outside the application.
- User uploads and other local state that prevent duplicating machines.
- Load balancers (layer 4 vs. layer 7) and autoscaling.
- Database bottlenecks: read replicas, partitioning (sharding), choosing the key.
- Queues to absorb write spikes; heavy jobs off the critical path.
- Rate limiting and abuse protection.

## Practice questions
- How do you scale your service, horizontally and vertically? Where does it break first?
- What is the difference between sticky sessions and a stateless application?
- How do you share user uploads across instances without changing the code right now?
- Why a layer-7 load balancer instead of a layer-4 one?
- What architecture would you use for an API that receives a huge burst of traffic in a short
  time?
- A read-heavy job is slowing down the main database. Where should it run and read from?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn to scale a monolith: a PHP and MySQL store on a
single machine that goes down during a traffic spike, and the steps to split the
database, move sessions and uploads off the machine and scale horizontally. Depth 3.
```
