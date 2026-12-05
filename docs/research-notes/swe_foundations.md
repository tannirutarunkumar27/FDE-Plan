# Software Engineering Foundations for a Junior AI Forward Deployed Engineer (FDE)

> Scope note: This pillar covers the general-purpose software engineering craft a junior FDE needs to build, adapt, deploy, and operate production software inside a customer's environment. It deliberately excludes the "AI/LLM-specific" pillar (prompting, RAG internals, evals, model selection) except where SWE foundations and agentic work overlap (e.g., building MCP servers, consuming LLM APIs). Importance levels (Critical / High / Medium / Nice-to-have) are calibrated for a *junior* FDE at an AI/agentic company, not a senior engineer or an ML researcher.

---

## Key Question 0: What does the FDE role actually demand, and how should that shape the curriculum's priorities?

### Takeaway
FDE postings across AI companies converge on a tight core: production-grade code in **Python plus JavaScript/TypeScript**, strong **API/systems-integration** skill, **relational databases (Postgres)**, high autonomy, and customer-facing communication. At AI/agentic companies the distinctive twist is building **MCP servers, sub-agents, and agent skills** and integrating **LLM APIs** into enterprise systems. This makes APIs, Python, Git, and integration plumbing the Critical center of gravity, with CS theory/algorithms a supporting (not central) skill.

### Cited Findings
- FDE = "a customer-facing engineer embedded with a customer team to build, adapt, deploy, and operate software inside the customer's real production environment"; guides stress strong SWE fundamentals, systems integration, product judgment, and high autonomy in undefined problem spaces — [DataCamp: What is a Forward Deployed Engineer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer); [Salesforce: Forward Deployed Engineer](https://www.salesforce.com/ap/blog/forward-deployed-engineer/)
- A Forward Deployed AI Engineer posting requires "Proficiency in JavaScript/TypeScript, Python, or similar scripting languages" and experience "integrating LLM APIs or AI services into enterprise applications" and "building AI prototypes, RAG systems, or agent-based workflows" — [Wellfound: Forward Deployed AI Engineer](https://wellfound.com/jobs/4185288-forward-deployed-ai-engineer)
- Anthropic FDEs "build production applications on Claude inside customer systems" and produce deliverables such as **MCP servers, sub-agents, and agent skills**, providing "white glove deployment support … in enterprise environments"; standard listings ask 4+ years in a technical customer-facing/SWE-with-consulting role (staff roles 8–10+) — [Anthropic careers (FDE listings via search)](https://www.anthropic.com/careers/jobs/4985877008)
- OpenAI FDE postings ask for "production-grade code across frontend and backend in Python, JavaScript, or comparable stacks"; a NYC software-engineer variant lists "relational databases such as Postgres or MySQL"; related roles want "proficiency in Python and/or JavaScript or TypeScript" plus "familiarity with cloud deployment" and experience "building or deploying systems powered by LLMs" — [OpenAI careers: Forward Deployed Engineer (search synthesis)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)
- An MCP-engineer role guide (2026) lists "Python or TypeScript plus FastAPI" and "API integration depth covering pagination, rate limits, retries, idempotency, and partial failure," plus "agent security (auth, scoping, injection defense)" — [Second Talent: MCP Engineer skills 2026](https://www.secondtalent.com/occupations/mcp-engineer/)
- MCP guidance: design tools around agent workflows, "start with the most valuable 3-5 tools, not all possible endpoints"; FastMCP 2.0 (Python) turns functions into agent-callable tools via `@mcp.tool` — [DataCamp: Building an MCP server with FastMCP](https://www.datacamp.com/id/tutorial/building-mcp-server-client-fastmcp); [awesome-llm-skills mcp-builder SKILL.md](https://raw.githubusercontent.com/Prat011/awesome-llm-skills/master/mcp-builder/SKILL.md)
- Postings commonly expect 25–50% travel and emphasize communicating with technical and non-technical/executive stakeholders — [DataCamp FDE guide](https://www.datacamp.com/blog/what-is-forward-deployed-engineer); [Salesforce FDE](https://www.salesforce.com/ap/blog/forward-deployed-engineer/)

### Inferences
- The role is "T-shaped": broad integration/plumbing skill across the stack, with depth in Python + API work. A junior FDE's SWE foundations should optimize for *shipping working integrations fast in an unfamiliar environment*, not for algorithmic sophistication.
- Because FDEs land in customer codebases they did not write, **reading unfamiliar codebases, debugging, Git collaboration, and the command line are disproportionately important** relative to a typical junior SWE role.
- Vendor blogs (Salesforce/DataCamp) are promotional; weight the first-party Anthropic/OpenAI listings most heavily. Experience bars (4–10+ yrs) are for current openings; a "junior FDE" is largely an aspirational/new-grad framing, so the curriculum should assume no professional experience.

### Gaps
- No single authoritative "junior FDE skills framework" exists; importance levels below are synthesized from postings + general SWE curricula, not a published standard.

---

## Key Question 1: Python mastery — scope, importance, order, resources

### Takeaway
Python is the **Critical, non-negotiable core** for an AI-company FDE. Depth needed spans fundamentals through typing, async/await, decorators/context managers, robust error handling, and modern packaging with **uv** (2025–2026 default), because FDEs ship Python services that call LLM APIs and expose tools.

### Cited Findings
- Python is named in essentially every AI-company FDE/integration posting as a required language — [Wellfound FDE AI Engineer](https://wellfound.com/jobs/4185288-forward-deployed-ai-engineer); [OpenAI FDE (search)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/); [Second Talent MCP Engineer](https://www.secondtalent.com/occupations/mcp-engineer/)
- Packaging/tooling consensus for 2025–2026: **uv** is the default recommendation for new projects — "10–100x faster than pip, ~10x faster than Poetry, replaces 4–5 separate tools, uses standard pyproject.toml"; `uv pip install -r requirements.txt` works as a near drop-in while migrating; Poetry remains strong for publishing-heavy/team projects; pip stays the widest-compatibility baseline — [Real Python: uv vs pip](https://realpython.com/uv-vs-pip/); [DEV: uv vs Poetry vs pip in 2026](https://dev.to/truongandev/uv-vs-poetry-vs-pip-in-2026-which-one-wins-458l); [DataCamp: Python uv guide](https://www.datacamp.com/tutorial/python-uv)
- *Fluent Python* (Luciano Ramalho), 2nd ed. O'Reilly April 2022, is the standard text for idiomatic/advanced Python — [SlideShare: Fluent Python 2022](https://www.slideshare.net/slideshow/luciano-ramalho-fluent-python-clear-concise-and-effective-programmingoreilly-media-2022pdf/256662380)
- CS50's Introduction to Programming with Python covers "reading, writing, testing, and debugging Python," designed for learners with or without prior experience — [CS50P notes (unofficial)](https://www.scribd.com/document/962345983/Python-Notes-CS50-Harvard)

### Inferences (scope, order, importance, resources)
- **Why it matters for an FDE:** Python is the language you'll use to prototype integrations, build FastAPI services, and write MCP servers in front of a customer, often the same day.
- **Importance: Critical.** Everything else depends on it.
- **Learning order (basics → advanced):**
  1. Syntax, control flow, functions, built-in data structures (list/dict/set/tuple), comprehensions — *Critical*
  2. Modules/packages, virtual environments, `pip`, then **uv** for env + dependency + run management (`uv venv`, `uv add`, `uv run`, `pyproject.toml`, lockfiles) — *Critical*
  3. OOP (classes, dunder methods, dataclasses), error handling (try/except, custom exceptions, `raise ... from`) — *Critical*
  4. Type hints + `mypy`/`pyright`, `typing`/`pydantic` models — *High* (Pydantic is the backbone of FastAPI/agent I/O)
  5. Decorators, context managers (`with`, `contextlib`), generators/iterators — *High*
  6. `async`/`await`, `asyncio`, async HTTP (`httpx`) — *High* (LLM API calls and concurrent I/O are async-heavy)
  7. Advanced idioms from *Fluent Python* (protocols, descriptors, concurrency models) — *Medium/Nice-to-have at junior level*
- **Recommended resources:** CS50P (free, beginner); Real Python (task-focused tutorials); official [docs.python.org](https://docs.python.org); *Fluent Python* 2nd ed. (for leveling up); uv docs for tooling.
- **2026 best practice:** default new projects to `uv` + `pyproject.toml`; use type hints + Pydantic v2; prefer `httpx` over `requests` for async; format/lint with **Ruff** (fast, replaces black+flake8+isort).

### Gaps
- Benchmarks for uv speed are from blogs, not independent/official benchmarks; treat "10–100x" as indicative.

---

## Key Question 2: Programming fundamentals & CS basics — how much does a junior FDE really need vs. an ML engineer?

### Takeaway
A junior FDE needs a **working** command of core data structures, Big-O reasoning, and recursion — enough to choose the right structure and spot obvious inefficiencies — but **not** heavy algorithm memorization. This is **less** algorithm-heavy than an ML engineer's math/complexity needs in some areas and overlaps in others; for both, "derive, don't recall" is the modern stance.

### Cited Findings
- Hiring-platform data: DSA appears in "nearly every technical interview"; one dataset of NYC postings found 93% required data structures and 85% algorithms — but "you don't need every variant, just fluent use of the common ones" — [hackajob: DSA interview guide](https://hackajob.com/talent/technical-assessment/data-structures-algorithms-interview-guide)
- Practitioner consensus: engineers "do not need to remember many complex algorithms … instead they use combinations of working libraries, frameworks, and databases"; the valuable skill is "choosing appropriate data structures, analyzing complexity, spotting bottlenecks" — [pixeltrik: Do Junior Devs need DSA?](https://pixeltrik.vercel.app/blogs/junior-devs-and-dsa); [IEEE Computer Society: Algorithms & data structures to know](https://www.computer.org/publications/tech-news/build-your-career/algorithms-data-structures-to-know)
- Practical core repeatedly named: hash maps/sets, stacks/queues, searching/sorting, and complexity analysis — [hackajob](https://hackajob.com/talent/technical-assessment/data-structures-algorithms-interview-guide)
- Post-AI framing: because AI can solve LeetCode-style problems, the value of grinding is the "clear thinking," not memorized solutions — [Programming Insider: Is LeetCode still relevant post-AI](https://programminginsider.com/is-leetcode-dsa-practice-still-relevant-for-swe-interviews-in-a-post-ai-world/)

### Inferences
- **Why it matters for an FDE:** You'll pick data structures, reason about why a customer's query/loop is slow, and understand library docs — rarely implement Dijkstra from scratch.
- **Importance: Medium** (working literacy), rising to **High** only for interview prep. Big-O intuition and "right data structure for the job" are the parts that pay off daily.
- **FDE vs ML engineer:** ML engineers lean harder on linear algebra/probability/numerical complexity and vectorized thinking (NumPy); FDEs lean on *systems* reasoning (I/O, network, DB query cost) over pure algorithmic complexity. Neither needs competitive-programming depth at junior level.
- **Learning order:** complexity/Big-O intuition → arrays/strings/hash maps/sets → stacks/queues → trees & basic graphs (BFS/DFS) → recursion → sorting/searching → (optional) dynamic programming basics.
- **Resources:** CS50x (Harvard, free) for the from-scratch mental model; a focused ~75–150 problem LeetCode set for interview readiness (not thousands); roadmap.sh for topic maps.

### Gaps
- The 93%/85% NYC figure is from a single Medium analysis of 50 postings; not independently verified.

---

## Key Question 3: Git & version control

### Takeaway
**Critical.** FDEs collaborate inside customer repos and Anthropic/their own repos daily; branches, PRs, and clean history are table stakes. The 2026 best practice is **trunk-based / GitHub Flow** (short-lived feature branches → PR → review → squash-merge), with rebasing used *locally before* a PR, not on shared/under-review branches.

### Cited Findings
- Atlassian guidance: rebase locally to keep a feature branch current and to make commits "focused and meaningful," but **avoid rebasing while a PR is under review** ("you can't see what minor changes someone made if they rebased"); add "rework" commits instead — [Atlassian: Git team workflows merge or rebase](https://www.atlassian.com/blog/development/git-team-workflows-merge-or-rebase); [Atlassian: Merging vs rebasing](https://www.atlassian.com/git/tutorials/merging-vs-rebasing)
- "The golden rule": don't rewrite history that exists on remotes/shared branches; if you must force-push a rebased branch use `git push --force-with-lease` — [Atlassian: golden rule of rebasing](https://www.atlassian.com/git/tutorials/merging-vs-rebasing/the-golden-rule-of-rebasing); [gist: git workflow](https://gist.github.com/markreid/12e7c2203916b93d23c27a263f6091a0)
- Teams converge on PR-based merges; many **squash-and-merge** to keep one commit per feature; some prefer rebase-merge for linear history (pick one convention and document it) — [Atlassian: merging vs rebasing summary](https://www.atlassian.com/git/tutorials/merging-vs-rebasing/summary)

### Inferences
- **Why it matters for an FDE:** You'll branch, open PRs, resolve conflicts, and respect the customer's/your team's history conventions from week one.
- **Importance: Critical.**
- **Learning order:** init/clone/add/commit/log → branches/merge → remotes/push/pull/fetch → `.gitignore` → PRs + code review flow → merge conflicts → rebase & interactive rebase → cherry-pick/stash/reflog → `bisect` (debugging) as advanced.
- **Resources:** official [git-scm docs/Pro Git book](https://git-scm.com/doc) (free); Atlassian Git tutorials; GitHub Flow guide; "Oh My Git!" / Learn Git Branching for interactive practice.

### Gaps
- Sources disagree on whether rebasing is acceptable once review has started — this is a team-convention decision, not a universal rule.

---

## Key Question 4: APIs — REST, HTTP, JSON, auth, webhooks, building & consuming (FastAPI/Flask)

### Takeaway
**Critical and arguably the single most FDE-relevant SWE skill.** FDE work *is* integration: consuming customer/third-party APIs and LLM APIs, and building services (and MCP servers) that expose capabilities. **FastAPI is the 2026 default** for new Python APIs; Flask remains a fine minimal alternative and good for understanding fundamentals.

### Cited Findings
- FastAPI overtook Flask in GitHub stars in Dec 2025 (~88k vs ~68.4k) and leads on developer satisfaction (55.5% "admire" vs 41.7%); it bundles schema validation (Pydantic) and auto-generated OpenAPI docs in core, whereas Flask leaves those to add-on libraries — [DEV: FastAPI became Python's fastest-growing framework](https://dzone.com/articles/how-fastapi-became-pythons-fastest-growing-framework); [python.plainenglish.io: FastAPI vs Flask 2025](https://python.plainenglish.io/fastapi-vs-flask-real-world-performance-features-and-developer-experience-in-2025-6063884055e3); [BetterStack: Flask vs FastAPI](https://betterstack.com/community/guides/scaling-python/flask-vs-fastapi/)
- Practical takeaway from comparisons: learn FastAPI first for modern API / ML-model-serving / async work; Flask if you want minimal abstraction; routes/request-handling/JSON concepts transfer either way — [Contentful: FastAPI vs Flask](https://contentful.com/blog/fastapi-vs-flask)
- Integration depth expected of MCP/integration engineers: "pagination, rate limits, retries, idempotency, and partial failure" plus auth/scoping/injection defense — [Second Talent: MCP Engineer](https://www.secondtalent.com/occupations/mcp-engineer/)
- MCP servers act as "translators that convert agent requests into API calls"; design around workflows and ship 3–5 high-value tools first — [awesome-llm-skills mcp-builder](https://raw.githubusercontent.com/Prat011/awesome-llm-skills/master/mcp-builder/SKILL.md); [DataCamp FastMCP tutorial](https://www.datacamp.com/id/tutorial/building-mcp-server-client-fastmcp)

### Inferences
- **Why it matters for an FDE:** Every deployment is wiring systems together over HTTP — you'll both call APIs (auth, retries, pagination) and build them (FastAPI endpoints, MCP tools).
- **Importance: Critical.** Sub-topics:
  - HTTP fundamentals (methods, status codes, headers, idempotency), JSON — *Critical*
  - REST design (resources, verbs, status semantics) — *Critical*
  - Auth: API keys, OAuth 2.0 (incl. client-credentials), JWT (structure, verification, expiry) — *Critical* (customer enterprise auth is a core blocker you'll hit constantly)
  - Consuming APIs robustly: `httpx`/`requests`, retries/backoff, rate limits, pagination, timeouts — *Critical*
  - Building APIs with FastAPI (path/query/body params, Pydantic models, dependency injection, async endpoints, auto OpenAPI docs) — *Critical*
  - Webhooks (receiving events, signature verification, idempotent handlers) — *High*
  - Building MCP servers (FastMCP, `@mcp.tool`) — *High* (distinctive to AI-company FDE work)
  - gRPC/GraphQL — *Nice-to-have*
- **Learning order:** HTTP+JSON → consume a public REST API with auth → REST design → build a FastAPI CRUD service → add auth (API key → JWT → OAuth) → webhooks → wrap it as an MCP server.
- **Resources:** official [FastAPI docs](https://fastapi.tiangolo.com) (excellent tutorial); MDN HTTP docs; official MCP docs + FastMCP; Postman/`curl`/`httpie` for hands-on.

### Gaps
- FastAPI-vs-Flask performance numbers vary widely across blogs; treat RPS figures as rough.

---

## Key Question 5: Databases & SQL (Postgres relational + NoSQL basics)

### Takeaway
**High (Postgres/SQL leaning Critical).** FDE postings explicitly list relational databases (Postgres/MySQL). A junior FDE needs solid relational modeling, joins, indexes, and EXPLAIN-driven performance intuition; NoSQL and vector DBs (pgvector) are useful but secondary.

### Cited Findings
- OpenAI NYC software-engineer FDE variant lists "relational databases such as Postgres or MySQL" as a requirement — [OpenAI FDE (search synthesis)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)
- Recommended SQL learning path (from course surveys): inner/left/right/full/cross joins → one-to-many and many-to-many via foreign keys and junction tables → indexes → `EXPLAIN`/`EXPLAIN ANALYZE`; "indexes significantly improve query performance … but carry costs," so use a measure-then-optimize loop — [DEV: PostgreSQL Simplified](https://dev.to/joshikrati03/postgresql-simplified-m8o); [Udemy: PostgreSQL for Developers](https://www.udemy.com/course/postgresql-for-developers-design-query-scale-databases/)
- *Designing Data-Intensive Applications* (Martin Kleppmann) is the standard text for scalable data-systems thinking (storage engines, replication, partitioning, consistency) — widely cited; direct description not returned in search (see Gaps).

### Inferences
- **Why it matters for an FDE:** Customer data lives in a database; you'll model it, join it, query it, index it, and explain why a query is slow — often against an unfamiliar schema.
- **Importance:** SQL + relational modeling + Postgres = **High (near-Critical)**; NoSQL basics (document stores like MongoDB, key-value like Redis) = **Medium**; vector search (pgvector) = **Medium/High** given RAG workloads; DDIA-level distributed-systems theory = **Nice-to-have** at junior level (aspirational).
- **Learning order:** relational model & schema design/normalization → SELECT/WHERE/ORDER/GROUP BY/aggregates → joins → subqueries/CTEs → window functions → indexes & `EXPLAIN ANALYZE` → transactions/ACID & isolation → ORMs (SQLAlchemy 2.0) vs raw SQL → NoSQL/Redis → pgvector for embeddings.
- **Resources:** official [PostgreSQL docs](https://www.postgresql.org/docs/) (authoritative, free); interactive SQL practice (e.g., pgexercises); *DDIA* for the "why" behind data systems (read selectively).

### Gaps
- Search did not return a primary description of DDIA or The Odin Project; their relevance is asserted from general knowledge, not a cited source.

---

## Key Question 6: Backend engineering (web servers, request lifecycle, background jobs/queues, caching)

### Takeaway
**High.** Beyond writing endpoints, an FDE should understand how a request flows (client → reverse proxy → ASGI/WSGI server → app → DB), how to offload slow work to background jobs/queues, and when/how to cache. This is where prototypes become deployable services.

### Cited Findings
- Backend roadmaps consistently sequence: internet/HTTP basics → a language → version control → databases → APIs → authentication → caching → testing → CI/CD → architecture/scaling (community roadmaps; no single official order confirmed) — [roadmap.sh](https://roadmap.sh/); [boot.dev: Backend Developer Roadmap](https://boot.dev/blog/backend/backend-developer-roadmap); [Code with Mosh backend roadmap PDF](https://cdn.codewithmosh.com/image/upload/v1721773293/guides/backend-roadmap-v2.pdf)
- Related roles expect "familiarity with cloud deployment" alongside backend/frontend work — [OpenAI Early Access Deployment Engineer (search)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)

### Inferences
- **Why it matters for an FDE:** You'll run services in a customer's cloud/VPC, debug why a request hangs, and move LLM calls or ingestion off the request path.
- **Importance:** request lifecycle + web servers (uvicorn/gunicorn, reverse proxy) = **High**; background jobs/task queues (Celery, RQ, or FastAPI `BackgroundTasks`; message brokers Redis/RabbitMQ) = **Medium/High**; caching (Redis, HTTP caching, memoization) = **Medium/High**; containerization (Docker) and basic cloud deploy = **High** (postings want cloud-deploy familiarity).
- **Learning order:** request/response lifecycle → ASGI vs WSGI, uvicorn/gunicorn → env config & secrets → logging/observability → background tasks → queues/brokers → caching layers → Docker → basic CI/CD → cloud deploy (one of AWS/GCP/Azure at a familiarity level).
- **Resources:** FastAPI deployment docs; Docker docs; roadmap.sh backend; 12-Factor App methodology for config/deploy hygiene.

### Gaps
- No official roadmap.sh topic order was retrievable; the sequence above is synthesized from multiple community roadmaps.

---

## Key Question 7: Testing (unit, integration, pytest, mocking, TDD basics)

### Takeaway
**High.** FDEs ship code into production customer environments where breakage is visible; a working pytest + mocking competency is expected. Full TDD discipline is **Nice-to-have**, but the habit of writing meaningful tests is High.

### Cited Findings
- pytest practitioner consensus: fixtures for reusable setup (scopes: function → class → module → package → session), shared fixtures in `conftest.py`, default to function scope and widen only for expensive read-only resources; use `yield` fixtures for guaranteed teardown — [DEV: Pytest in Practice 2026](https://dev.to/aleksei_aleinikov/pytest-in-practice-2026-a-python-developer-testing-guide-f4d); [DevToolbox: pytest guide](https://devtoolbox.dedyn.io/blog/python-testing-pytest-guide)
- Mocking rules of thumb: "mock boundaries, not internals — test real logic"; "patch where it's used, not where it's defined"; `pytest-mock` provides a `mocker` fixture wrapping `unittest.mock`; use `--strict-markers`/`--strict-config` to catch typos — [DataCamp: pytest-mock tutorial](https://www.datacamp.com/tutorial/pytest-mock); [Medium: Mastering testing in Python](https://medium.com/@marcinduchinski/mastering-testing-in-python-pytest-mocking-apis-and-project-structure-38ed1bc25da5)

### Inferences
- **Why it matters for an FDE:** Tests are how you prove an integration works and protect a customer deployment from regressions you can't babysit.
- **Importance:** unit tests + pytest + fixtures + mocking external APIs = **High**; integration tests (against a test DB / httpx mock) = **High**; TDD-first discipline = **Medium/Nice-to-have**; coverage tooling (`pytest-cov`) = **Medium**.
- **Learning order:** assert-based unit tests → pytest fixtures & parametrization → `conftest.py` → mocking (`unittest.mock`/`pytest-mock`, patch-where-used) → mocking HTTP (respx/httpx mock) → integration tests with a real/throwaway Postgres → coverage → optional TDD loop.
- **Resources:** official pytest docs (authoritative, not in search results — verify API there); Real Python testing guides; *Python Testing with pytest* (Brian Okken).

### Gaps
- Official pytest/unittest.mock docs were not returned by search; cited advice is community consensus — confirm API specifics against the official docs.

---

## Key Question 8: Clean code, code review, debugging, reading unfamiliar codebases

### Takeaway
**High — and reading unfamiliar codebases is effectively Critical for FDEs**, who routinely drop into customer and third-party code they didn't write. Clean-code and review skills are the social/quality layer that makes an embedded engineer trusted.

### Cited Findings
- FDE guides emphasize high autonomy in undefined problem spaces and operating inside the customer's real environment — implying constant exposure to unfamiliar systems — [DataCamp FDE guide](https://www.datacamp.com/blog/what-is-forward-deployed-engineer); [Salesforce FDE](https://www.salesforce.com/ap/blog/forward-deployed-engineer/)
- Git/PR workflows institutionalize code review as the merge gate (PR + review before merge) — [Atlassian Git workflows](https://www.atlassian.com/blog/development/git-team-workflows-merge-or-rebase)

### Inferences
- **Why it matters for an FDE:** Your speed is gated by how fast you can read a strange codebase, find the one function that matters, and debug a failure in an environment you don't control.
- **Importance:** reading unfamiliar codebases + debugging = **High/Critical**; giving/receiving code review = **High**; clean-code principles (naming, small functions, separation of concerns, DRY within reason) = **High**; formal design patterns (GoF) = **Medium/Nice-to-have**.
- **Skills/learning order:** debugging method (reproduce → isolate → form hypothesis → bisect → fix → add regression test) and tools (`pdb`/`breakpoint()`, IDE debugger, logging, `git bisect`) → reading-a-codebase strategy (entry points, follow the request, grep/ripgrep, read tests first, trace data flow) → clean-code habits → effective PR review etiquette.
- **Resources:** *The Pragmatic Programmer*; *A Philosophy of Software Design* (Ousterhout); Google's Code Review Developer Guide; *Clean Code* (read critically). Practice by reading well-known open-source Python repos.

### Gaps
- These are craft skills with little hard-data support; importance is reasoned from the embedded nature of the role.

---

## Key Question 9: Command line / Linux / bash / shell scripting

### Takeaway
**High.** FDEs operate in customer Linux servers/containers/SSH sessions and cloud shells; comfort with the terminal, file/process/permission management, and glue shell scripts is a daily enabler.

### Cited Findings
- Postings/role guides expect cloud-deployment familiarity and operating software inside production environments, which are Linux/CLI-centric — [OpenAI FDE (search)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/); [DataCamp FDE guide](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- Backend roadmaps include Linux/CLI and Docker as foundational operational skills — [boot.dev backend roadmap](https://boot.dev/blog/backend/backend-developer-roadmap)

### Inferences
- **Why it matters for an FDE:** You'll SSH into a box, read logs, set env vars, manage processes, and script repetitive setup in environments without your IDE.
- **Importance:** core CLI navigation + file/text tools (`grep`/`ripgrep`, `find`, `sed`/`awk` basics, pipes/redirection), permissions, processes (`ps`/`top`/`kill`), SSH, env vars = **High**; bash scripting (variables, loops, conditionals, exit codes) = **Medium/High**; package managers (`apt`), `systemd`/service basics = **Medium**; heavy sysadmin = **Nice-to-have**.
- **Learning order:** filesystem & navigation → pipes/redirection/text tools → permissions/processes → SSH & remote work → env/config → bash scripting → Docker CLI.
- **Resources:** MIT "The Missing Semester of Your CS Education" (free, excellent); Linux Journey; explainshell.com; `tldr` pages.

### Gaps
- No FDE-specific source quantifies CLI expectations; importance inferred from the deployment-in-prod nature of the role.

---

## Key Question 10: A second language (TypeScript/JavaScript, Go) — how important?

### Takeaway
**JavaScript/TypeScript is High (near-Critical) for FDEs** — it appears alongside Python in most AI-company FDE postings, because deployments often need a frontend/dashboard, Node tooling, or TS-based agent SDKs. **Go is Nice-to-have/Medium** (useful for some infra/customers, not broadly required).

### Cited Findings
- OpenAI FDE: "production-grade code across frontend and backend in Python, JavaScript, or comparable stacks"; related role: "proficiency in Python and/or JavaScript or TypeScript" — [OpenAI FDE (search synthesis)](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)
- Forward Deployed AI Engineer posting: "Proficiency in JavaScript/TypeScript, Python, or similar scripting languages" — [Wellfound FDE AI Engineer](https://wellfound.com/jobs/4185288-forward-deployed-ai-engineer)
- MCP/integration engineer guide names "Python or TypeScript" as the core language pair — [Second Talent MCP Engineer](https://www.secondtalent.com/occupations/mcp-engineer/)
- No reviewed AI-company FDE posting listed Go as required (not observed in search results).

### Inferences
- **Why it matters for an FDE:** Customer-facing demos and internal tools frequently need a web UI (React/Next.js) or Node-based glue; the TS MCP/agent SDKs are first-class.
- **Importance:** JavaScript/TypeScript fundamentals + enough React/Next.js to build a simple dashboard + Node/npm + `fetch` = **High**; Go = **Nice-to-have (Medium if a customer's stack demands it)**.
- **Learning order (for the second language):** JS fundamentals (types, async/promises, modules, `fetch`) → TypeScript (types, interfaces, generics) → a minimal React/Next.js app that calls your FastAPI backend → npm/package tooling. Treat Go as opportunistic.
- **Resources:** The Odin Project (free full-stack JS path); official [TypeScript handbook](https://www.typescriptlang.org/docs/); React/Next.js docs; MDN JavaScript.

### Gaps
- Go's importance is asserted from absence in postings + general industry knowledge; no positive FDE source confirms it as required or excluded.

---

## Key Question 11: Software design & light system design (modularity, separation of concerns, basic architecture)

### Takeaway
**High.** A junior FDE needs to structure a service cleanly (layers, modularity, separation of concerns, dependency boundaries) and reason about a simple end-to-end architecture (client → API → workers/queue → DB → cache → external APIs). Deep distributed-systems/system-design-interview depth is **Medium/Nice-to-have** at junior level.

### Cited Findings
- FDE guides stress "product judgment" and building/adapting software autonomously — design sense without heavy process — [Salesforce FDE](https://www.salesforce.com/ap/blog/forward-deployed-engineer/); [DataCamp FDE guide](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- Backend roadmaps place "architecture/scaling" at the end, after fundamentals — signaling it's an advanced-but-expected capstone topic — [boot.dev backend roadmap](https://boot.dev/blog/backend/backend-developer-roadmap)
- *DDIA* (Kleppmann) is the standard reference for the data-systems side of design (asserted; see Gaps).

### Inferences
- **Why it matters for an FDE:** You design small-to-medium systems under time pressure in a customer's constraints; clean modular design is what keeps a fast prototype maintainable after you leave.
- **Importance:** modularity/separation of concerns, layered architecture (routes → services → repositories), dependency injection, config/secrets management = **High**; API/contract design & data modeling = **High**; drawing a basic system diagram and reasoning about failure modes (retries, idempotency, timeouts) = **Medium/High**; formal system-design-interview scaling (sharding, consensus, CAP) = **Medium/Nice-to-have**.
- **Learning order:** separation of concerns & layering → clean module/package structure → config & secrets → designing an API contract → basic architecture diagram of a full service → failure modes & resilience → (advanced) scaling concepts from DDIA.
- **Resources:** *A Philosophy of Software Design* (Ousterhout); *DDIA* (selective); roadmap.sh; the `engineering:system-design` / `engineering:architecture` ADR practices.

### Gaps
- DDIA description unverified by search; system-design importance is reasoned, not from an FDE-specific source.

---

## Key Question 12 (Synthesis): Ordered curriculum with importance levels (basics → advanced)

### Takeaway
A single ordered sequence that moves from language fundamentals to deployable, agent-integrated services. Importance is for a *junior* FDE.

### Inferences — Master curriculum table

| # | Topic / module | Importance (junior FDE) | One-line "why it matters for an FDE" |
|---|---|---|---|
| 1 | Command line / Linux basics (nav, pipes, grep/find, permissions, processes, SSH) | **High** | You live in customer Linux shells and cloud terminals. |
| 2 | Python fundamentals (syntax, data structures, control flow, functions, comprehensions) | **Critical** | The language you prototype and ship every integration in. |
| 3 | Git & GitHub Flow (branches, commits, PRs, conflicts) | **Critical** | You collaborate inside customer/team repos from day one. |
| 4 | Environments & tooling: `uv`, `pyproject.toml`, Ruff, pip | **Critical** | Reproducible, fast project setup is the baseline of professional Python. |
| 5 | Python OOP, error handling, modules/packages | **Critical** | Structures real services and handles failure gracefully. |
| 6 | Programming/CS fundamentals (Big-O intuition, hash maps/sets, stacks/queues, recursion, basic trees/graphs) | **Medium** (High for interviews) | Pick the right structure and spot obvious bottlenecks. |
| 7 | HTTP, JSON, REST design | **Critical** | Integration is HTTP; you must speak it fluently. |
| 8 | Python typing + Pydantic | **High** | Pydantic models are the contract layer for APIs and agent I/O. |
| 9 | Decorators, context managers, generators | **High** | Idiomatic Python and framework internals depend on them. |
| 10 | Consuming APIs robustly (`httpx`, retries/backoff, rate limits, pagination, timeouts) | **Critical** | Half the job is calling customer/third-party/LLM APIs reliably. |
| 11 | `async`/`await` & asyncio | **High** | Concurrent I/O and LLM calls are async-heavy. |
| 12 | SQL & relational modeling (joins, CTEs, window functions) | **High (near-Critical)** | Customer data lives in relational DBs you must query. |
| 13 | Postgres specifics: indexes, `EXPLAIN ANALYZE`, transactions | **High** | You'll diagnose and fix slow queries in unfamiliar schemas. |
| 14 | Building APIs with FastAPI (routing, DI, Pydantic, auto-docs) | **Critical** | The default way to expose a Python service/tool. |
| 15 | Auth: API keys, OAuth 2.0, JWT | **Critical** | Enterprise auth is a recurring deployment blocker. |
| 16 | Testing: pytest, fixtures, mocking, integration tests | **High** | Proves integrations work and guards unattended deployments. |
| 17 | Debugging & reading unfamiliar codebases | **High/Critical** | You constantly drop into code you didn't write. |
| 18 | Clean code & code review | **High** | Keeps fast prototypes maintainable and builds team trust. |
| 19 | Webhooks (receive, verify signatures, idempotency) | **High** | Event-driven integrations with customer systems. |
| 20 | Backend ops: web servers (uvicorn/gunicorn), request lifecycle, logging, config/secrets | **High** | Turns a script into a running, observable service. |
| 21 | Background jobs/queues (Celery/RQ/BackgroundTasks, Redis/RabbitMQ) | **Medium/High** | Move slow LLM/ingestion work off the request path. |
| 22 | Caching (Redis, HTTP caching, memoization) | **Medium/High** | Cut latency and API cost in customer deployments. |
| 23 | Docker + basic CI/CD + one cloud (AWS/GCP/Azure) at familiarity level | **High** | Deploy and run software in the customer's environment. |
| 24 | Software & light system design (modularity, layering, contracts, failure modes) | **High** | Design maintainable small/medium systems under time pressure. |
| 25 | Second language: JavaScript/TypeScript (+ minimal React/Next.js) | **High** | Demos/dashboards and TS agent/MCP SDKs. |
| 26 | Building MCP servers / agent tools (FastMCP, `@mcp.tool`) | **High** | The distinctive AI-company FDE deliverable. |
| 27 | NoSQL basics (Redis/key-value, document, pgvector) | **Medium** | Caching, sessions, and embedding/RAG storage. |
| 28 | Advanced: distributed-systems/scaling concepts (DDIA), Go, design patterns | **Nice-to-have** | Depth for later; not required to be a productive junior FDE. |

**Resource map (primary, free/authoritative first):** CS50x + CS50P (foundations); [docs.python.org](https://docs.python.org) + Real Python + *Fluent Python* (Python); [Pro Git](https://git-scm.com/doc) + Atlassian tutorials (Git); MIT Missing Semester (CLI); [FastAPI docs](https://fastapi.tiangolo.com) + MDN HTTP (APIs); [PostgreSQL docs](https://www.postgresql.org/docs/) + pgexercises (SQL); pytest docs + Brian Okken (testing); The Odin Project + [TypeScript handbook](https://www.typescriptlang.org/docs/) (second language); official MCP docs + FastMCP (agent tools); *A Philosophy of Software Design* + *DDIA* (design); roadmap.sh (topic maps).

### Gaps
- Importance levels are a synthesized recommendation; no published junior-FDE rubric exists to validate them against.

---

## Key Question 13 (Synthesis): Flagship capstone project exercising almost all topics

### Takeaway
One project can exercise ~26 of the 28 topics: **"Fieldline" — a deployable, customer-facing Agentic Support/Knowledge Assistant.** It is a FastAPI backend that fronts an LLM agent, exposes its capabilities as an MCP server, stores and retrieves data in Postgres (+ pgvector), authenticates enterprise users, ingests events via webhooks, offloads heavy work to a job queue, caches results, is fully tested and Dockerized with CI, and ships a small TypeScript/React admin dashboard — built and shipped through a Git PR workflow. This mirrors exactly the real FDE deliverable pattern (production app on an LLM, with MCP servers/sub-agents/skills, integrated into enterprise systems). — grounded in [Anthropic FDE deliverables](https://www.anthropic.com/careers/jobs/4985877008), [Wellfound FDE AI Engineer](https://wellfound.com/jobs/4185288-forward-deployed-ai-engineer), [Second Talent MCP Engineer](https://www.secondtalent.com/occupations/mcp-engineer/)

### Inferences — Feature list → topics covered

| Feature | Topics exercised |
|---|---|
| F1. Repo + project scaffold: `uv` project, `pyproject.toml`, Ruff, pre-commit, README; all work via feature branches + PRs + squash-merge | #2 Python fundamentals, #3 Git/PR flow, #4 uv/tooling, #18 clean code/review |
| F2. Core domain model & migrations in Postgres (users, orgs, documents, conversations, jobs) with proper relations, indexes | #5 OOP, #12 SQL/relational modeling, #13 Postgres indexes/transactions, #24 data modeling |
| F3. FastAPI service exposing REST endpoints (CRUD for documents/conversations) with Pydantic schemas and auto OpenAPI docs | #7 HTTP/REST, #8 typing/Pydantic, #14 FastAPI, #20 web server/request lifecycle |
| F4. Auth: API-key auth for service clients + OAuth2/JWT for human users, scoped permissions | #15 auth (API keys/OAuth/JWT), #24 security boundaries |
| F5. LLM agent core: async calls to an LLM API with retries/backoff, rate-limit handling, timeouts; RAG retrieval over pgvector embeddings | #10 consuming APIs robustly, #11 async/await, #13+#27 pgvector/NoSQL, #24 design |
| F6. MCP server exposing 3–5 high-value tools (search docs, create ticket, summarize) via FastMCP `@mcp.tool` | #26 MCP/agent tools, #8 typing, #7 API contracts |
| F7. Webhook receiver (e.g., inbound "new ticket" events) with signature verification and idempotent handlers | #19 webhooks, #7 HTTP, #15 verification |
| F8. Background worker + queue (Celery/RQ on Redis) for document ingestion/embedding; status tracked in DB | #21 background jobs/queues, #13 transactions, #20 ops |
| F9. Caching layer (Redis) for embeddings/LLM responses + HTTP caching headers | #22 caching, #27 key-value NoSQL |
| F10. Test suite: pytest unit tests (mock LLM/HTTP boundaries), integration tests against a throwaway Postgres, coverage gate in CI | #16 testing/mocking, #17 debugging, #6 complexity reasoning |
| F11. Observability & resilience: structured logging, config via env/secrets, graceful error handling, idempotency & retry semantics | #5 error handling, #20 logging/config, #24 failure modes |
| F12. Containerization + CI/CD: Dockerfile, docker-compose (api + worker + Postgres + Redis), GitHub Actions running lint+tests, deploy to one cloud | #23 Docker/CI/CD/cloud, #1 CLI/Linux |
| F13. Admin dashboard in TypeScript/React (Next.js) calling the FastAPI backend (view conversations, trigger re-index) | #25 JS/TS + React, #7 consuming your own API |
| F14. CLI admin tool (bash + Python `argparse`/`typer`) for seeding data, running migrations, health checks | #1 bash/CLI scripting, #2 Python |
| F15. Design doc / ADR: architecture diagram (client → API → agent → queue/worker → DB/cache → external APIs) + trade-offs | #24 software/light system design |

- **Topics not directly exercised:** #28 advanced distributed-systems/Go/GoF patterns remain stretch/optional extensions (e.g., add horizontal scaling of workers, or re-implement the MCP server in Go) — appropriate since those are Nice-to-have at junior level.
- **Why this capstone fits an FDE specifically:** it reproduces the exact artifact list in Anthropic/OpenAI/MCP-engineer postings (production LLM app + MCP server + enterprise integration + deployment), so completing it is direct, demonstrable evidence of job-ready FDE SWE foundations.
- **Suggested build order mirrors the curriculum:** scaffold → data model → REST API → auth → agent/RAG → MCP tools → webhooks → queue/worker → cache → tests → Docker/CI → dashboard → CLI → design doc. Each stage adds one or two new pillar topics, so the project doubles as the spine of the learning roadmap.

### Gaps
- The capstone is a designed recommendation, not drawn from a published FDE curriculum; its topic coverage is mapped by the author, and no single cited source prescribes this exact project.
