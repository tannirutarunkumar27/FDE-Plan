# Agentic AI & AI Engineering — Junior FDE Curriculum (Pillar 1, flagship)

> Scope note for the report writer: This is the core pillar. It is written as a ready-to-use,
> ordered curriculum (basics → advanced). Every topic carries an **Importance** tag for a *junior*
> Forward Deployed Engineer building custom agentic solutions for enterprise clients (Critical /
> High / Medium / Nice-to-have), a one-line **Why it matters for an FDE**, scope, and resources.
> Facts that are time-sensitive (model names, prices, tool landscape) are cited inline and dated
> **as of December 2026**. A single flagship capstone that exercises ~all topics is at the end.
>
> FDE framing used throughout: an FDE is a client-facing engineer who ships custom, production AI
> on top of a vendor's models/platform — strong at integration, prompt/context engineering,
> evaluation, and reliability under real enterprise constraints (security, PII, latency, cost).
> They are **not** expected to train foundation models or do ML research.

---

## 0) How to read the importance tiers

- **Critical** — Cannot do the job without it. Learn first, use daily. (LLM API calls, prompt
  engineering, tool/function calling, structured output, RAG basics, the agent loop, evaluation
  basics, prompt injection/security basics, cost/latency/token management.)
- **High** — Needed on most real client engagements within the first few months. (Vector DBs &
  retrieval quality, MCP, one agent framework in depth, observability/tracing, context
  engineering, prompt caching, human-in-the-loop & production reliability.)
- **Medium** — Comes up on specific engagements; know the concepts and when to reach for them.
  (Multi-agent orchestration, fine-tuning/LoRA tradeoffs, multimodality/document AI, reranking
  internals, hybrid search tuning, advanced guardrail stacks.)
- **Nice-to-have** — Differentiators / depth. (Voice agents, transformer internals beyond the
  practical level, GraphRAG, model-routing economics, custom eval frameworks.)

---

## Learning order (basics → advanced), with importance

### MODULE A — LLM Fundamentals (practical mental model)

**A1. How transformers/LLMs work at a practical level** — *Importance: High (concept) / Medium (internals)*
- Scope: next-token prediction; the model is a function `(context) → probability distribution over next token`; what "autoregressive" means; attention as "every token can look at every other token" (no need to derive the math); pretraining vs. post-training (instruction tuning, RLHF/RLAIF) at a conceptual level; why models hallucinate (they predict plausible tokens, not truth); why they are non-deterministic.
- Why it matters for an FDE: You debug prompt/behavior issues all day; a correct mental model prevents superstition ("the model is lying") and guides fixes (give context, constrain output, add retrieval).
- Resources: Anthropic docs intro; Chip Huyen, *AI Engineering* (O'Reilly, 2024/2025) ch. on foundation models — covers prompting, RAG, fine-tuning, agents, dataset engineering, and serving latency/cost bottlenecks ([O'Reilly](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)); 3Blue1Brown "But what is a GPT?" for intuition; Karpathy "Let's build GPT" (optional depth).

**A2. Tokens & tokenization** — *Importance: Critical*
- Scope: text ↔ tokens; ~4 chars/token English rule of thumb; why tokenization affects cost, context limits, and odd behavior (number/spelling tasks); counting tokens before sending; tokenizer differs by model family and changes across generations (e.g., Anthropic introduced a new tokenizer with the Opus 4.7 generation — ~555k words per 1M tokens on current models vs. ~750k words/1M on older ones) ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)).
- Why it matters for an FDE: Token count = cost and latency; you size prompts, chunk documents, and budget context against hard limits daily.
- Resources: Anthropic token-counting endpoint & "Models overview"; `tiktoken` (OpenAI); Anthropic `/messages/count_tokens`.

**A3. Context windows** — *Importance: Critical*
- Scope: context window = everything the model sees per call (system + history + retrieved docs + tools + current turn + output budget); current frontier models offer ~1M-token windows (all current Claude models — Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 — are 1M context / 128K max output) ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)); "lost in the middle" / recall degradation on very long contexts; the window is shared between input and output.
- Why it matters for an FDE: Enterprise docs are huge; you constantly decide what to put in-context vs. retrieve vs. summarize, and you manage conversation history growth.
- Resources: Anthropic "Context windows" & "Long context tips"; OpenAI docs.

**A4. Temperature, sampling, determinism** — *Importance: High*
- Scope: temperature, top-p/top-k, how they trade creativity vs. consistency; low/0 temperature for extraction/classification/structured output, higher for drafting; note that even temperature 0 is not fully deterministic. Newer "reasoning"/thinking models expose an **effort** control and adaptive thinking instead of/alongside temperature (current Claude models use adaptive thinking steered by an `effort` param; extended-thinking budget_tokens mode is deprecated on the newest models) ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)).
- Why it matters for an FDE: Wrong sampling settings are a top cause of flaky agents and failed JSON; you tune these per task.
- Resources: Anthropic/OpenAI API reference (sampling params, `effort`/reasoning params).

**A5. Model families & model selection** — *Importance: Critical*
- Scope (current, Dec 2026): Know the three big closed families and the open ecosystem.
  - **Anthropic Claude** (current lineup): **Opus 5.5** (`claude-opus-5-5`) — default for most agentic/coding/knowledge work, $4/$20 per MTok in/out; **Fable 5.2** (`claude-fable-5-2`) — demanding reasoning & long-horizon agentic, $8/$40; **Sonnet 5.5** (`claude-sonnet-5-5`) — best speed/intelligence balance, $2/$10; **Haiku 5.5** (`claude-haiku-5-5`) — high-volume, latency-sensitive classify/extract/route, from $0.10/$0.50. All 1M context / 128K output, Jun 2026 knowledge cutoff, adaptive thinking ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)).
  - **OpenAI GPT** family (GPT-5.x series in 2026; names/tiers move fast — verify on the official models page before quoting) ([OpenAI changelog](https://developers.openai.com/api/docs/changelog)).
  - **Open models**: Llama, Mistral, Qwen, DeepSeek, Gemma — for self-hosting, data-residency, or cost; weaker but viable with fine-tuning/good scaffolding.
  - Selection axes: capability vs. cost vs. latency; context length; tool-use quality; data-residency/compliance (which cloud: Anthropic API, Amazon Bedrock, Google Cloud/Vertex, Microsoft Foundry); the "tiered" pattern — route cheap/fast model (Haiku-class) for simple steps, escalate to Opus/Fable-class for hard reasoning.
- Why it matters for an FDE: Model choice per step is the single biggest lever on cost, latency, and quality; clients ask "which model and why," and often have a cloud/compliance mandate (Bedrock/Vertex/Foundry).
- Resources: Anthropic "Choosing a model" & "Pricing"; vendor model pages; `claude-api` reference.

---

### MODULE B — Calling LLM APIs in Production

**B1. Calling LLM APIs & SDKs** — *Importance: Critical*
- Scope: Anthropic Messages API & `anthropic` SDK (Python/TS); OpenAI SDK; request shape (system prompt, messages, tools, max_tokens, stop sequences); accessing models via Bedrock/Vertex/Foundry with the same SDK patterns; `async` clients for concurrency; the Batch API (50% discount) for offline/bulk jobs ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)).
- Why it matters for an FDE: This is the literal interface to everything you build; fluency here is table stakes.
- Resources: Anthropic Quickstart & API reference; OpenAI API docs; official SDKs.

**B2. Streaming** — *Importance: High*
- Scope: server-sent events / streaming responses; token deltas; streaming tool calls; why streaming matters for perceived latency in chat UIs; handling partial JSON while streaming.
- Why it matters for an FDE: Enterprise chat/assistant UIs feel broken without streaming; you wire it end-to-end (backend → frontend).
- Resources: Anthropic/OpenAI streaming docs; SDK stream helpers.

**B3. Cost, latency & token management** — *Importance: Critical*
- Scope: price = input tokens × input rate + output tokens × output rate (know current rates, above); measuring p50/p95 latency and time-to-first-token; levers: pick smaller model, cap `max_tokens`, trim context, prompt caching (B-module D5), batching, parallelizing, streaming for perceived latency; cost dashboards & budgets; token/latency as first-class SLOs.
- Why it matters for an FDE: Clients kill pilots over runaway bills and slow responses; you are expected to hit cost/latency targets, not just "make it work."
- Resources: Anthropic Pricing + token counting; Chip Huyen on serving latency/cost bottlenecks ([Pragmatic Engineer interview](https://newsletter.pragmaticengineer.com/p/ai-engineering-with-chip-huyen)).

---

### MODULE C — Prompt Engineering

**C1. System prompts & role/instruction design** — *Importance: Critical*
- Scope: the system prompt sets persona, task, constraints, output contract; be explicit and specific; put stable instructions in system prompt (also helps caching); use XML tags/delimiters (Claude responds well to `<tag>` structure); give the model an "out" (what to do when unsure) to reduce hallucination.
- Why it matters for an FDE: The system prompt is your main control surface before you reach for code; most "the model won't behave" tickets are prompt-shaped.
- Resources: Anthropic "Prompt engineering" & "Claude prompting best practices"; OpenAI prompting guide.

**C2. Few-shot / in-context examples** — *Importance: High*
- Scope: 1–5 well-chosen examples to pin format and edge-case handling; example selection; diminishing returns vs. token cost; when few-shot beats fine-tuning (almost always, to start).
- Why it matters for an FDE: Fastest way to lift accuracy on a client's idiosyncratic format/taxonomy without training anything.

**C3. Chain-of-thought & reasoning** — *Importance: High*
- Scope: "think step by step" / scratchpad; on modern reasoning models this is increasingly built-in (adaptive thinking / `effort` levels) so explicit CoT is less necessary — set effort instead; separating reasoning from final answer (so you can hide/trim CoT from users and cost).
- Why it matters for an FDE: Right reasoning setting is a quality/cost dial; over-thinking is a cost and latency tax, under-thinking fails hard tasks.
- Resources: Anthropic "Extended thinking"/"effort" docs; "Building effective agents" (simplicity first).

**C4. Structured output & JSON mode** — *Importance: Critical* (overlaps D)
- Scope: forcing valid JSON; schema-constrained decoding; JSON mode vs. tool-calling-for-structure; dealing with trailing prose; retry-on-parse-fail loops.
- Why it matters for an FDE: Agents and integrations need machine-parseable output; brittle JSON is a top production failure.

**C5. Prompt templates & management** — *Importance: High*
- Scope: templating (variables, versioning, environment separation); keeping prompts in source control / a prompt registry; A/B-ing prompt versions; avoiding prompt sprawl; prompt-as-config.
- Why it matters for an FDE: Enterprise apps have dozens of prompts; treating them as versioned artifacts (not strings in code) is the difference between maintainable and chaos.
- Resources: LangSmith/Langfuse prompt management; Anthropic prompt templates & Workbench.

**C6. Prompt caching** — *Importance: High*
- Scope: cache large, stable prefixes (system prompt, tool defs, big reference docs, few-shot blocks) so repeated calls pay a fraction; current Claude cache-read pricing ≈ 10% of base input (2.5% on Fable, 5% on Opus 5.5 / Sonnet 5.5); cache writes cost more; order matters (stable content first, variable content last) ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)).
- Why it matters for an FDE: Single biggest cost reduction for agents/RAG with large fixed context; often 5–10× savings on input cost.
- Resources: Anthropic "Prompt caching" docs.

---

### MODULE D — Structured Output & Tool/Function Calling

**D1. Function/tool calling mechanics** — *Importance: Critical*
- Scope: define tools with JSON Schema (name, description, parameters); model returns a structured tool-use request; you execute and return a tool-result; multi-tool and parallel tool calls; tool-choice forcing; the loop (model → tool_use → tool_result → model). This is the substrate of all agents.
- Why it matters for an FDE: Every enterprise agent is "LLM + the client's tools/APIs"; tool calling is how you connect the model to real systems.
- Resources: Anthropic "Tool use" docs; OpenAI function calling; `claude-api` tool-use reference.

**D2. Schemas & validation with Pydantic** — *Importance: Critical*
- Scope: Pydantic models as the source of truth for tool params and structured outputs; generating JSON Schema from Pydantic; validating/parsing model output into typed objects; `instructor` / Pydantic AI patterns for "LLM → validated object"; retries with validation-error feedback to the model.
- Why it matters for an FDE: Typed, validated I/O is what makes LLM output safe to pass into downstream enterprise systems; Pydantic is the de-facto standard in Python AI code.
- Resources: Pydantic docs; `instructor` library; Pydantic AI ([pydantic.dev](https://pydantic.dev/articles/best-llm-evaluation-tools)).

**D3. Tool design for agents** — *Importance: High*
- Scope: writing good tool descriptions (the model reads them like docs); narrow, composable tools; idempotent/safe tools; returning concise, structured tool results; error messages the model can recover from; limiting the tool set (fewer, clearer tools beat many overlapping ones).
- Why it matters for an FDE: Agent reliability is mostly a function of tool quality; bad tool descriptions cause 80% of "the agent did the wrong thing."
- Resources: Anthropic "Building effective agents" (tool/prompt engineering for agents) ([Anthropic](https://www.anthropic.com/engineering/building-effective-agents)).

---

### MODULE E — Retrieval-Augmented Generation (RAG)

**E1. RAG fundamentals & when to use it** — *Importance: Critical*
- Scope: retrieve relevant chunks → inject into context → generate grounded answer; RAG vs. long-context-stuffing vs. fine-tuning; RAG for freshness, grounding/citations, and private data; "why RAG works" (grounds generation in retrieved facts, reduces hallucination, enables citations) ([Chip Huyen AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)).
- Why it matters for an FDE: The most common enterprise ask is "answer questions over our documents/knowledge base" — RAG is the default solution.

**E2. Chunking** — *Importance: High*
- Scope: fixed-size vs. recursive vs. semantic chunking; chunk size/overlap tradeoffs; chunk by semantic boundaries then split only when too big; preserving metadata (source, title, section, page) for citations and filtering; document-structure-aware chunking (headings, tables).
- Why it matters for an FDE: Chunking quality caps retrieval quality; most "RAG gives bad answers" issues trace to chunking. 2026 consensus: go beyond naive "chunk-and-embed" ([dev.to RAG in production 2026](https://dev.to/ai_builder/rag-in-production-in-2026-beyond-naive-chunk-and-embed-3803)).

**E3. Embeddings** — *Importance: High*
- Scope: text → vector; embedding models (OpenAI `text-embedding-3`, Cohere, Voyage, open models like BGE/E5); dimensions, cost, and max input; domain/multilingual embeddings; embedding the query the same way as docs; when to re-embed (model upgrades).
- Why it matters for an FDE: You pick and operate the embedding model; a mismatched or weak embedder quietly tanks retrieval.

**E4. Vector databases** — *Importance: High*
- Scope: ANN indexes (HNSW, IVF); metadata filtering; the main options and when to pick each:
  - **pgvector / Postgres** — when the client already runs Postgres; simplest ops, transactional, good default for many enterprises.
  - **Pinecone** — managed, scales, low-ops; good when you don't want to run infra.
  - **Weaviate / Qdrant / Milvus** — open-source/self-hostable, hybrid search built in; data-residency friendly.
  - **Chroma** — lightweight, great for prototypes/local dev.
  - Trend: fusion/hybrid moving *into* the DB layer to cut latency and glue code ([TDS: hybrid search & reranking](https://towardsdatascience.com/hybrid-search-and-re-ranking-in-production-rag)).
- Why it matters for an FDE: You'll stand up and tune the vector store on-site, often constrained by the client's existing stack (frequently "just use Postgres/pgvector").

**E5. Hybrid search** — *Importance: Medium→High*
- Scope: combine dense (vector) + sparse (BM25/keyword); BM25 catches exact IDs, acronyms, rare technical terms that embeddings blur; merge with Reciprocal Rank Fusion (robust default) or weighted fusion (more control) ([Ubuntu/Canonical: hybrid search & reranking](https://ubuntu.com/blog/hybrid-search-and-reranking-a-deeper-look-at-rag)).
- Why it matters for an FDE: Enterprise corpora are full of part numbers, codes, and jargon where pure vector search fails; hybrid is the 2026 baseline.

**E6. Reranking** — *Importance: Medium→High*
- Scope: retrieve a large candidate set (top 50–100) with cheap retrieval, then rerank with a cross-encoder (query+doc scored together) to get the best few into context; rerankers (Cohere Rerank, Voyage, BGE-reranker); latency/cost tradeoff ([TDS](https://towardsdatascience.com/hybrid-search-and-re-ranking-in-production-rag)).
- Why it matters for an FDE: Cheapest big accuracy win after basic RAG works; frequently the fix for "retrieval returns mostly junk."

**E7. Evaluating retrieval & RAG** — *Importance: Critical*
- Scope: retrieval metrics (recall@k, precision@k, MRR, nDCG); end-to-end RAG metrics (faithfulness/groundedness, answer relevance, context precision/recall); building a labeled eval set from client docs; tools: RAGAS, LangSmith/Langfuse datasets; "evaluate retrieval directly, don't rely on vibes" ([dev.to RAG best practices 2026](https://dev.to/_6638a39c349d7e9c85ee20/rag-best-practices-2026-building-production-ready-retrieval-systems-43jn)).
- Why it matters for an FDE: You must prove the RAG system works and catch regressions; "trust me it's good" doesn't survive enterprise procurement.

**E8. Advanced retrieval (awareness)** — *Importance: Nice-to-have*
- Scope: GraphRAG / knowledge-graph retrieval; agentic/iterative retrieval (the agent decides what to search next); query rewriting/decomposition; parent-document and contextual retrieval (prepend chunk context before embedding). 2026 commentary: "RAG isn't enough" alone — agentic retrieval and structured knowledge are rising ([kubaik: RAG isn't enough in 2026](https://kubaik.github.io/rag-isnt-enough-in-2026/)).
- Why it matters for an FDE: Shows up on hard/high-value engagements; good to recognize and reach for selectively.

---

### MODULE F — AI Agents

**F1. The agent loop (reason–act–observe)** — *Importance: Critical*
- Scope: the fundamental loop — model reasons, calls a tool (act), reads the result (observe), repeats until done; stopping conditions; max-iteration guards; the "augmented LLM" (model + tools + retrieval + memory) as the base building block ([Anthropic "Building effective agents"](https://www.anthropic.com/engineering/building-effective-agents)).
- Why it matters for an FDE: This loop is literally what you build for every agent engagement; internalizing it lets you build agents with raw API calls, not just frameworks.

**F2. Workflows vs. agents (and simplicity-first)** — *Importance: Critical*
- Scope: Anthropic's distinction — **workflows** = predefined code paths orchestrating LLM calls (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer); **agents** = the LLM directs its own steps/tool use dynamically. Core advice: start with the simplest thing that works, add agentic autonomy only when needed — sometimes a single well-prompted call or a fixed workflow beats an agent ([Anthropic](https://www.anthropic.com/engineering/building-effective-agents); [Simon Willison summary](https://simonwillison.net/2024/Dec/20/building-effective-agents)).
- Why it matters for an FDE: The #1 FDE judgment call; over-engineering into a "multi-agent" system when a workflow suffices is the most common and expensive mistake.

**F3. ReAct & tool use in practice** — *Importance: Critical*
- Scope: ReAct (reasoning + acting interleaved) as the canonical pattern; implementing it on top of tool calling; giving the agent good tools (Module D3); guarding against loops/runaway cost.
- Why it matters for an FDE: ReAct-style tool-using agents are the workhorse of enterprise automation.

**F4. Planning** — *Importance: Medium*
- Scope: plan-then-execute vs. interleaved; task decomposition; letting the model draft a plan, then execute steps; re-planning on failure; when explicit planning helps (long multi-step tasks) vs. hurts (adds latency/failure surface).
- Why it matters for an FDE: Useful for long-horizon client tasks (migrations, multi-step research), but easy to over-apply.

**F5. Memory** — *Importance: High*
- Scope: short-term (conversation history, summarization/compaction when it grows); long-term (vector store of past interactions, user/profile facts); scratchpad/working memory; when to persist vs. discard; retrieval of memory as a tool.
- Why it matters for an FDE: Enterprise assistants need continuity across sessions/users; naive "stuff all history" blows the context window and budget.

**F6. Multi-agent systems & orchestration** — *Importance: Medium*
- Scope: orchestrator-worker, specialist agents, handoffs; when multi-agent genuinely helps (parallelizable subtasks, separable skill domains, isolation of context) vs. when it just adds coordination cost and failure modes; shared state and message passing; cost multiplies with agents.
- Why it matters for an FDE: Clients ask for "a team of agents"; your value is knowing when that's real vs. when one good agent + workflow is better, cheaper, and more reliable.
- Resources: Anthropic "Building effective agents"; multi-agent research (orchestrator-workers pattern).

---

### MODULE G — Model Context Protocol (MCP)

**G1. What MCP is & why it matters** — *Importance: High (fast-rising toward Critical for FDEs)*
- Scope: open protocol (introduced by Anthropic, Nov 2024) that standardizes how LLM apps connect to tools/data — the "USB-C for AI tools"; client/server architecture; MCP servers expose **tools, resources, and prompts**; an MCP client (your agent/host app) consumes them; transport (stdio, HTTP/SSE). Lets you reuse integrations across models and apps instead of rebuilding per system. Governance: donated to the Agentic AI Foundation (Linux Foundation) in Dec 2025; ~97M MCP SDK downloads/month by early 2026 (up from ~100k at launch) — treat vendor stats cautiously ([dev.to MCP ecosystem](https://dev.to/jangwook_kim_e31e7291ad98/mcp-ecosystem-in-2026-from-experiment-to-97-million-installs-1jfi); [CIO.com](https://www.cio.com/article/4136548/why-model-context-protocol-is-suddenly-on-every-executive-agenda.html)).
- Why it matters for an FDE: Connecting models to a client's enterprise systems (Jira, Slack, databases, internal APIs) is the core FDE job — MCP is increasingly the standard interface, and "MCP compliance" is showing up in enterprise RFPs/procurement ([cdata: enterprise MCP adoption](https://www.cdata.com/blog/2026-year-enterprise-ready-mcp-adoption)).

**G2. Building & consuming MCP servers** — *Importance: Medium→High*
- Scope: using existing MCP servers (filesystem, GitHub, Postgres, Slack, etc.); writing a custom MCP server to expose a client's internal API/tool; connecting MCP servers to agents (Claude, IDEs, custom hosts); auth and security for MCP (treat server output as untrusted — prompt-injection surface); when MCP vs. plain tool calling.
- Why it matters for an FDE: You'll frequently wrap a client's bespoke systems as MCP servers so any agent can use them.
- Resources: [modelcontextprotocol.io](https://modelcontextprotocol.io); Anthropic MCP docs; reference servers repo; [Stacklok "State of MCP in Software 2026"](https://stacklok.com/wp-content/uploads/2026/01/State-of-MCP-in-Software-2026_FINAL.pdf) (security/governance).

---

### MODULE H — Agent Frameworks (learn one deeply, know the rest)

**H1. Framework landscape & selection** — *Importance: High*
- Scope & 2026 guidance (practitioner consensus; verify specifics against docs — most comparisons are blogs):
  - **LangGraph** — graph/state-machine; explicit control, checkpointing, time-travel debugging, human-in-the-loop; best for complex, controllable production workflows; multi-provider. **Recommended primary framework to learn** for FDE production work.
  - **LangChain** — broad integrations/abstractions; useful glue, but can be over-abstracted; know it because clients have it.
  - **LlamaIndex** — strongest for RAG/data ingestion & indexing; reach for it on document-heavy retrieval.
  - **OpenAI Agents SDK** — minimal, imperative handoff chains; great if the client is all-in on OpenAI, but ties you to OpenAI models (migration cost).
  - **Claude Agent SDK** — Anthropic's agent framework/harness (the tooling behind Claude Code); strong for Claude-based agents, file/tool/subagent patterns.
  - **CrewAI** — role-based "crew" of agents; fast multi-agent prototyping.
  - **AutoGen** — multi-agent conversations/research-oriented.
  - **Pydantic AI** — type-safe, Pydantic-native agents; clean validation story, good for structured/typed enterprise apps.
  - Sources: [rework: LangGraph vs CrewAI vs OpenAI Agents SDK 2026](https://resources.rework.com/tools/ai-data-infra/langgraph-vs-crewai-vs-openai-agents-sdk); [digitalapplied matrix 2026](https://www.digitalapplied.com/blog/openai-agents-sdk-vs-langgraph-vs-crewai-matrix-2026).
- Learning plan for a junior FDE: (1) build the agent loop **from scratch** with raw API tool-calling first (so you understand what frameworks hide — Anthropic explicitly advises understanding the underlying code), (2) go deep on **LangGraph** for orchestration/control + **LlamaIndex** for RAG, (3) be conversant in OpenAI Agents SDK / Claude Agent SDK / Pydantic AI and pick per client stack.
- Why it matters for an FDE: Clients standardize on different frameworks; you must adapt, but also know when to drop the framework and write plain code ([Anthropic: "If you use a framework, understand the code underneath"](https://www.anthropic.com/engineering/building-effective-agents)).

---

### MODULE I — Evaluation & Observability

**I1. Evals** — *Importance: Critical*
- Scope: build task-specific eval sets from the client's real data/queries; metric types — exact/structural (JSON valid, schema match), reference-based (contains expected answer), and **LLM-as-judge** (a model grades outputs against a rubric); offline eval suites run in CI to catch regressions before deploy; golden datasets; measuring before/after on prompt or model changes.
- Why it matters for an FDE: "It works on my 3 examples" is not shippable; evals are how you prove quality, defend against regressions, and justify model/prompt choices to clients.

**I2. LLM-as-judge (done carefully)** — *Importance: High*
- Scope: using a strong model to grade (pairwise or rubric scoring); known biases (position, verbosity, self-preference); calibrating against human labels; pairwise > absolute for reliability; cost of judging.
- Why it matters for an FDE: Most enterprise outputs (summaries, answers, drafts) have no single ground truth; LLM-as-judge is the scalable grader — but you must validate it.

**I3. Tracing & observability** — *Importance: High*
- Scope: trace every LLM/tool/agent step (inputs, outputs, tokens, latency, cost, errors); replay failures; production monitoring & alerting; tools: **LangSmith** (deep LangChain/LangGraph integration), **Langfuse** (open-source, self-hostable — now owned by ClickHouse as of Jan 2026 per vendor reporting), **Braintrust** (eval-to-release, regression-blocking), plus Arize/Phoenix, W&B; OpenTelemetry `gen_ai.*` semantic conventions reduce vendor lock-in ([pydantic.dev eval tools](https://pydantic.dev/articles/best-llm-evaluation-tools); [dev.to Langfuse vs LangSmith vs Phoenix vs Braintrust](https://dev.to/gabrielanhaia/langfuse-vs-langsmith-vs-phoenix-vs-braintrust-the-honest-2026-comparison-253p); [roadmap.sh observability tools](https://roadmap.sh/ai-engineer/observability-tools)).
- Why it matters for an FDE: You can't debug or improve an agent you can't see; enterprise clients demand auditability and cost/latency visibility. Self-hostable (Langfuse) matters for data-sensitive clients.

**I4. Guardrails & hallucination detection** — *Importance: High* (bridges to security)
- Scope: input/output validation; groundedness/faithfulness checks (does the answer cite retrieved context?); schema/PII filters; refusal/escape hatches; libraries (Guardrails AI, NeMo Guardrails) and model-based classifiers; key principle: "a rule in a prompt is not a control" — enforce in code, not just instructions ([CSO Online](https://www.csoonline.com/article/3698533/owasp-lists-10-most-critical-large-language-model-vulnerabilities.html)).
- Why it matters for an FDE: Enterprises need bounded, auditable behavior; guardrails are how you promise "it won't do X."

---

### MODULE J — Context Engineering & Long-Context Strategies

**J1. Context engineering** — *Importance: High*
- Scope: the discipline of deciding *what* goes in the context window and *in what order* — system instructions, tools, retrieved docs, memory, few-shot, current turn; context compaction/summarization; relevance filtering; avoiding context pollution/distraction; ordering for prompt caching; "just-in-time" retrieval vs. pre-loading. Increasingly seen as the successor framing to "prompt engineering" for agents.
- Why it matters for an FDE: With 1M-token windows the bottleneck isn't room, it's signal-to-noise and cost; curating context is the core craft of reliable agents.
- Resources: Anthropic "Context windows"/long-context tips & effective-context guidance; practitioner writing on context engineering (2025–2026).

**J2. Long-context strategies & caching** — *Importance: Medium→High*
- Scope: when to use huge context vs. RAG (cost of 1M-token calls is real); recall degradation / "lost in the middle"; chunk-and-summarize for very long docs; prompt caching for repeated large contexts (Module C6); hierarchical summarization for long conversations.
- Why it matters for an FDE: "Just put all the docs in context" is tempting and sometimes right — but you must reason about cost, recall, and when RAG wins.

---

### MODULE K — Fine-tuning vs. RAG vs. Prompting

**K1. The tradeoff & decision framework** — *Importance: High (judgment) / Medium (hands-on)*
- Scope: the ladder — **prompting first**, then **few-shot**, then **RAG** (for knowledge/grounding), then **fine-tuning** (for behavior/format/style/latency on narrow tasks), often **RAG + fine-tuning** together. Fine-tuning changes *how* the model behaves, not *what facts* it knows → use RAG for knowledge, fine-tuning for form/skill. Chip Huyen's framing: fine-tuning is often a **last resort**; many teams never do it, partly due to the cost/complexity of hosting and maintaining a fine-tuned model ([Pragmatic Engineer interview](https://newsletter.pragmaticengineer.com/p/ai-engineering-with-chip-huyen); [AI Engineering ToC](https://www.oreilly.com/library/view/ai-engineering/9781098166298/)).
- Why it matters for an FDE: Clients ask "should we fine-tune our own model?" far too early; your job is to steer them up the cheaper ladder first and only fine-tune when prompting+RAG provably can't hit the bar.

**K2. Fine-tuning / LoRA basics (awareness)** — *Importance: Medium*
- Scope: full fine-tuning vs. **PEFT/LoRA** (train small adapter weights, cheap, mergeable); dataset prep is the hard part (quality > quantity); when fine-tuning pays off — consistent format/style, domain tone, distillation of a big model's behavior into a small cheap one, lower per-call latency/cost at scale; evaluating a fine-tune against the prompted baseline; serving/hosting a fine-tuned open model. Hosted fine-tuning (OpenAI, open models) vs. self-hosted LoRA.
- Why it matters for an FDE: You rarely train foundation models, but you may fine-tune a small open model (LoRA) for a high-volume narrow task or to cut cost/latency — and you must evaluate whether it was worth it.
- Resources: Chip Huyen *AI Engineering* fine-tuning chapters (reasons to/not to fine-tune, PEFT/LoRA, memory bottlenecks) ([aie-book](https://github.com/chiphuyen/aie-book)); provider fine-tuning docs; Hugging Face PEFT.

---

### MODULE L — Multimodality & Voice (brief)

**L1. Vision, documents & OCR** — *Importance: Medium*
- Scope: image input to multimodal models (all current Claude models accept text+image) ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)); document AI — PDFs, scans, forms, tables; VLM-based extraction vs. traditional OCR; layout-aware parsing; "document RAG" (parse → chunk → embed, keeping tables/figures); structured extraction from documents into Pydantic schemas.
- Why it matters for an FDE: Enterprise data is overwhelmingly PDFs/scans/forms; document ingestion & extraction is one of the most common FDE deliverables.

**L2. Voice agents** — *Importance: Nice-to-have*
- Scope: STT → LLM → TTS pipelines vs. speech-native/realtime models; latency budgets for conversation; barge-in/turn-taking; telephony integration; frameworks (e.g., LiveKit, Pipecat, vendor realtime APIs).
- Why it matters for an FDE: Occasional high-value engagement (call-center/assistant); worth knowing the shape, not a day-one skill.

---

### MODULE M — AI Safety, Security & Reliability

**M1. Prompt injection & jailbreaks** — *Importance: Critical*
- Scope: **direct** injection (user overrides instructions) and **indirect** injection (malicious instructions hidden in retrieved docs/web pages/tool outputs the agent reads — e.g., a webpage the agent summarizes); #1 risk on OWASP Top 10 for LLMs 2025; defenses: segregate/untrust external content, don't rely on system-prompt rules for security, least-privilege tools, human approval for sensitive actions, input/output filtering ([HackerOne OWASP LLM 2025](https://www.hackerone.com/ai/owasp-top-10-llms-2025); [Trend Micro](https://trendmicro.com/en_us/what-is/ai/owasp-top-10.html)).
- Why it matters for an FDE: Agents that read untrusted content + hold powerful tools are a live attack surface in every enterprise deployment; clients' security teams will gate on this.

**M2. PII handling & data governance** — *Importance: Critical*
- Scope: PII detection/redaction before sending to models; data residency & which cloud the model runs on (Bedrock/Vertex/Foundry for in-region/compliance); zero-retention / no-train contractual options; logging hygiene (don't log secrets/PII in traces); consent & audit trails.
- Why it matters for an FDE: Enterprise deals live or die on data governance; you must design for it from day one, not bolt it on.

**M3. Guardrails, excessive-agency & deterministic fallbacks** — *Importance: High*
- Scope: least-privilege tool access; human-in-the-loop approvals for destructive/sensitive actions; output guardrails (schema, policy, groundedness); deterministic fallbacks when the model is uncertain/fails (rules, canned responses, escalate to human); circuit breakers & iteration caps; "a rule in a prompt is not a control" — enforce in code ([CSO Online](https://www.csoonline.com/article/3698533/owasp-lists-10-most-critical-large-language-model-vulnerabilities.html); [HackerOne](https://www.hackerone.com/ai/owasp-top-10-llms-2025)).
- Why it matters for an FDE: Reliability + bounded blast radius is what turns a demo into something an enterprise will put in production.

---

### MODULE N — Deploying Agentic Systems in Production

**N1. Reliability engineering for LLM apps** — *Importance: High*
- Scope: retries with backoff on transient/429/5xx; timeouts; fallback models/providers on outage or overload (model-fallback); idempotency keys for tool actions with side effects; rate-limit handling; graceful degradation; queueing/async for long jobs (Batch API for bulk).
- Why it matters for an FDE: Model APIs fail, rate-limit, and vary in latency; production agents need the same resilience patterns as any distributed system, plus LLM-specific ones.

**N2. Human-in-the-loop & workflow integration** — *Importance: High*
- Scope: approval gates, confidence-based escalation, review queues; designing where a human checks the agent; audit logging for every autonomous action; rollback/undo for agent actions; pause/resume (LangGraph checkpointing).
- Why it matters for an FDE: Enterprises adopt agents incrementally with humans in the loop; designing that boundary is a core FDE deliverable.

**N3. Deployment, cost controls & scaling** — *Importance: Medium→High*
- Scope: serving behind an API/gateway; caching layers; per-tenant cost budgets & quotas; monitoring (latency/cost/error SLOs, token usage); CI/CD for prompts + evals (eval gates in the pipeline); secrets management; environment separation (dev/stage/prod) for prompts and models; canary/gradual rollout of model or prompt changes.
- Why it matters for an FDE: You own the thing in production at the client; cost, uptime, and safe rollout are on you.

---

## Importance summary (quick-reference table)

| Topic | Module | Importance |
|---|---|---|
| Tokens / context windows | A2, A3 | Critical |
| Model families & selection | A5 | Critical |
| Calling LLM APIs & SDKs | B1 | Critical |
| Cost/latency/token management | B3 | Critical |
| System prompts / prompt engineering core | C1 | Critical |
| Structured output / JSON | C4 | Critical |
| Tool/function calling | D1 | Critical |
| Pydantic schemas & validation | D2 | Critical |
| RAG fundamentals | E1 | Critical |
| Retrieval/RAG evaluation | E7 | Critical |
| Agent loop (reason-act-observe) | F1 | Critical |
| Workflows vs. agents (simplicity-first) | F2 | Critical |
| ReAct / tool use in practice | F3 | Critical |
| Evals (incl. LLM-as-judge setup) | I1 | Critical |
| Prompt injection & jailbreaks | M1 | Critical |
| PII handling & data governance | M2 | Critical |
| How transformers work (practical) | A1 | High |
| Streaming | B2 | High |
| Few-shot / CoT / templates / caching | C2,C3,C5,C6 | High |
| Tool design for agents | D3 | High |
| Chunking / embeddings / vector DBs | E2,E3,E4 | High |
| Memory | F5 | High |
| MCP (what & why) | G1 | High (rising) |
| Agent framework (LangGraph deep) | H1 | High |
| LLM-as-judge / tracing & observability / guardrails | I2,I3,I4 | High |
| Context engineering | J1 | High |
| Fine-tune vs RAG vs prompt (judgment) | K1 | High |
| Reliability (retries/idempotency/fallbacks) | N1 | High |
| Human-in-the-loop | N2 | High |
| Hybrid search / reranking | E5,E6 | Medium→High |
| Building MCP servers | G2 | Medium→High |
| Long-context strategies | J2 | Medium→High |
| Deployment/cost controls/scaling | N3 | Medium→High |
| Planning | F4 | Medium |
| Multi-agent orchestration | F6 | Medium |
| Fine-tuning / LoRA hands-on | K2 | Medium |
| Multimodality / document AI / OCR | L1 | Medium |
| Advanced guardrail stacks | M3 | High/Medium |
| Transformer internals (deep) | A1 | Nice-to-have |
| Advanced retrieval (GraphRAG/agentic) | E8 | Nice-to-have |
| Voice agents | L2 | Nice-to-have |

---

## FLAGSHIP CAPSTONE PROJECT

### "Atlas" — Production-grade Enterprise Knowledge & Action Assistant (RAG + Multi-agent)

A single project that exercises nearly every topic above. Framed as a realistic FDE engagement:
a mid-size enterprise wants an internal assistant that (a) answers questions grounded in their
document corpus with citations, (b) takes real actions in their systems (tickets, CRM, calendar)
through tools/MCP, and (c) is safe, observable, evaluated, and cost-bounded enough to run in
production with humans in the loop.

**Recommended stack (2026):** Python + Pydantic/Pydantic AI for typed I/O; Anthropic Claude
(Haiku 5.5 for routing/extraction, Sonnet 5.5 default, Opus 5.5/Fable 5.2 escalation for hard
reasoning) with a fallback provider; LangGraph for orchestration/HITL/checkpointing; LlamaIndex
for ingestion; Postgres + **pgvector** (or Pinecone/Qdrant) for vectors; MCP servers wrapping the
client's internal APIs; Langfuse (self-hostable) or LangSmith for tracing/evals; RAGAS for RAG
evals; Guardrails/NeMo + a PII redactor for safety.

### Feature list → topics exercised

| # | Feature | Topics exercised (modules) |
|---|---|---|
| 1 | Chat UI with **streaming** responses & citations | B1, B2, C1 |
| 2 | **Model router**: Haiku-class for classify/route, Sonnet default, escalate to Opus/Fable on hard queries | A4, A5, B3, F2 |
| 3 | **Document ingestion pipeline**: PDFs/scans/forms → layout-aware parse + OCR → semantic chunking → embeddings → vector store (with metadata) | E2, E3, E4, L1 |
| 4 | **Hybrid retrieval + reranking** (BM25 + vector, RRF fusion, cross-encoder rerank) returning cited chunks | E4, E5, E6 |
| 5 | **Grounded Q&A** with inline source citations and "I don't know" fallback | E1, C1, I4 |
| 6 | **Tool-using agent** (reason-act-observe / ReAct) to create tickets, update CRM, schedule meetings | D1, D3, F1, F3 |
| 7 | Client systems exposed as **custom MCP servers**; agent consumes them | G1, G2 |
| 8 | **Structured extraction** of entities/fields into validated **Pydantic** objects | C4, D2 |
| 9 | **Orchestrator + specialist sub-agents** (retriever agent, action agent, writer agent) — only where it beats a single agent | F4, F6 |
| 10 | **Short- & long-term memory** (conversation compaction + per-user long-term store) | F5, J1, J2 |
| 11 | **Context engineering + prompt caching** on the stable system prompt / tool defs / large reference docs | C5, C6, J1 |
| 12 | **Guardrails**: input/output validation, groundedness/hallucination checks, PII redaction before model calls | I4, M1, M2, M3 |
| 13 | **Prompt-injection hardening**: untrust retrieved/MCP content, least-privilege tools, approval gates | M1, M3 |
| 14 | **Human-in-the-loop** approval for destructive actions; pause/resume via checkpointing | N2, M3 |
| 15 | **Eval harness**: golden dataset, retrieval metrics (recall@k/nDCG), end-to-end faithfulness/relevance, **LLM-as-judge**, run in CI as a gate | E7, I1, I2 |
| 16 | **Observability**: full tracing of every LLM/tool step with tokens, latency, cost; dashboards & alerts | I3, B3 |
| 17 | **Reliability**: retries/backoff, timeouts, provider fallback, idempotency keys on side-effecting tools, iteration caps | N1 |
| 18 | **Cost controls**: per-tenant budgets, caching, batching of bulk ingestion via Batch API, cost SLOs | B3, C6, N3 |
| 19 | **Data governance**: deploy on client's required cloud (Bedrock/Vertex/Foundry), zero-retention config, audit log of all actions | A5, M2, N3 |
| 20 | **A/B and regression testing** of prompt/model changes with canary rollout | C5, I1, N3 |
| 21 (stretch) | **Fine-tune a small open model (LoRA)** for one high-volume narrow task (e.g., ticket classification) and prove it beats the prompted baseline on cost/latency/quality | K1, K2, I1 |
| 22 (stretch) | **Voice channel** (STT→agent→TTS) over the same backend | L2 |

**What the capstone demonstrates for a junior FDE:** end-to-end delivery of a custom agentic
solution under real enterprise constraints — the exact shape of FDE work — while forcing the
simplicity-first judgment calls (workflow vs. agent, RAG vs. long-context vs. fine-tune, single
vs. multi-agent) that separate a competent FDE from someone who just wires up a framework.

---

## Key resources (consolidated)

**Primary docs (authoritative, check for current versions):**
- Anthropic/Claude platform docs — models overview, tool use, prompt caching, extended thinking/effort, context windows, agents ([platform.claude.com/docs](https://platform.claude.com/docs/en/about-claude/models/overview)).
- Anthropic **"Building effective agents"** essay (Schluntz & Zhang) — the canonical workflows-vs-agents framework; start here for agent design ([anthropic.com](https://www.anthropic.com/engineering/building-effective-agents)) + the companion cookbook.
- OpenAI API docs & changelog (models, function calling, structured outputs) ([developers.openai.com](https://developers.openai.com/api/docs/changelog)).
- **modelcontextprotocol.io** + Anthropic MCP docs + reference servers.
- LangChain / LangGraph / LlamaIndex docs; OpenAI Agents SDK; Claude Agent SDK; Pydantic AI docs.
- Vector DB docs: Pinecone, Weaviate/Qdrant, pgvector, Chroma. Eval/obs: Langfuse, LangSmith, Braintrust, RAGAS.

**Books / long-form:**
- Chip Huyen, **_AI Engineering: Building Applications with Foundation Models_** (O'Reilly, 2024/2025) — the single best end-to-end text for this pillar; covers prompting, RAG, fine-tuning (reasons to/not to, PEFT/LoRA), agents, dataset engineering, serving cost/latency ([O'Reilly](https://www.oreilly.com/library/view/ai-engineering/9781098166298/); [aie-book repo](https://github.com/chiphuyen/aie-book)).

**Courses / communities:**
- DeepLearning.AI short courses (prompt engineering, RAG, function calling, LangChain/LangGraph, agents, evals) — fast hands-on ramp.
- Latent Space (podcast/newsletter) and "AI Engineer" reading lists — current-practice pulse for 2025–2026.

**Security:**
- OWASP Top 10 for LLM Applications (2025) — prompt injection #1; use as the security checklist for every deployment ([HackerOne summary](https://www.hackerone.com/ai/owasp-top-10-llms-2025)).

---

## Source-reliability notes (for the report writer)

- **Model names/prices/context are authoritative** from Anthropic's live docs (fetched Dec 2026): current Claude lineup is **Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5**, all 1M context / 128K output, Jun 2026 knowledge cutoff ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). General web search returned **conflicting and partly fabricated** Claude/OpenAI lineups (e.g., spurious "Opus 5.5 release dates," hallucinated GPT-6 entries) — I relied on the official page and flagged OpenAI's exact tier names as "verify before quoting."
- **MCP adoption stats** (97M downloads/month, "MCP in RFPs," market sizes) come mostly from **vendor blogs** (CData, dev.to) — directionally credible that MCP is mainstream and enterprise-relevant in 2026, but specific numbers are unverified; the Dec 2025 Linux Foundation (Agentic AI Foundation) donation is reported consistently.
- **Framework and observability comparisons** are practitioner blogs, not primary benchmarks; adoption/performance figures (download counts, "40% faster") are single-source and should not be quoted as fact. The qualitative positioning (LangGraph=control, CrewAI=role-based prototyping, OpenAI Agents SDK=minimal/lock-in, Langfuse=OSS/self-host, LangSmith=LangChain-native, Braintrust=eval-to-release) is consistent across sources.
- **RAG/eval best practices** (hybrid + rerank baseline, evaluate retrieval directly, go beyond naive chunk-and-embed) are consistent across 2026 sources; specific accuracy-lift numbers are anecdotal single-blog claims — excluded or flagged.
