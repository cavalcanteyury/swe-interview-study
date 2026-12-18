# Cloud and managed services

The building blocks of a cloud provider (mostly AWS) and when to use each one.

## By the end, you can
- Turn a boxes-and-arrows design into concrete services and justify each choice.
- Set up an application's basic network: VPC, public and private subnets, availability zones.
- Bring cost into the conversation as a requirement.

## Before you start
[Scalability](scalability.md).

## Why it matters in interviews
Naming the right service makes a system design concrete. Some interviews explicitly ask you to
"design it on the cloud".

## What to master
- Networking: VPC, public and private subnets, regions, availability zones, load balancers.
- Compute: VMs, autoscaling, containers (ECS, EKS, Kubernetes), serverless functions, spot
  instances and when not to use them.
- Storage: managed relational databases, key-value stores, object storage (S3), CDN, managed
  cache.
- Managed messaging: queues and topics.
- Secrets and configuration (secret managers, environment variables).

## Practice questions
- Design this solution with AWS services and justify each choice.
- What is a spot instance, and would you use one here?
- When would you use a serverless function instead of an always-on service?

## Learn it with an interactive lesson
```text
/aula-interativa English. I want to learn an application's basic network on AWS: VPC,
public and private subnets, availability zones and where the load balancer, the app and
the database live. Depth 1.
```
