> **Open the live tracker (daily plan, progress, notes): [https://claude.ai/artifact/Xgo6sfkMCmaqfPirQzvULA](https://claude.ai/artifact/Xgo6sfkMCmaqfPirQzvULA)**
> Source of the tracker page: [`tracker/`](../tracker/index.html)

> **Update after the gap check:** the topic list grew from 167 to 189, and an optional bonus week (days 183 to 189) was added. See [`fde-plan-gap-check.md`](fde-plan-gap-check.md). Counts in the older sections below still say 167.

# Learn integration first, then ship agents

## 1. Executive summary
A forward deployed engineer (FDE) is a software engineer who works inside a customer's environment to build, ship and operate software, then carries what they learn back to the product team. Palantir is widely credited with creating the model, and **OpenAI, Anthropic, Cohere and a wave of agent startups** have adopted it since 2024 to push AI into enterprises ([eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)). A junior FDE is expected to ship working integrations and agent features into a client's stack, not to train models. The postings converge on **Python, HTTP APIs, SQL, Git and cloud deployment**. At AI companies they add **LLM application skills** (tool calling, retrieval, evaluation, guardrails and cost control), and the notes insist that customer-facing judgment is the differentiator because the role is embedded in ambiguous problems.

The headline priorities, in order, are: (1) Python, Git and HTTP fluency, which everything else rests on; (2) building LLM applications with structured output, tool calling and retrieval, and proving they work with evals; (3) containerizing and deploying into a client's cloud with secrets handling, CI/CD, observability and security awareness; and (4) discovery, plain-language communication and demo skills, which the notes rank as the hardest to teach yourself. The five notes contain **167 distinct topics**: 49 Critical, 81 High, 25 Medium and 12 Nice-to-have. The notes are strongest on what the role is and what demand looks like, and weakest on interview formats and exact pay (section 8).

## 2. The role and what "junior" means
The FDE title started at Palantir, where the internal name was Forward Deployed Software Engineer (FDSE). Its staff split into "Devs," who build reusable platform capabilities, and "Deltas," who help one customer use them ([Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)). OpenAI set up an FDE team in 2024, and Salesforce said in April 2025 it would build a team of 1,000 FDEs ([Salesforce](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/); [eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)). Some companies avoid the label: Sierra calls its equivalent role "agent engineer" ([Latent Space](https://latent.space/p/forward-deployed-engineers-aiewf)), and critics argue the title often means **consulting with a better title** ([KDnuggets](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title)). The working test for a junior is the duties, not the title. If the job includes shipping and supporting production code in a customer's environment, it is an FDE role ([Paraform](https://www.paraform.com/insights/forward-deployed-engineer-vs-solutions-engineer-vs-customer-engineer)).

The unit of work is one customer deployment. FDEs "center their day-to-day attention on one deployment, including understanding the data, constraints, and edge cases, and staying involved through staging, launch, and stabilization" ([New Relic](https://newrelic.com/blog/ai/do-you-need-forward-deployed-engineers)). For agent work that means choosing a retrieval strategy, tracking evaluation pass rates and debugging behavior in production. One reported case describes a refund agent that **made up its own refund policy**. The fix traced back to a single prompt change and an evaluator built from production data (same source). One estimate puts customer-facing time at about **60%** of an FDE's week ([getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)), a single-source figure. Solutions engineers work before the sale and FDEs work after it: the first deliverable is a won deal, the second is **working software in the customer's environment** ([blockchain-council](https://www.blockchain-council.org/ai/forward-deployed-engineer-vs-solutions-engineer-vs-sales-engineer/)).

What "junior" means is less settled. Current postings set high experience bars. A junior-track Anthropic listing asks for **2+ years in technical customer-facing roles** ([Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5012991008)). Palantir asks for **1+ years of relevant post-college experience** and also runs FDSE internships ([Palantir](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)). OpenAI's variants ask for 5+ or 7+ years. The notes conclude that a junior FDE is largely an early-career framing, so this curriculum assumes no professional background. The realistic target is an entry-level FDE, or a solutions-leaning engineer, who can own a small deployment under supervision.

Demand and pay are strong but noisy. Monthly postings rose **more than 800%** between January and September 2025, per Indeed and Financial Times data ([Fast Company](https://www.fastcompany.com/91435680/postings-for-this-ai-job-are-up-800)). Lightcast data reported by Fortune shows **more than 1,000%** growth from January to August 2026 year over year, against 13% for broader tech ([Fortune](https://www.fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/)). These percentages start from a small base and the definitions differ, so the direction is solid and the size is not. Pay varies by company tier. Levels.fyi shows a median of about **$205,000** in total compensation ([Levels.fyi](https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer)), and another Levels.fyi page reports $225,000 under a different filter. The closest entry anchor in the notes is a C3.ai associate-level figure of about **$129,000** ([Levels.fyi](https://www.levels.fyi/companies/c3ai/salaries/software-engineer/title/forward-deployed-engineer)). Travel is a real requirement: up to 25% at Palantir and up to 50% for one OpenAI San Francisco role ([OpenAI](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)).

Critics are also worth hearing. Pragmatic Engineer asks whether the role is [becoming less desirable](https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable), and the notes flag that some companies relabel sales-engineering roles as FDE roles to attract engineers, which blurs what a candidate is really signing up for ([getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)).

## 3. Subject-by-subject curriculum
Each subject below opens with a short takeaway, then lists its topics in learning order as numbered tables. The **Importance** column uses the notes' four tiers. Where a note gave a range such as Medium to High, I used the higher tier unless the note rated the topic lower for a junior; Terraform is the clearest example of a lower rating. Where a note gave no tier at all, I assigned one and listed it in section 8. The **Learning stage** column is Basics, Intermediate or Advanced. Topic IDs run from A1 to E15 within each subject. Topics that two notes covered, such as SQL (the SWE and data notes) or MCP server building (the SWE and agentic notes), appear once, under the subject that teaches them most directly. The machine-readable version of every topic is in `/home/user/Agriculture_App/reports/roadmap_topics.json`.

This section holds 167 topics: 49 Critical, 81 High, 25 Medium and 12 Nice-to-have.

### (A) Python and software engineering foundations

Python is the language every FDE posting names, so it is the non-negotiable core. The notes weight shipping over algorithms. A junior needs clean, typed Python, Git discipline, the ability to read code they did not write, and tests that prove an integration works. One Palantir FDSE posting asks for proficiency in Python, Java, C++ or TypeScript, and says Python or TypeScript is used regularly in day-to-day development ([Palantir](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)). The data-structure material stays at working literacy: enough to choose the right structure and reason about cost, not interview memorization.

#### A1. Shell and Python setup

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| A1 | Command line and Linux basics: navigation, pipes, grep and find, permissions, processes, SSH | High | You work in customer Linux shells, SSH sessions and cloud terminals from the first week. | Basics |
| A2 | Python fundamentals: syntax, control flow, functions, core data structures, comprehensions | Critical | Python is the language FDE postings name most often, and the one you prototype every integration in. | Basics |
| A3 | Git and GitHub Flow: branches, commits, pull requests, merge conflicts, rebase rules | Critical | You collaborate in customer and team repositories from day one; do not rebase a branch while its review is open. | Basics |
| A4 | Environments and tooling: uv, pyproject.toml, lockfiles, Ruff, pip as the compatibility baseline | Critical | Reproducible, fast project setup is the baseline; the notes name uv the 2025-2026 default for new projects. | Basics |

#### A2. Core language and CS fundamentals

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| A5 | Classes, dataclasses, dunder methods, custom exceptions, raise from, modules and packages | Critical | Structures real services and makes failures diagnosable inside a customer system. | Basics |
| A6 | CS fundamentals: Big-O intuition, hash maps and sets, stacks and queues, trees and graphs, recursion, sorting | Medium | Lets you pick the right structure and spot obvious bottlenecks; rarely means implementing algorithms from scratch. | Basics |
| A7 | Type hints with mypy or pyright, and typed data models | High | Typed code is safer to change inside someone else's codebase; Pydantic models come back in Module C4. | Intermediate |
| A8 | Decorators, context managers (with, contextlib), generators and iterators | High | Idiomatic Python and framework internals depend on them; useful for retries, timing and streaming parsers. | Intermediate |
| A9 | async/await, asyncio and async HTTP clients such as httpx | High | LLM calls and concurrent integration I/O are async-heavy. | Intermediate |

#### A3. Engineering practice

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| A10 | pytest: fixtures, conftest.py, parametrization, mocking (patch where used), integration tests | High | Proves an integration works and protects a deployment you cannot babysit. | Intermediate |
| A11 | Coverage tooling (pytest-cov) and coverage gates in CI | Medium | Useful as a CI gate, but a coverage number alone does not show that the tests are meaningful. | Intermediate |
| A12 | Test-first (TDD) development loop | Medium | A strong habit for well-specified parsers and adapters; the notes treat it as optional for juniors. | Advanced |
| A13 | Debugging method and tools: reproduce, isolate, pdb or breakpoint(), logging, git bisect | Critical | You debug in environments you do not control; the method matters more than any single tool. | Intermediate |
| A14 | Reading unfamiliar codebases: entry points, tracing one request, ripgrep, reading tests first | Critical | FDEs routinely land in customer and third-party code they did not write; reading speed gates delivery. | Intermediate |
| A15 | Clean code and code review: naming, small functions, separation of concerns, giving and receiving review | High | Keeps fast prototypes maintainable after you leave and builds trust with the customer's engineers. | Intermediate |
| A16 | Software design and layering: modularity, route-service-repository layers, dependency injection, config boundaries | High | Clean boundaries keep a prototype changeable once it moves into a client codebase. | Intermediate |

#### A4. Second language and advanced idioms

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| A17 | JavaScript and TypeScript fundamentals: types, promises, modules, fetch, npm | High | Demos, dashboards and TypeScript agent and MCP SDKs appear in FDE stacks alongside Python. | Intermediate |
| A18 | Minimal React or Next.js front end that calls a backend API | High | Lets you ship a customer-facing admin page or demo UI without waiting for a frontend team. | Intermediate |
| A19 | Go, for infrastructure-heavy customers | Nice-to-have | No reviewed AI-company FDE posting required Go; learn it only when a customer's stack demands it. | Advanced |
| A20 | Classic design patterns (GoF) | Medium | Shared vocabulary for code review; the notes give it little hard-data support, so use it for judgment, not ceremony. | Advanced |

### (B) APIs, backend and databases

Integration is the job. The notes rate HTTP, REST, robust API consumption, authentication and FastAPI as Critical, because a deployment is mostly systems talking over HTTP. Databases matter at the same level for a different reason. Customer data sits in relational systems, usually Postgres, and you must query, index and explain slow queries in schemas you did not design. One OpenAI software-engineer variant lists relational databases such as Postgres or MySQL as a requirement ([OpenAI](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)). The notes' FastAPI-versus-Flask adoption figures come from blogs and are treated as directional ([DZone](https://dzone.com/articles/how-fastapi-became-pythons-fastest-growing-framework)).

#### B1. HTTP and API design

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| B1 | HTTP fundamentals (methods, status codes, headers, idempotency) and JSON | Critical | Every deployment wires systems together over HTTP; you must read and debug requests fluently. | Basics |
| B2 | REST API design: resources, verbs, status semantics, contract design | Critical | You will design and consume the contracts between a client's systems and your service. | Basics |
| B3 | Consuming APIs robustly: timeouts, retries with backoff, rate limits, pagination | Critical | Much of the job is calling customer, third-party and LLM APIs reliably. | Intermediate |
| B4 | Authentication: API keys, OAuth 2.0 client credentials, JWT verification and expiry, SSO awareness | Critical | Enterprise auth is a recurring deployment blocker and shows up on most engagements. | Intermediate |
| B5 | Building APIs with FastAPI: parameters, Pydantic models, dependency injection, async endpoints, OpenAPI docs | Critical | The notes call FastAPI the 2026 default for new Python APIs and tool servers. | Intermediate |
| B6 | Flask and minimal frameworks (awareness) | Nice-to-have | Older customer codebases use it; routes and JSON handling transfer directly. | Basics |
| B7 | Webhooks: receiving events, verifying signatures, idempotent handlers | High | Event-driven integrations with client systems, where duplicate deliveries are normal. | Intermediate |
| B8 | gRPC and GraphQL (awareness) | Nice-to-have | Needed only when a client's internal services or API use them. | Advanced |

#### B2. Relational databases and SQL

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| B9 | SQL querying: joins, aggregates, subqueries, CTEs, window functions | Critical | Client data lives in relational databases, and every warehouse speaks SQL. | Intermediate |
| B10 | Relational modeling: keys, foreign keys, one-to-many and many-to-many via junction tables, normalization | High | You will model or map unfamiliar client schemas and must know where the joins belong. | Basics |
| B11 | Postgres indexes and EXPLAIN ANALYZE | High | You diagnose slow queries in unfamiliar schemas and must measure before optimizing. | Intermediate |
| B12 | Transactions, ACID and isolation levels | High | Prevents half-written imports and race conditions in multi-step client updates. | Intermediate |
| B13 | ORMs (SQLAlchemy 2.0) versus raw SQL | Medium | You will meet ORMs in client codebases and need to know when raw SQL is clearer. | Intermediate |
| B14 | NoSQL basics: Redis key-value and document stores | Medium | Sessions, caches and flexible document storage appear in client stacks. | Intermediate |
| B15 | Distributed-data concepts: replication, partitioning, consistency (DDIA) | Nice-to-have | Depth for scaling conversations later; the notes call it aspirational at junior level. | Advanced |

#### B3. Backend services and operations

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| B16 | Request lifecycle and web servers: ASGI vs WSGI, uvicorn and gunicorn, reverse proxy | High | Turns a script into a running service and explains why a request hangs. | Intermediate |
| B17 | Service configuration and structured logging | High | Keeps secrets out of code, and logs are the first tool when a client says the agent is broken. | Intermediate |
| B18 | Background jobs and queues: FastAPI BackgroundTasks, Celery or RQ, Redis or RabbitMQ, cloud queues such as SQS | High | Moves slow LLM and ingestion work off the request path. | Intermediate |
| B19 | Caching: Redis, HTTP cache headers, memoization | High | Cuts latency and API cost in client deployments. | Intermediate |
| B20 | Basic architecture diagrams and failure-mode reasoning across client, API, workers, database, cache and external APIs | High | Lets you explain a service to a client and predict what breaks first. | Advanced |

### (C) Agentic AI and LLM engineering

This is the core pillar, and it is what separates an AI FDE from a generic integrator. The notes organize it into twelve modules: how LLMs behave, calling APIs, prompting, tool calling and structured output, RAG, agents, MCP, frameworks, evaluation and observability, context engineering and fine-tuning, multimodal input, and production safety. The governing rule is simplicity first. Anthropic advises starting with the simplest thing that works and adding agent autonomy only when it is needed ([Anthropic](https://www.anthropic.com/engineering/building-effective-agents)). The notes extend that into a ladder: prompting, then few-shot, then RAG, then fine-tuning. Evaluation runs through every module, because enterprise buyers want evidence rather than demos.

#### C1. LLM fundamentals (practical mental model)

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C1 | How LLMs behave in practice: next-token prediction, hallucination, non-determinism, pretraining and post-training at a conceptual level | High | A correct mental model stops 'the model is lying' debugging and points to the right fix: context, constraints or retrieval. | Basics |
| C2 | Transformer internals: attention mechanics and training detail beyond the practical level | Nice-to-have | Depth for differentiation; FDEs do not train foundation models, so this stays optional. | Advanced |
| C3 | Tokens and tokenization: counting tokens, tokenizer differences across model families | Critical | Token count sets cost, latency and whether a prompt fits; count before you send. | Basics |
| C4 | Context windows: system prompt, history, retrieved documents, tools and output budget share one limit | Critical | Decides what fits in each call; recall degrades on very long contexts, so room is not the only constraint. | Basics |
| C5 | Temperature, top-p and effort settings: how they trade consistency for variety | High | Wrong sampling settings are a common cause of flaky agents and broken JSON. | Intermediate |
| C6 | Model families and selection: Claude, GPT and open-weight models judged on capability, cost, latency, context and cloud mandates | Critical | Model choice per step is the largest lever on cost, latency and quality, and clients often require a specific cloud. | Intermediate |

#### C2. Calling LLM APIs in production

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C7 | Calling LLM APIs and SDKs: Messages API, OpenAI SDK, async clients, Batch API, cloud-hosted access | Critical | This is the literal interface to everything you build; fluency here is table stakes. | Basics |
| C8 | Streaming responses: server-sent events, token deltas, streamed tool calls, partial JSON | High | Chat UIs feel broken without streaming; you wire it from the backend through to the front end. | Intermediate |
| C9 | Cost, latency and token management: price math, p50 and p95 latency, time to first token, budgets | Critical | Clients stop pilots over runaway bills and slow answers, so cost and latency are service targets. | Intermediate |

#### C3. Prompt engineering

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C10 | System prompts and instruction design: persona, constraints, output contract, an explicit path for uncertainty | Critical | Most 'the model will not behave' tickets are prompt-shaped; this is the first control surface. | Basics |
| C11 | Few-shot examples and example selection | High | The fastest way to lift accuracy on a client's own format without training anything. | Intermediate |
| C12 | Chain-of-thought and reasoning effort settings | High | Reasoning effort is a quality and cost dial: over-thinking is a tax, under-thinking fails hard tasks. | Intermediate |
| C13 | Structured output and JSON mode, with retries on parse failure | Critical | Brittle JSON is a top production failure in agents and integrations. | Intermediate |
| C14 | Prompt templates, versioning and environment separation | High | Treat prompts as versioned artifacts, not strings scattered through the code. | Intermediate |
| C15 | Prompt caching: stable content first, cache-read pricing, cache-write cost | High | Often the largest input-cost reduction for agents and RAG systems with large fixed context. | Intermediate |

#### C4. Tool calling and structured I/O

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C16 | Function and tool calling: JSON Schema tools, the tool-use and tool-result loop, parallel calls, forced tool choice | Critical | Every enterprise agent is the model plus the client's tools and APIs. | Basics |
| C17 | Pydantic schemas and validation for LLM input and output: validation-error retries, instructor or Pydantic AI | Critical | Typed, validated output is what makes model results safe to pass into enterprise systems. | Intermediate |
| C18 | Tool design for agents: narrow tools, clear descriptions, recoverable errors, idempotent actions | High | Most 'the agent did the wrong thing' cases trace back to tool design. | Intermediate |

#### C5. Retrieval-augmented generation (RAG)

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C19 | RAG fundamentals and the choice between RAG, long context and fine-tuning | Critical | 'Answer questions over our documents' is the most common enterprise ask, and RAG is the default answer. | Basics |
| C20 | Chunking: fixed, recursive and semantic splitting; overlap; metadata; structure-aware splitting | High | Chunking quality caps retrieval quality, and most bad RAG answers trace back to it. | Intermediate |
| C21 | Embeddings: model choice, dimensions, query and document symmetry, re-embedding after upgrades | High | A weak or mismatched embedding model quietly degrades retrieval. | Intermediate |
| C22 | Vector databases and ANN indexes (HNSW, IVF) with metadata filtering: pgvector, Pinecone, Qdrant, Weaviate, Chroma | High | You often stand up the store on site, frequently inside the client's existing Postgres. | Intermediate |
| C23 | Hybrid search: BM25 plus dense retrieval fused with reciprocal rank fusion | High | Part numbers and jargon defeat pure vector search; the notes call hybrid the 2026 baseline. | Intermediate |
| C24 | Reranking with cross-encoders | High | Often the cheapest large accuracy gain after basic RAG works. | Intermediate |
| C25 | Evaluating retrieval and RAG: recall@k, nDCG, faithfulness, answer relevance, RAGAS | Critical | You must prove the system works and catch regressions; 'trust me' does not survive procurement. | Intermediate |
| C26 | Advanced retrieval: GraphRAG, agentic retrieval, query decomposition, contextual retrieval | Nice-to-have | Recognize it, and use it selectively on hard, high-value engagements. | Advanced |

#### C6. AI agents

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C27 | The agent loop: reason, act, observe, stop conditions, iteration guards | Critical | This loop is what you build for every agent engagement; build it on raw API calls before adopting a framework. | Basics |
| C28 | Workflows versus agents, and simplicity-first design | Critical | The most common and expensive mistake is a multi-agent system where a fixed workflow would do. | Basics |
| C29 | ReAct and tool use in practice, with loop limits and runaway-cost guards | Critical | The workhorse pattern of enterprise automation. | Intermediate |
| C30 | Planning: plan-then-execute, task decomposition, re-planning on failure | Medium | Useful for long client tasks, and easy to over-apply. | Advanced |
| C31 | Agent memory: conversation compaction, long-term per-user store, memory retrieval as a tool | High | Naive history stuffing blows through the context window and the budget. | Intermediate |
| C32 | Multi-agent orchestration: orchestrator-worker, specialists, handoffs | Medium | Clients ask for 'a team of agents'; your value is knowing when that beats one good agent. | Advanced |

#### C7. Model Context Protocol (MCP)

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C33 | What MCP is: client and server roles, tools, resources, prompts, transports, governance | High | The fast-rising standard for connecting models to enterprise systems; the notes cite its December 2025 move to the Agentic AI Foundation. | Basics |
| C34 | Building and consuming MCP servers: FastMCP and @mcp.tool, three to five high-value tools, auth, untrusted output | High | You will wrap a client's bespoke systems as MCP servers so any compliant agent can use them. | Intermediate |

#### C8. Agent frameworks

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C35 | Framework landscape and selection: LangGraph, LangChain, LlamaIndex, OpenAI Agents SDK, Claude Agent SDK, CrewAI, AutoGen, Pydantic AI | High | Clients standardize on different stacks; you must adapt, and know when to drop the framework. | Intermediate |
| C36 | One framework in depth: LangGraph for control, checkpointing and human-in-the-loop; LlamaIndex for ingestion | High | The notes recommend LangGraph as the primary framework for production work. | Advanced |

#### C9. Evaluation and observability

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C37 | Evals: task-specific eval sets from client data, exact and reference checks, regression runs in CI | Critical | 'It works on my three examples' is not shippable. | Intermediate |
| C38 | LLM-as-judge, calibrated: pairwise grading, known biases, validation against human labels | High | Most enterprise outputs lack a single ground truth, but an unvalidated judge can mislead. | Advanced |
| C39 | Tracing tools: LangSmith, Langfuse, Braintrust, Phoenix, OpenTelemetry gen_ai conventions | High | You cannot debug or audit an agent you cannot see; self-hosting matters for data-sensitive clients. | Intermediate |
| C40 | Guardrails and hallucination detection: groundedness checks, schema and PII filters, NeMo Guardrails, Guardrails AI | High | Enterprises need bounded, auditable behavior; a rule in a prompt is not a control. | Intermediate |
| C41 | Custom eval frameworks built in-house | Nice-to-have | A differentiator once off-the-shelf harnesses stop fitting the client's needs. | Advanced |

#### C10. Context engineering and fine-tuning

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C42 | Context engineering: what enters the window, in what order, compaction, just-in-time retrieval | High | With million-token windows the bottleneck is signal-to-noise and cost, not room. | Intermediate |
| C43 | Long-context strategies: recall degradation, chunk-and-summarize, when RAG wins on cost | High | 'Put all the documents in context' is sometimes right, but you must reason about cost and recall. | Advanced |
| C44 | Decision ladder: prompting, then few-shot, then RAG, then fine-tuning, often combined | High | Clients ask for fine-tuning too early; move them up the cheaper ladder first. | Intermediate |
| C45 | Fine-tuning and LoRA/PEFT: awareness, dataset quality, evaluation against a prompted baseline | Medium | You may tune a small open model for a narrow, high-volume task, and must prove it was worth it. | Advanced |
| C46 | Model routing economics: quantifying savings from routing across model tiers | Nice-to-have | Differentiator work once tiered routing exists. | Advanced |

#### C11. Multimodal and voice

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C47 | Vision, document AI and OCR: layout-aware parsing, vision-model extraction versus OCR, document RAG | Medium | Enterprise data is mostly PDFs, scans and forms, so document ingestion is a common deliverable. | Intermediate |
| C48 | Voice agents: speech-to-text, LLM and text-to-speech pipelines or realtime models, latency budgets, barge-in | Nice-to-have | An occasional high-value engagement; know the shape, not a day-one skill. | Advanced |

#### C12. Security, governance and production reliability

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| C49 | Prompt injection and jailbreaks: direct and indirect injection, OWASP LLM Top 10 (2025) | Critical | Agents that read untrusted content and hold powerful tools are a live attack surface in every deployment. | Intermediate |
| C50 | PII handling and data governance: redaction before model calls, residency, zero-retention terms, log hygiene | Critical | Enterprise deals depend on data governance, so design it in from day one. | Intermediate |
| C51 | Excessive-agency controls: least-privilege tools, approval gates, iteration caps, deterministic fallbacks | High | Bounded blast radius is what moves a demo into production. | Intermediate |
| C52 | Reliability for LLM apps: retries with backoff, timeouts, model fallback, idempotency keys, rate-limit handling | High | Model APIs fail and throttle; agents need distributed-systems resilience plus LLM-specific fallbacks. | Intermediate |
| C53 | Human-in-the-loop design: approval gates, confidence escalation, audit logs, rollback, pause and resume | High | Enterprises adopt agents incrementally, so designing the human checkpoint is a core deliverable. | Intermediate |
| C54 | Production agent operations: per-tenant budgets, eval gates in CI/CD, canary rollouts, environment separation | High | You own the cost, uptime and safe rollout of the agent once it is live at the client. | Advanced |

### (D) Cloud, deployment, security and data integration

A junior FDE does not run a platform team, but must get an AI service running inside a client's cloud or VPC, with secrets handled properly, a repeatable pipeline, observability and a credible security story. The notes rank containers and one cloud first, then CI/CD and scripting, client data, observability, and security and compliance. Infrastructure as Code and Kubernetes sit lower for juniors, who mainly read, operate and modify existing manifests and stacks ([DevOps roadmap](https://github.com/milanm/DevOps-Roadmap)). Data integration carries a lot of weight. The notes infer that much of an FDE's time goes into connecting AI to messy client data, a judgment without a cited figure behind it. Deployment topology follows data sensitivity, so VPC, on-premises and air-gapped variants all appear.

#### D1. Containers

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D1 | Docker images and Dockerfiles: layers, slim or distroless bases, multi-stage builds, non-root user, pinned versions | Critical | The portable artifact you hand a client so it runs the same on their infrastructure. | Basics |
| D2 | Docker runtime: port mapping, volumes, environment injection, logs and exec for debugging | Critical | You debug 'works on my machine' failures inside client environments. | Basics |
| D3 | docker-compose multi-service stacks: API, Postgres, vector store, reverse proxy; depends_on, healthchecks, .env files | Critical | The fastest way to stand up an AI app with its databases for a demo or a small on-premises install. | Basics |
| D4 | Container registries and image scanning: ECR, ACR, Artifact Registry, Docker Hub, GHCR, Trivy, mirrored registries | High | Clients pull your images from a registry, and air-gapped sites need private or mirrored ones. | Intermediate |
| D5 | Kubernetes objects and operations: Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, kubectl, probes, resource limits | High | Many enterprises run EKS, GKE, AKS or OpenShift, and you must deploy and troubleshoot there. | Intermediate |
| D6 | Helm: install and tune existing charts through values.yaml | Medium | Enterprise applications often ship as Helm charts. | Intermediate |
| D7 | Cluster administration, operators, service mesh, autoscaling internals | Nice-to-have | Usually the platform team's job; specialize only on infrastructure-heavy accounts. | Advanced |

#### D2. Cloud platforms and core services

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D8 | Choosing the cloud: AWS first, awareness of GCP and Azure, mapping service categories across clouds | Critical | Clients dictate the cloud; the transferable skill is the service category, not the brand name. | Basics |
| D9 | Identity and access management: roles and least-privilege policies (AWS IAM, GCP IAM, Entra ID and RBAC) | Critical | Every client deployment starts with roles and permissions. | Basics |
| D10 | Compute: VMs and container services (EC2, ECS, EKS, App Runner, Cloud Run, GKE, Container Apps, AKS) | Critical | This is where your AI service actually runs. | Basics |
| D11 | Object storage: S3, Cloud Storage, Azure Blob | Critical | Holds client document drops, model artifacts and exports. | Basics |
| D12 | Serverless functions: Lambda, Cloud Functions, Azure Functions | High | Cheap glue for webhooks, light inference and scheduled jobs; suits bursty traffic. | Intermediate |
| D13 | Managed databases: RDS and Aurora, Cloud SQL, Azure SQL, Cosmos DB, DynamoDB, Firestore | High | You rarely self-host production Postgres at a client. | Intermediate |
| D14 | Secrets management: AWS Secrets Manager or SSM, GCP Secret Manager, Azure Key Vault | Critical | A leaked client key is a serious incident; secrets never go in code or images. | Basics |
| D15 | Managed AI services inside the client's cloud: Bedrock or SageMaker, Vertex AI, Azure OpenAI or AI Foundry | Medium | Clients may require model hosting inside their own cloud for data control. | Intermediate |
| D16 | VPC basics: subnets, security groups, private endpoints, VPN and PrivateLink | High | You deploy inside a client VPC, often with no public internet egress. | Intermediate |
| D17 | Load balancers, DNS and CDN | High | Routes traffic to the service and is needed as usage grows. | Intermediate |

#### D3. Deployment patterns

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D18 | 12-factor configuration and per-environment separation (dev, staging, production) | Critical | The same image must run in your sandbox and the client's production with only environment changes. | Basics |
| D19 | Serverless versus containers: the deployment-shape decision | Critical | A wrong call means runaway GPU bills or cold-start latency, and you will make this call on most engagements. | Intermediate |
| D20 | Reverse proxies and ingress: Nginx, Caddy, Traefik, cloud load balancers; TLS termination, rate limiting | High | Puts TLS and an authentication layer in front of the agent API. | Intermediate |
| D21 | Managed PaaS shortcuts for pilots: Cloud Run, App Runner, Render, Fly.io, Vercel | High | The fastest path to a live pilot before hardening into client infrastructure. | Intermediate |
| D22 | Blue/green and canary releases, and rollbacks | Medium | Enterprise change windows require safe, reversible deployments. | Advanced |

#### D4. CI/CD

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D23 | GitHub Actions syntax: workflows, triggers, jobs, steps, runners | Critical | The baseline pipeline is learnable in a day and reused on every engagement. | Basics |
| D24 | Build, test and lint jobs with secrets, needs-gating and branch conditions | Critical | Client security teams expect tested, reproducible builds, not manual uploads. | Intermediate |
| D25 | Building and pushing Docker images from CI | Critical | Connects each code change to the artifact the client actually runs. | Intermediate |
| D26 | Deploy jobs, environments and manual approval gates | High | Enterprise production often needs a human gate. | Intermediate |
| D27 | Self-hosted runners inside client networks | Medium | Air-gapped and VPC-only clients cannot use hosted runners. | Advanced |
| D28 | GitLab CI, Jenkins and Azure DevOps awareness | Medium | The client may mandate its own CI tool. | Intermediate |

#### D5. Observability

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D29 | Structured logging and centralized logs: CloudWatch, Cloud Logging, ELK, Loki | Critical | This is the first tool when a client says the agent is broken. | Basics |
| D30 | Metrics and dashboards: Prometheus and Grafana, or Datadog | High | Shows the client uptime, latency and throughput. | Intermediate |
| D31 | Alerting, uptime monitoring and health checks | High | You must learn that a service is down before the client does. | Intermediate |
| D32 | Distributed tracing with OpenTelemetry | Medium | Traces one request across the API, retrieval, model and tools. | Advanced |
| D33 | Error tracking with Sentry | High | The fastest way to triage exceptions in a deployed service. | Intermediate |
| D34 | Production LLM dashboards: token and cost tracking, online quality checks, guardrail hit rates | High | Cost per request and output quality are first-class service levels for an AI deployment. | Intermediate |

#### D6. Security and compliance

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D35 | HTTPS, TLS and certificates | Critical | A client security review fails immediately without TLS everywhere. | Basics |
| D36 | Enterprise identity integration: SSO (SAML, OIDC), Okta and Entra, least-privilege client access | High | Enterprise applications must integrate with the client's identity provider. | Intermediate |
| D37 | API gateways, rate limiting and WAF | Medium | Protects and meters the agent API exposed to client users. | Intermediate |
| D38 | Compliance vocabulary: SOC 2 Types I and II, HIPAA, GDPR, PII and PHI, DPAs and subprocessors | High | You must speak this language in security reviews even if you do not own the audit. | Intermediate |
| D39 | Government accreditation: RMF, NIST 800-53, STIGs, FedRAMP | Nice-to-have | Relevant only on public-sector accounts. | Advanced |

#### D7. Client environments and deployment topologies

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D40 | Client access: VPN, bastion or jump hosts, SSO, least-privilege roles | High | You cannot work inside the environment without it. | Basics |
| D41 | Single-tenant VPC deployment | High | The most common enterprise ask for AI. | Intermediate |
| D42 | Deployment topologies: multi-tenant SaaS, single-tenant VPC, BYOC, on-premises, air-gapped | High | Data sensitivity decides which topology you build. | Intermediate |
| D43 | On-premises deployment: self-hosted everything, often on Kubernetes or OpenShift | Medium | Regulated and strict-residency clients need it. | Advanced |
| D44 | Air-gapped deployment: private registries, vendored dependencies, offline models | Medium | Reshapes the whole supply chain for defense, finance and healthcare clients. | Advanced |
| D45 | Data residency and sovereignty: region pinning, in-region processing | High | Residency rules decide where data and inference may physically run. | Intermediate |
| D46 | Self-hosted open-weight model serving: vLLM, Ollama, TGI | High | Required when a client forbids sending data to external LLM APIs. | Advanced |

#### D8. Data integration

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D47 | Python for data: pandas, requests, database drivers | Critical | The glue for ingestion, cleaning and loading. | Basics |
| D48 | ETL versus ELT: when each applies | High | The choice follows the client's warehouse and compliance constraints. | Intermediate |
| D49 | Ingestion from client sources: Postgres, MySQL, SQL Server, REST APIs, CSV, JSON, Parquet, Excel, SaaS connectors | High | Client data is never in one clean place; this is the daily reality of the role. | Intermediate |
| D50 | Data warehouses: Snowflake, BigQuery, Redshift (connect, query, load) | High | Client analytics data often lives here and makes strong agent context. | Intermediate |
| D51 | Data cleaning and validation: deduplication, nulls, schema and type checks | High | Garbage in produces a hallucinating agent and noisy evals. | Intermediate |
| D52 | Orchestration: Airflow, Prefect, Dagster (DAGs, schedules, retries, dependencies) | Medium | Turns a one-off script into a reliable scheduled pipeline. | Advanced |
| D53 | dbt transforms and managed ingestion (Fivetran, Airbyte, AWS Glue) | Medium | Often already in the client's stack, and faster than hand-rolled connectors. | Advanced |
| D54 | Scheduled RAG ingestion pipelines: chunk, embed and load into a vector store | High | This AI-specific data pipeline is the one an FDE builds most often. | Intermediate |

#### D9. Scaling, cost and infrastructure as code

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| D55 | Horizontal scaling, load balancing and autoscaling | Medium | Needed when a pilot turns into production traffic. | Advanced |
| D56 | Infrastructure cost control: GPU right-sizing, autoscale-to-zero, caching | High | FDEs are accountable for the client's cloud and model bill. | Intermediate |
| D57 | Terraform: providers, resources, state, plan and apply, modules | Medium | Read and modify existing stacks first; the cloud note rates it Medium for juniors even though postings list it often. | Intermediate |
| D58 | Pulumi, CDK and Ansible | Nice-to-have | Pick these up only if a client standardizes on them. | Advanced |

### (E) Customer-facing and solutions skills

The notes treat customer-facing skill as the differentiator and the hardest part to teach yourself. A Salesforce FDE director described the role as needing **"more judgment, trust, and communication skills than pure coding"** ([Salesforce](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/)). Much of the discovery and demo advice comes from solutions-engineering practitioner guides ([Guideflow](https://www.guideflow.com/blog/solutions-engineer-guide)). Two numbers in this pillar are weak. A survey in which 90% of respondents rate communication as very important against 7% for technical skill is single-vendor and unverified ([Reprise](https://www.reprise.com/resources/blog/survey-solutions-engineer-skills)). The claim that the non-code interview round is the usual filter comes from prep-vendor and candidate reports.

#### E1. Discovery and framing

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| E1 | Requirements discovery and scoping: open and probing questions, five whys, SPIN and Gap Selling, separating stated requirements from decision criteria | Critical | Everything downstream depends on framing the real problem; the notes call this the most self-teachable differentiator. | Basics |
| E2 | Business acumen and domain learning: glossaries, shadowing, reading client documents, teach-back | High | You must sound credible in the client's vocabulary and understand why they want a feature. | Intermediate |
| E3 | Working with ambiguity and autonomy: decomposing unclear problems, making reversible decisions, owning delivery end to end | Critical | The role is defined by undefined problems and minimal supervision. | Intermediate |

#### E2. Communication and writing

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| E4 | Technical communication to mixed audiences: the ladder of abstraction from business outcome down to code | Critical | Adoption depends on executives understanding the work, and postings name this skill explicitly. | Basics |
| E5 | Written deliverables: design docs, decision memos, runbooks, READMEs with assumptions and next steps, status updates | Critical | Written artifacts carry an engagement after the call ends; hiring managers look for tradeoffs in READMEs. | Intermediate |

#### E3. Building and demonstrating solutions

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| E6 | Scrappy prototyping and POCs: working prototypes in days on synthetic data, knowing what to cut | High | A working prototype proves feasibility and moves the conversation forward. | Intermediate |
| E7 | Demos, POCs and pilots: stakeholder-specific scripts, show-don't-tell, rehearsed failure recovery | High | Tailored demos win the next meeting; generic feature tours do not. | Intermediate |
| E8 | Presentation and whiteboarding: live architecture sketches, situation-complication-resolution storytelling, executive readouts | Medium | Lets you sketch architecture live and tell the story to a room that is not technical. | Intermediate |
| E9 | Objection handling: find the root concern (security review, residency, cost) and answer with specifics | High | An 'SSO?' question is often really 'will this pass our security review?' | Intermediate |

#### E4. Stakeholders, trust and pressure

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| E10 | Stakeholder and project management basics: champions and blockers, expectation setting, scope change, adoption, milestones and risk logs | High | Delivery without adoption fails, and scope changes arrive constantly. | Intermediate |
| E11 | Conflict resolution and composure under pressure with frustrated executives | High | Soft skills decide whether technical work is ever adopted, and incidents make executives frustrated. | Intermediate |
| E12 | Trusted-advisor posture: credibility, reliability, customer empathy, saying no | Medium | Trust compounds over years; the notes say to seed it early. | Advanced |

#### E5. Role fit, feedback and proof

| # | Topic | Importance | Why it matters for an FDE | Learning stage |
|---|---|---|---|---|
| E13 | Field-to-product feedback loop: turning customer findings and eval failures into product input | High | The FDE role includes feeding field learnings back to the product team, and eval failures are the strongest evidence. | Intermediate |
| E14 | Interview readiness: decomposing a vague goal, practical coding against a spec, customer or case rounds | High | The notes say the non-code round often decides the outcome, so prepare decomposition and case stories as well as code. | Intermediate |
| E15 | Portfolio and public proof-of-work: live deployed URL, demo video, eval write-up, mock discovery and decision memo | High | Hiring signals favor deployed, evaluated projects with documented tradeoffs over tutorial repositories. | Intermediate |

## 4. Flagship projects by subject
Each subject gets one flagship project. The five projects share one fictional agtech client, which fits this repository's agriculture domain and the notes' own suggestion. They can later combine into the overall capstone in section 6. The project names are mine. Each table maps features to topic IDs. The coverage line gives the fraction of that subject's topics the project exercises. The mapping is my judgment, not a published rubric, and the stretch items are marked as such.

### Fieldkit: a typed ingestion CLI for field data

Fieldkit is a typed Python command-line tool. It parses messy sensor and field exports into validated models, fetches a remote sensor API asynchronously, and ships a small typed TypeScript client. Build it as a series of small pull requests, so the Git and review habits are exercised along with the code.

| Feature | Topic IDs exercised |
|---|---|
| Repository scaffold: uv project, pyproject.toml, Ruff, pre-commit; all changes through feature branches and squash-merged PRs | A4, A3, A2, A15 |
| Domain model for sites, sensors and readings as classes and dataclasses, with custom exceptions and a layered package layout | A5, A7, A16 |
| Streaming parser for large CSV and JSON exports, built on generators and comprehensions | A2, A8, A6 |
| Retry and timing decorators; a context manager that cleans up temporary files | A8, A5 |
| Async fetcher for a sensor-data HTTP API using httpx, asyncio.gather and timeouts | A9, A7 |
| Lookup benchmark: list versus dict versus set on one million rows, with Big-O notes in the README | A6, A2 |
| Test suite: fixtures, conftest.py, parametrized parser tests, mocked HTTP, coverage gate in CI | A10, A11 |
| Test-first build of the date-normalization module | A12, A10 |
| CLI built with typer or argparse, plus a bash wrapper for scheduled ingestion | A1, A4 |
| Seeded timezone bug: reproduce, step through with pdb, locate with git bisect, add a regression test | A13, A10 |
| Read and trace an open-source Python parsing library, then submit one small upstream PR | A14, A3, A15 |
| Two rounds of written code review on your own PRs | A15, A3 |
| TypeScript client typed from the same JSON Schema, with a minimal React page | A17, A18, A7 |
| Stretch: a Go spike rewriting the parser hot path, measured against Python | A19 |
| Stretch: refactor the exporters with Strategy and Factory patterns, and document why each fits or does not | A20, A16 |

**Coverage: 20 of 20 subject topics (100%).** Every topic in this subject is exercised by at least one feature.

### Farm-API: a FastAPI service over Postgres

Farm-API is a FastAPI service over Postgres. It stores sites, sensors and readings, accepts signed webhooks and runs background ingestion. The other projects call it, so build it to be deployable from the start.

| Feature | Topic IDs exercised |
|---|---|
| Hand-built HTTP exercises with curl or httpie against a public API, including status-code and idempotency experiments | B1, B2 |
| REST endpoints for sites, sensors and readings with resource naming, pagination and correct status codes | B2, B5 |
| FastAPI service with Pydantic request and response models, dependency-injected database sessions and generated OpenAPI docs | B5, B1 |
| Authentication: API keys for devices, OAuth 2.0 client credentials and JWT for users, scoped permissions | B4 |
| Schema and migrations: sites, sensors, readings, and a sensor-to-crop junction table with foreign keys | B10, B13 |
| Reporting queries with joins, CTEs and window functions for seven-day moving averages | B9 |
| Index tuning: EXPLAIN ANALYZE on readings(sensor_id, ts) before and after an index, written up | B11 |
| Transactional batch import that rolls back on a bad row, plus an isolation-level experiment | B12 |
| Consumer for a public weather API with timeouts, retries, pagination and rate-limit handling | B3 |
| Webhook receiver for station alerts with HMAC signature checks and idempotency keys | B7 |
| Background ingestion queue (RQ or Celery on Redis), with job status stored in Postgres | B18, B16 |
| Redis cache for expensive report endpoints, with Cache-Control headers | B19, B14 |
| Deployment configuration: uvicorn or gunicorn workers behind a reverse proxy, environment-based settings, structured logs | B16, B17 |
| Time-series design note: partitioning and replication trade-offs for readings | B15, B20 |
| Architecture diagram and failure-mode table for the whole service | B20 |
| Rebuild one endpoint in Flask and compare the code | B6 |
| Stretch: expose one internal service over gRPC or a GraphQL read endpoint | B8 |

**Coverage: 20 of 20 subject topics (100%).** Every topic in this subject is exercised by at least one feature.

### Atlas: a grounded knowledge and action assistant

Atlas follows the agentic note's flagship design for a fictional agtech client. It answers with citations, runs a tool-using agent over MCP servers, and gates every change behind an eval suite. Stretch features are marked, and the coverage line counts only what the features exercise.

| Feature | Topic IDs exercised |
|---|---|
| Streaming chat UI that shows answers with inline citations | C8, C7, C10 |
| Model router: a Haiku-class model for classification and routing, a Sonnet-class default, an Opus-class escalation path, measured on cost and latency | C6, C46, C9, C5 |
| Document ingestion for PDFs and scans: layout-aware parsing and OCR, semantic chunking, embeddings and a vector store with metadata | C47, C20, C21, C22 |
| Hybrid retrieval combining BM25 and vectors, with reciprocal rank fusion and cross-encoder reranking | C23, C24, C22 |
| Grounded Q&A with inline citations and an explicit 'I do not know' path | C19, C10, C40 |
| Tool-using agent for tickets, CRM and calendar, first built as a raw API loop and then compared with a framework | C27, C29, C16, C18, C28 |
| Custom MCP servers wrapping the client's internal APIs, consumed by the agent | C33, C34 |
| Structured extraction into validated Pydantic objects, with few-shot examples at low temperature | C13, C17, C11, C5 |
| Orchestrator with specialist sub-agents, kept only where they beat a single agent | C32, C30 |
| Memory: conversation compaction and a per-user long-term store, under an explicit context budget | C31, C42, C43 |
| Prompt caching on the stable system prompt, tool definitions and reference documents; prompt templates under version control | C15, C14 |
| PII redaction before any model call | C50 |
| Injection hardening: untrusted retrieved and MCP content, least-privilege tools, approval gates | C49, C51, C53 |
| Pause and resume for approvals through LangGraph checkpointing | C36, C53 |
| Eval harness: golden dataset, retrieval recall and nDCG, faithfulness, calibrated LLM-as-judge, run as a CI gate | C25, C37, C38 |
| Tracing of every model and tool step with tokens, latency and cost | C39, C9 |
| Reliability: retries with backoff, timeouts, provider fallback, idempotency keys, iteration caps | C52, C51 |
| Cost controls: per-tenant budgets and batch processing for bulk ingestion | C54, C9 |
| Canary rollout and regression check for prompt and model changes | C54, C37 |
| Framework decision memo comparing a raw SDK with LangGraph, with the code behind each | C35, C36 |
| Decision memo on RAG versus long context versus fine-tuning, with token and cost numbers | C44, C43, C19 |
| Failure analysis of one hallucinated answer, explaining the next-token behavior and the fix chosen | C1, C4, C3 |
| Model comparison: the same eval set across model tiers, with a fallback provider configured | C6, C37 |
| Security review of the assistant against the OWASP LLM Top 10 | C49, C50 |
| Reasoning effort tuned per task, with a quality-versus-latency table | C12, C9 |
| Stretch: LoRA fine-tune of a small model for ticket classification, compared with the prompted baseline | C45, C44 |
| Stretch: voice channel over the same backend | C48 |
| Stretch: contextual retrieval or query decomposition experiment | C26 |
| Stretch: custom eval harness beyond off-the-shelf tools | C41 |

**Coverage: 53 of 54 subject topics (98%).** Not exercised: C2 Transformer internals. These are deliberate stretch or awareness items.

### Enterprise Agent Deployment: from laptop to client VPC

Enterprise Agent Deployment takes Atlas from a laptop to a containerized service inside a simulated client VPC, with CI/CD, observability and a compliance pass. The notes suggest two variants, a fast managed-PaaS pilot and a Kubernetes production build in a VPC. The air-gapped and residency variants are included as features rather than separate projects.

| Feature | Topic IDs exercised |
|---|---|
| Containerize Atlas: multi-stage Dockerfile, slim base image, non-root user, pinned versions | D1, D2 |
| docker-compose stack: API, Postgres with pgvector, Redis, reverse proxy, healthchecks | D3, D20, D2 |
| Push to a private registry with image scanning in CI | D4 |
| Ingestion pipeline: pull from a database, an API and CSV or Parquet files; clean, validate, chunk and embed on a schedule | D47, D49, D51, D48, D54, D50 |
| GitHub Actions: lint, test, build, push, and deploy on green from main, with a manual approval for production | D23, D24, D25, D26 |
| Pilot deployment to a managed PaaS (Cloud Run or App Runner), comparing its compute model with containers | D21, D10, D19 |
| Terraform for the VPC, subnets, security groups, managed database, object storage, secrets store and IAM roles | D57, D16, D13, D11, D14, D9, D8 |
| Production variant on Kubernetes via Helm inside the VPC, with a self-hosted runner | D5, D6, D27, D7 |
| 12-factor settings per environment; nothing sensitive in the image or in Git | D18, D14 |
| HTTPS, an API gateway with rate limiting, and SSO for client users | D35, D37, D36 |
| Observability: structured logs, Grafana or Datadog dashboards, uptime alerts, Sentry | D29, D30, D31, D33 |
| LLM operations dashboard: token cost, latency, online quality checks, OpenTelemetry traces | D34, D32 |
| Cost caps and GPU right-sizing for the ingestion and inference workloads | D56 |
| Load test and autoscaling policy behind a load balancer | D55, D17 |
| Blue/green or canary release with a rollback drill | D22 |
| Air-gapped variant: private registry, vendored dependencies, self-hosted open-weight model via vLLM or Ollama | D44, D46, D43 |
| Residency: pin the deployment to one region and document where data and inference run | D45, D42, D41 |
| Compliance pack: SOC 2 control list, HIPAA-style checklist, subprocessor table | D38 |
| Client access drill: bastion or VPN into the private environment with a least-privilege role | D40 |
| Data-handling review of the pipeline: which fields may leave the VPC, documented against the compliance list | D38, D45 |
| Second pipeline in another CI tool (GitLab CI or Jenkins) | D28 |
| Read and modify a provided Terraform module, and review the plan before apply | D57 |
| Serverless webhook handler for the event trigger | D12 |
| Architecture decision record on deployment topology | D42 |
| Cost experiment: CPU versus GPU instance pricing, and response caching | D56 |
| Ingestion scheduled as an Airflow or Prefect DAG, with dbt transforms in the warehouse | D52, D53 |
| Accreditation readiness note for a public-sector variant, mapped to RMF and NIST 800-53 | D39 |
| Managed AI service (Bedrock or Vertex AI) in the client's cloud as the model endpoint | D15 |
| Stretch: Pulumi or CDK rewrite of one stack | D58 |

**Coverage: 58 of 58 subject topics (100%).** Every topic in this subject is exercised by at least one feature.

### Engagement kit: one discovery-to-demo cycle

The engagement kit runs one full discovery-to-demo cycle for a deliberately vague agtech brief. Its outputs are the artifacts an FDE hands a client: discovery notes, a solution doc, a decision memo, a POC, tailored demos, an objection log and a status cadence, plus a public write-up that shows the work.

| Feature | Topic IDs exercised |
|---|---|
| Mock discovery for an intentionally vague brief: question bank, notes, derived requirements | E1, E2, E3 |
| Stakeholder map with champions, blockers and stated expectations | E10, E12 |
| Solution doc: business outcome, workflow, architecture, code layers | E4, E5 |
| Decision memo with tradeoffs, for example RAG versus fine-tuning, or the cloud choice | E5, E3 |
| POC built in a week on synthetic data, with a 'real versus faked' appendix | E6 |
| Two tailored demos: a plain-language version for an agronomist and a technical one for a CTO, with rehearsed failure recovery | E7, E8 |
| Objection log: security review, data residency and cost questions answered with specifics | E9 |
| Weekly stakeholder update and risk log | E10, E5 |
| Role-play with a frustrated executive, with a written debrief | E11, E8 |
| Field-feedback tickets built from eval failures, each with evidence | E13 |
| Interview drill: whiteboard decomposition of a vague goal, a timed coding task against a spec, a recorded case round | E14 |
| Public write-up, a three-minute demo video, and a README with assumptions and next steps | E15, E5 |
| Commitments tracker: promises made, kept and renegotiated | E12, E11 |
| Executive readout deck in situation-complication-resolution order | E8 |
| Glossary of agtech terms, checked in a teach-back session | E2 |

**Coverage: 15 of 15 subject topics (100%).** Every topic in this subject is exercised by at least one feature.

## 5. Cross-subject learning order
The order runs from language and HTTP fundamentals, through LLM application basics, retrieval, evaluation and agents, into deployment, security and customer delivery, and finally depth. The time estimates are my own. They assume roughly 10 to 12 focused hours a week, and the notes give no time figures. Treat them as a planning placeholder, not a benchmark.

| Phase | Time estimate (weeks, my estimate) | Focus | Topics | Global order | Topic IDs in learning order |
|---|---|---|---|---|---|
| Phase 1: Basics | about 8 | Language, Git and tooling; first HTTP and SQL; the practical LLM model; first customer habits (discovery and plain-language communication). | 20 | 1-20 | A1, A2, A3, A4, A5, A6, B1, B2, B10, B9, A7, A8, A10, A13, A14, C1, C3, C4, E4, E1 |
| Phase 2: Core LLM apps | about 5 | Call models well: SDKs, sampling, prompting, structured output, tool calling and typed I/O; FastAPI and auth; engineering hygiene. | 23 | 21-43 | C7, C5, C6, C10, C11, C13, C12, C8, C9, C14, C15, C16, C17, C18, A9, B3, B5, B4, A15, A16, A11, E3, E5 |
| Phase 3: RAG, evals and agents | about 8 | The retrieval pipeline and how to evaluate it; the agent loop; MCP; frameworks; evals and tracing; first safety controls; context design. | 26 | 44-69 | C19, C20, C21, C22, C23, C24, C25, B11, B12, B13, B14, C27, C28, C29, C37, C39, C40, C49, C51, C31, C33, C34, C35, C36, C42, C44 |
| Phase 4: Deploy, security and customer delivery | about 8 | Containers, CI/CD, one cloud, observability, security and client topologies, data integration, production LLM controls, and the core customer skills. | 60 | 70-129 | D1, D2, D3, D4, D5, D8, D9, D10, D11, D12, D13, D14, D16, D18, D19, D20, D21, D23, D24, D25, D26, D57, D29, D30, D31, D33, D34, D35, D36, D38, D40, D41, D42, D45, D47, D48, D49, D50, D51, D54, D56, B16, B17, B18, B19, B7, C50, C52, C53, C54, A17, A18, E2, E10, E6, E7, E8, E9, E11, E13 |
| Phase 5: Advanced and specialization | about 6 to 10, ongoing | Depth and specialization: advanced retrieval, multi-agent, fine-tuning, multimodal, Kubernetes and self-hosted models, Go and patterns, and interview and portfolio polish. | 38 | 130-167 | C2, C26, C30, C32, C38, C41, C46, C45, C47, C48, C43, B6, B8, B15, A19, A20, A12, D7, D6, D22, D27, D28, D32, D37, D43, D44, D46, D52, D53, D55, D58, D39, D15, D17, B20, E12, E14, E15 |

Two sequencing choices matter. First, customer skills start early on purpose. The notes braid the customer layer in from day one, so discovery and plain-language communication sit in phase 1, while the heavier customer work (objections, demos, stakeholder management) is concentrated in phase 4, when there is a deployment to talk about. Second, evaluation sits in phase 3 rather than phase 5. The notes call evals the single highest-leverage skill for a portfolio, and they say to evaluate retrieval directly rather than rely on impressions. Phase 5 holds mostly Medium and Nice-to-have depth, plus the interview and portfolio work that only pays off once there is something to show.

## 6. Overall capstone: Harvest Desk
Harvest Desk is my name for the overall capstone. It is one deployed assistant for the fictional agtech client. It answers grounded questions over the client's documents, takes a small set of actions in the client's systems through MCP servers, serves them through a backend with authentication, and ships through CI/CD into a VPC with an eval gate, observability and a compliance pass. The five subject projects are its building blocks. The core below is the part a junior should finish in about 20 part-time weeks, which is my estimate. The stretch layer, meaning the topics not in the core, is where depth goes.

| Component | Core topic IDs |
|---|---|
| Discovery, solution doc and decision memo for a vague agtech brief (M0) | E1, E2, E3, E4, E5, E10, E9, E6 |
| Fieldkit ingestion CLI for messy field exports (M1) | A2, A5, A7, A6, A8, A9, A1, A4, A3, A10, A11, A15, A16, A13, A14 |
| Farm-API backend: REST, auth, Postgres, transactions, webhooks, background jobs, cache (M1, M3) | B1, B2, B3, B4, B5, B10, B9, B11, B12, B13, B7, B18, B19, B16, B17, B20 |
| Atlas agent: hybrid RAG with reranking, tool-using agent, MCP servers, structured output (M1 to M3) | C19, C20, C21, C22, C23, C24, C27, C29, C28, C16, C18, C33, C34, C17, C13, C31, C42, C35, C36, C44, C10, C11, C7, C8, C6, C9, C15, C14, C3, C4, C5, C12, C1 |
| Evals, tracing and safety: golden set, CI gate, injection hardening, PII redaction, approvals (M2, M3) | C25, C37, C38, C39, C40, C49, C51, C50, C53, C52, C54, C43 |
| Packaging and deployment: Docker, compose, GitHub Actions, cloud services, secrets, configuration (M4, M5) | D1, D2, D3, D4, D23, D24, D25, D26, D8, D9, D10, D11, D13, D14, D16, D18, D19, D20, D57, D35, D29, D30, D31, D33, D34, D56 |
| Data pipeline feeding the knowledge base on a schedule (M2, M5) | D47, D48, D49, D50, D51, D54 |
| Client access, deployment topology and residency decisions for the VPC (M5) | D36, D40, D41, D42, D45, D38, D21 |
| Customer delivery: readout, field feedback, portfolio write-up, rehearsed demos (M6) | E8, E7, E11, E13, E15, E12 |


The core covers 129 of 167 topics (77%): A 15 of 20, B 16 of 20, C 45 of 54, D 39 of 58, E 14 of 15. The 38 topics outside the core break down as 0 Critical, 7 High, 19 Medium, 12 Nice-to-have. None is dropped from the curriculum; each still appears in section 3 and in the JSON file, and the stretch layer is where a junior goes after the core.

**Outside the core (topic IDs):** A12, A17, A18, A19, A20, B6, B8, B14, B15, C2, C26, C30, C32, C41, C45, C46, C47, C48, D5, D6, D7, D12, D15, D17, D22, D27, D28, D32, D37, D39, D43, D44, D46, D52, D53, D55, D58, E14.

### Milestone plan

| Milestone | Weeks (estimate) | Done when |
|---|---|---|
| M0 Discovery | 1 to 2 | Mock discovery log, stakeholder map, solution doc and decision memo exist for the vague brief. |
| M1 Local prototype | 3 to 6 | Fieldkit ingests sample exports; Farm-API serves CRUD with auth on Postgres; a raw tool-calling loop answers one question. |
| M2 Grounded agent | 7 to 11 | Hybrid RAG with reranking and citations; a tool-using agent; golden set and CI eval gate; tracing on every step. |
| M3 Hardening | 12 to 14 | MCP servers wrap two client systems; injection hardening; PII redaction; approval gates; webhook with signature checks. |
| M4 Containerize | 15 to 16 | Docker images and a compose stack; GitHub Actions runs lint, test, build, push and deploy to staging. |
| M5 Deploy to VPC | 17 to 18 | Terraform-provisioned VPC; Helm or managed deploy; logs, metrics and alerts; a rollback drill. |
| M6 Demo and handoff | 19 to 20 | Tailored demos, readout, runbook, public write-up, and a field-feedback list drawn from evals. |


## 7. Resources
The resources below come from the notes and are listed free first within each subject. Course titles and prices were not checked against live catalogs, and several sources in the notes could not be fetched during research.

| Subject | Free first | Paid or optional |
|---|---|---|
| A. Python and software engineering | CS50P and CS50x; [Python docs](https://docs.python.org); Real Python; [uv vs pip guide](https://realpython.com/uv-vs-pip/); [Pro Git](https://git-scm.com/doc); MIT Missing Semester; Learn Git Branching; Google's code review developer guide; The Odin Project (JavaScript path); [TypeScript handbook](https://www.typescriptlang.org/docs/); [roadmap.sh](https://roadmap.sh/) | Fluent Python, 2nd ed. (Ramalho, 2022); The Pragmatic Programmer; A Philosophy of Software Design (Ousterhout); Python Testing with pytest (Okken); Clean Code (read critically) |
| B. APIs, backend and databases | [FastAPI docs](https://fastapi.tiangolo.com); MDN HTTP docs; [PostgreSQL docs](https://www.postgresql.org/docs/); pgexercises; Postman, curl or httpie; roadmap.sh backend; 12-Factor App methodology; [Docker docs](https://docs.docker.com/guides/gha.md) for the deployment side | Designing Data-Intensive Applications (Kleppmann), read selectively |
| C. Agentic AI and LLM engineering | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview); [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents); [Anthropic Academy](https://anthropic.skilljar.com/); [Model Context Protocol docs](https://modelcontextprotocol.io); DeepLearning.AI short courses (prompting, RAG, function calling, LangGraph, agents, evals); [OWASP LLM Top 10 (2025) summary](https://www.hackerone.com/ai/owasp-top-10-llms-2025); [awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps); [roadmap.sh AI](https://roadmap.sh/ai); the [aie-book repository](https://github.com/chiphuyen/aie-book) (free companion to the book) | Chip Huyen, AI Engineering (O'Reilly); [Coursera: Building with the Claude API](https://www.coursera.org/learn/building-with-the-claude-api) |
| D. Cloud, deployment, security and data | [Docker's GitHub Actions guide](https://docs.docker.com/guides/gha.md); [GitHub's beginner CI/CD guide](https://github.blog/2022-06-03-a-beginners-guide-to-ci-cd-and-automation-on-github/); [DevOps roadmap repository](https://github.com/milanm/DevOps-Roadmap); roadmap.sh DevOps; HashiCorp Terraform tutorials; AWS Skill Builder; Prometheus and Grafana docs; OpenTelemetry docs; Langfuse docs; Airflow and Prefect tutorials; Snowflake and BigQuery quickstarts; [DataCamp data engineering path](https://www.datacamp.com/ko/blog/how-to-learn-data-engineering); [dbt career skills](https://www.getdbt.com/blog/data-engineer-skills-2025); Kubernetes the Hard Way (optional depth) | AWS Cloud Practitioner, then Solutions Architect Associate; AZ-900 and GCP Cloud Digital Leader for breadth; Terraform Associate exam; Fundamentals of Data Engineering (Reis and Housley) |
| E. Customer-facing and solutions | [Reprise 2025 Solutions Engineering Career Guide (PDF)](https://reprise.com/wp-content/uploads/2025/04/The-2025-Solutions-Engineering-Career-Guide.pdf); [Guideflow SE guide](https://www.guideflow.com/blog/solutions-engineer-guide); [Consensus SE blog](https://goconsensus.com/blog/solutions-engineer); [Salesforce SE tips](https://www.salesforce.com/blog/top-10-solution-engineer-tips/); [DataCamp FDE primer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer); Google's free technical writing courses; YC Startup Library | SPIN Selling (Rackham); Gap Selling (Keenan); The Trusted Advisor (Maister, Green, Galford); Mastering Technical Sales (John Care); Flawless Consulting (Block); On Writing Well (Zinsser) |


## 8. Source reliability and caveats
This report is built only from the five notes. I did not re-fetch any URL for this report, so every link is as the notes cite it. The notes were compiled mainly from search summaries because direct fetches of most external domains were blocked during their research. Two sources were fetched by the note authors: Anthropic's models overview (cited in the agentic note) and Chip Huyen's book table of contents from GitHub. Everything else should be treated as cross-checked only where several independent sources agree.

Where the notes conflict, I report both values and do not treat either as a firm anchor. The Levels.fyi medians, the Decagon model and the Langfuse ownership claim are the clearest cases, and none of them drives a curriculum decision. For tiers, the rule was: take the higher tier for a range unless the note explicitly rated the topic lower for a junior. Tiers I assigned because the notes gave none are ORM (Medium), Flask (Nice-to-have), field feedback (High), interview readiness (High) and portfolio (High).

| Claim | Status | Basis and what to do |
|---|---|---|
| FDE origin at Palantir; Devs and Deltas split | Cross-checked | Pragmatic Engineer and Umbrex agree. The claim that Shyam Sankar pioneered the role is single-source. |
| Demand growth | Direction cross-checked; magnitudes unreliable | Figures from about 350% to over 1,000% come from different sources, bases and definitions. Quote the direction, not one number. |
| Junior pay anchors | Weak | No primary junior band. Levels.fyi shows a median of $205,000 on one page and $225,000 under another filter; the C3.ai associate figure is a single data point. |
| About 60% of time customer-facing | Single-source | getperspective.ai only. |
| Interview round structures | Unverified | Prep-vendor and candidate reports; the notes say they change over time and are not company-confirmed. |
| Decagon's FDE model | Conflicting | Sources disagree, so the curriculum does not use it. |
| Skill lists from job postings | Consistent, but paraphrased | Drawn from search summaries. Direct fetches of posting domains were blocked, so check any quoted bullet against the live posting. |
| Model names, context sizes and prices (Opus 5.5, Sonnet 5.5, Haiku 5.5, Fable 5.2) | Cited to Anthropic's models page, not re-fetched here | The agentic note says some web results gave conflicting or invented lineups. Re-check before any client quote. OpenAI tier names are flagged for verification. |
| Prompt-caching and Batch API discounts | Cited in the notes, not re-checked | Same caveat as model prices. |
| MCP adoption figure (about 97 million monthly SDK downloads) | Unverified vendor figure | The governance facts (donation to the Agentic AI Foundation, December 2025) agree across sources; the download count does not. |
| Langfuse acquisition by ClickHouse (January 2026) | Conflicting | The agentic note cites vendor reporting; the cloud note could not confirm it. Do not rely on it. |
| uv 'ten to one hundred times faster' than pip | Blog estimate | Indicative only. |
| FastAPI passing Flask in GitHub stars and satisfaction | Single blog figure | Use qualitatively. |
| Data-structure share of NYC postings (93% and 85%) | Single analysis of 50 postings | Not independently verified. |
| 90% rate communication 'very important' against 7% for technical skill | Single-vendor survey | Unverified; directional only. |
| Serverless break-even near 30 to 35% utilization | Unsourced rule of thumb | Check live pricing before advising a client. |
| OWASP Top 10 for Agentic Applications (December 2025) and a 2025 production-database deletion incident | Single-source | One DZone article. Treat the incident as an illustration. |
| Cloud market shares (AWS about 30%, Azure 20 to 23%, Google about 13%) | 2025 estimates from one source group | Dated; verify before quoting. |
| Datadog 'Agent Observability' branding; Langfuse licence change (June 2025) | Single-source | Vendor-level facts; re-check. |
| Free GitHub Actions minutes (about 2,000 a month) | Dated and unverified | Check GitHub's pricing page. |
| Importance tiers | Judgments | No published junior-FDE rubric exists, so every tier is a synthesis. |


The notes' headline claims are the ones most worth trusting: demand is rising steeply, the role is a hybrid of production engineering and customer work, and Python, APIs, SQL, Git and cloud are the common requirements. The shakiest claims are the exact growth percentages, the salary bands, the interview formats and the single-vendor survey. Before any client-facing or hiring use, re-check model names and prices against the live Anthropic and OpenAI pages, and check quoted job-posting language against the live postings.

## 9. Verification update and the 6-month plan

**What changed after verification**

- **Hiring reality.** Anthropic's Forward Deployed Engineer postings mostly ask for 4+ years of experience, and OpenAI's ask for 5+. A true entry-level FDE role at a top AI lab is rare. Palantir's Forward Deployed Software Engineer new-grad and intern track is the realistic junior on-ramp. Other bridge roles are solutions engineer, implementation engineer, integration engineer, and applied AI engineer. Week 26 of the plan covers this application strategy.
- **Books and docs that moved.** Designing Data-Intensive Applications is now in its 2nd edition (2026). LangGraph documentation now lives at docs.langchain.com. The import path of the Python MCP SDK may have changed, so check the current docs before copying old examples.
- **Claude API facts checked against live Anthropic docs.**
  - Models: claude-fable-5-2, claude-opus-5-5, claude-sonnet-5-5, claude-haiku-5-5.
  - Effort is set with `output_config={"effort": ...}`.
  - Structured output uses `client.messages.parse(output_format=Model)` and `.parsed_output`.
  - Prompt caching uses a top-level `cache_control={"type":"ephemeral"}`.
  - Streaming uses `client.messages.stream(...).text_stream`.
- **Link verification log.** The plan has 363 reading links. 89 were machine-verified, either against the Anthropic docs index or by a live 200 response. The other 274 could not be checked from the build sandbox, which could only reach Anthropic domains. They point at well-known sources, but any of them could be stale. The tracker marks checked links and gives a "search the title" fallback for the rest.

**The plan** is 182 days (26 weeks). Each week has 6 study days of 1 to 2 hours and 1 review day. Every day lists what to read, what to do, a worked example, check questions, an optional stretch and a deliverable. All 167 topics are scheduled. Weeks 22 to 25 build the "Harvest Desk" capstone in milestones M0 to M6.
