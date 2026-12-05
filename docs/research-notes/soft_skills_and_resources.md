# Junior AI FDE: Customer-Facing / Solutions Skills + Learning Resources & Capstone Strategy (2026)

> Scope of this note: (A) the customer-facing & solutions-skills pillar of a junior Forward Deployed Engineer (FDE) learning roadmap — topics, importance levels, learning order; and (B) a curated resource list mapped to each major FDE skill pillar, a cross-pillar learning order, 2–3 capstone project ideas, and portfolio/standing-out advice. Written for a self-learner targeting a **junior** FDE / Forward Deployed AI Engineer role, current as of late 2026.
>
> Source-quality caveat (applies throughout): most public writing on FDE/solutions roles is vendor blogs (Salesforce, DataCamp, Guideflow, Consensus, Reprise), job postings, or community posts (LinkedIn, dev.to, Substack). Treat skill lists as directional consensus, and statistics as indicative, not rigorous. Several high-value sources (Pragmatic Engineer, dev.to, deeplearning.ai, datacamp.com, deepsunai.substack.com) could not be fetched in this session because those hosts are outside the session's allowed network domains — findings from them come only from search-result summaries and are flagged.

---

## PART A — Customer-facing & solutions skills pillar

### Takeaway
The FDE role is deliberately a hybrid of production software engineering and client-facing consulting; multiple sources agree the differentiator vs. a pure SWE is **judgment, trust, communication, and working autonomously in ambiguous, undefined problem spaces** — not more coding. A Salesforce FDE director framed it as "more judgment, trust, and communication skills than pure coding," and the consensus is that it is easier to add customer-facing skills to a strong engineer than to add production-engineering skills to a solutions person. For a junior self-learner, this pillar is the hardest to self-teach and the biggest differentiator.

### Cited Findings
- FDEs are embedded directly with customers to "quickly understand their greatest problems and design and implement solutions"; Palantir describes it as "embedding talented engineers directly with our customers to tackle their most pressing challenges." — [Palantir FDSE posting (jobs.lever.co)](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)
- The role is commonly described as spanning "discovery and requirements through deployment and adoption" (end-to-end delivery of enterprise customer solutions). — [Growth Signals FDE posting (ats.rippling.com)](https://ats.rippling.com/growth-signals/jobs/418bdc38-6d52-4ec1-ab50-bfa2161d8f39)
- Autonomy/ownership is central: postings compare the role to a "startup CTO… work in small teams with minimal supervision and own end-to-end execution of high stakes projects." — [Palantir FDSE posting (jobs.lever.co)](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37)
- FDEs feed field learnings back to product: "ample opportunity to contribute learnings from the field back to the Palantir AIP product suite." — [Palantir Forward Deployed AI Engineer (jobs.lever.co)](https://jobs.lever.co/palantir/ff1029bd-bb6d-4d78-a03e-5f9744d0b798)
- The role requires "business acumen so they can understand why a customer wants a particular feature or use case" and the ability to "offer solutions in language non-techies can understand." — [DataCamp: What Is a Forward Deployed Engineer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- Postings emphasize ambiguity tolerance: "strong analytical thinkers who can solve unstructured problems with incomplete information." — [CodeRoad FDE posting (job-boards.greenhouse.io)](https://job-boards.greenhouse.io/coderoad/jobs/4112522009)
- A Salesforce FDE director characterized the role as needing "more judgment, trust, and communication skills than pure coding." — [Salesforce: Forward Deployed Engineers (news)](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/)
- It is "consistently easier to develop customer-facing skills as an engineer than to develop production engineering skills as a solutions engineer." — [DataCamp: Forward Deployed Engineer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- Solutions-engineering discovery should surface "architecture, integration requirements, security constraints, and the real technical decision criteria," not just the published RFP; "you can only demo what you've discovered." — [Guideflow: Solutions Engineer Guide](https://www.guideflow.com/blog/solutions-engineer-guide)
- In a solutions-engineering survey, **90% said communication skills are "very important"** vs. 7% saying the same of technical skills. — [Reprise: Survey — Solutions Engineer Skills](https://www.reprise.com/resources/blog/survey-solutions-engineer-skills)
- Objection handling should "address the root concern, not just the surface question" (e.g., an "SSO?" question is really "will this pass our security review?"). — [Guideflow: Solutions Engineer Guide](https://www.guideflow.com/blog/solutions-engineer-guide)
- Demo best practice is tailoring, not feature-listing: SEs "should not just rattle off a list of features"; prepare a "demo script with talking points per stakeholder role," pre-build objection responses, and "rehearse failure scenarios and recovery paths." — [Consensus: What is a Solutions Engineer](https://goconsensus.com/blog/solutions-engineer); [Salesforce: Top 10 Solution Engineer Tips](https://www.salesforce.com/blog/top-10-solution-engineer-tips/)
- Some FDE roles are onsite and travel-heavy (one posting lists "willingness to travel 40–50%"); government-facing roles may require security clearances / citizenship. — [Growth Signals FDE posting](https://ats.rippling.com/growth-signals/jobs/418bdc38-6d52-4ec1-ab50-bfa2161d8f39); [Palantir FDSE – NATO (jobs.lever.co)](https://jobs.lever.co/palantir/73d1a90c-162d-4cb6-9e0c-4c8de9561ad0)
- FDE job postings reportedly rose >800% between Jan and Sep 2025; adjacent titles include "Agent Engineer," "Solutions Architect," "Sales Engineer," "Technical Delivery Engineer." — [DataCamp: Forward Deployed Engineer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer) (statistic is vendor-reported; treat as directional)

### Inferences (synthesized recommended sub-pillars, importance, and learning order)
Importance levels below are my synthesis from the consensus above (communication/discovery/ambiguity rank highest across sources). **Suggested learning order within the pillar is numbered.**

1. **Requirements discovery & scoping (CRITICAL).** Translating vague business pain into a scoped technical solution. Core techniques: open/probing questions, "5 whys," the SPIN question model (Situation → Problem → Implication → Need-payoff), Gap Selling's current-state/future-state/impact framing, distinguishing stated requirements from the real decision criteria (integration, security, data access). This is the #1 self-teachable differentiator and should be learned first because everything downstream depends on correctly framing the problem.
2. **Technical communication to mixed audiences (CRITICAL).** Explaining systems to non-technical stakeholders; "ladder of abstraction" (business outcome → workflow → architecture → code); written docs (design docs, decision memos, runbooks, README with assumptions/tradeoffs/next steps); concise status updates. Learn in parallel with discovery.
3. **Managing ambiguity & working autonomously / embedded (CRITICAL).** Decomposing unstructured problems with incomplete information, making reversible decisions fast, owning end-to-end delivery with minimal supervision, operating solo on-site. Hard to practice in isolation — simulate via self-directed capstone work with deliberately vague "client" briefs.
4. **Scrappiness / fast prototyping / product sense (HIGH).** Building a credible working prototype or POC in days, often with dummy/synthetic data, to prove feasibility and drive the conversation; knowing what to cut. Directly practiced by capstone projects.
5. **Demos, POCs & pilots (HIGH).** Tailored, stakeholder-specific demo narratives; "show don't tell"; demo scripting; handling live failure gracefully. Learn after you can build prototypes (depends on #4).
6. **Objection handling (HIGH).** Surfacing and addressing the underlying concern (security review, data residency, cost, integration risk); giving specifics, not reassurances. Pairs with demos.
7. **Stakeholder & project management basics (HIGH).** Identifying stakeholders/champions/blockers, expectation-setting, scope/change management when requirements shift, driving adoption (not just delivery). Lightweight PM literacy (milestones, risks, status cadence) rather than formal PMP.
8. **Domain-knowledge acquisition (HIGH).** Learning a client's industry/vocabulary fast enough to be credible (for this project, agriculture/agtech is the relevant domain given the repo). Techniques: glossary-building, shadowing, reading the client's docs/regulations, "teach-back."
9. **Presentation & whiteboarding (MEDIUM).** Live architecture sketching, structured storytelling (situation → complication → resolution), executive-readout skills.
10. **Trust / consultative-advisor posture (MEDIUM, compounding).** Credibility + reliability + intimacy over self-orientation (Trusted Advisor "trust equation"); saying no, managing expectations, being the person the client calls. Grows over time; seed it early.

### Gaps
- No single authoritative, standardized FDE competency framework exists publicly; definitions differ by company and the role is explicitly "not standardized" (sits between product eng, solutions eng, implementation, customer success). — [DataCamp: Forward Deployed Engineer](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- The "+800% in 2025" demand figure and the "90% say communication very important" survey are single-vendor, unverified; directional only.
- Pragmatic Engineer's FDE deep-dive and the dev.to FDE how-to could not be fetched (hosts blocked), so their specific skill/advice detail is not captured beyond search summaries.

---

## PART B — Resources per pillar, learning order, capstones, portfolio

### Key question B1 — Best resources per pillar (free vs paid)

#### Takeaway
A realistic junior-FDE self-study stack has four pillars: **(1) SWE/Python fundamentals, (2) Agentic AI / LLM engineering, (3) Cloud/DevOps/Data, (4) customer-facing/solutions skills.** The strongest, most current anchors are Andrew Ng's DeepLearning.AI AI-Engineering skills map + short courses, Chip Huyen's *AI Engineering* book (O'Reilly, 2025), Anthropic Academy's free Claude/MCP courses, roadmap.sh role roadmaps (AI Engineer roadmap rebuilt Aug 2026 with a Context Engineering section), and the Shubhamsaboo "awesome-llm-apps" repo of 100+ runnable agent/RAG apps.

#### Cited Findings — Pillar 2 (Agentic AI / LLM engineering) and cross-cutting
- **Andrew Ng / DeepLearning.AI "AI Engineering Skills Map"** organizes AI engineering into four areas: building & deploying applications, software-engineering fundamentals, using coding agents, and "shaping the build"; Ng frames it as broad "AI engineering skills," not a narrow "AI Engineer" role. — [DeepLearning.AI: The AI Engineering Skills Map (The Batch)](https://www.deeplearning.ai/the-batch/the-ai-engineering-skills-map) *(host blocked; from search summary)*
- **Chip Huyen, *AI Engineering* (O'Reilly, 2025)** — final chapter list (from the book's repo): 1. Introduction to Building AI Applications with Foundation Models; 2. Understanding Foundation Models; 3. Evaluation Methodology; 4. Evaluate AI Systems; 5. Prompt Engineering; 6. RAG and Agents; 7. Finetuning; 8. Dataset Engineering; 9. Inference Optimization; 10. AI Engineering Architecture and User Feedback. (Paid book; repo is free.) — [chiphuyen/aie-book ToC.md (GitHub, fetched)](https://raw.githubusercontent.com/chiphuyen/aie-book/main/ToC.md); [O'Reilly: AI Engineering](https://www.oreilly.com/library/view/ai-engineering/9781098166298/); author's book page [huyenchip.com/books](https://huyenchip.com/books/)
- **Anthropic Academy** (free, self-paced, certificates) includes: "Claude Platform 101" (extending an agent with built-in tools, Skills, and MCP servers; managed agents), "Building with the Claude API" (MCP servers/clients; agents & workflows — routing, chaining, parallelization), "Introduction to Model Context Protocol," and "Advanced MCP" (sampling, notifications, filesystem access, transports for production MCP servers); some content also mirrored on Coursera. — [Anthropic Academy catalog (anthropic.skilljar.com)](https://anthropic.skilljar.com/); [Building with the Claude API (Coursera)](https://www.coursera.org/learn/building-with-the-claude-api); [Agents & Protocol Integration (Coursera)](https://www.coursera.org/learn/agents-and-protocol-integration)
- **DataCamp's 2026 guide** compares 32 AI-engineering courses; for software engineers it suggests a ~10-course track (OpenAI API & prompt engineering → embeddings → Pinecone → Hugging Face → LangChain → LLMOps) and pairing a LangChain RAG course with DeepLearning.AI's RAG course (reranking, retrieval evaluation). — [DataCamp: Best AI Engineering Courses](https://www.datacamp.com/blog/best-ai-engineering-courses) *(host blocked; from search summary; vendor source)*
- **roadmap.sh** has role roadmaps for Backend and AI Engineer; the AI Engineer roadmap was rebuilt to add a Context Engineering section (Aug 2026) and realigned toward Agentic AI; the Backend roadmap was revamped to incorporate AI tools. (Free.) — [roadmap.sh](https://roadmap.sh/); [roadmap.sh AI roadmap](https://roadmap.sh/ai); [roadmap.sh changelog](https://roadmap.sh/changelog)
- **Shubhamsaboo/awesome-llm-apps** — "100+ AI Agent & RAG apps you can actually run," covering MCP agents (browser, GitHub, Notion, travel-planner teams), RAG variants (agentic RAG, corrective RAG, local Llama 3.1 RAG, hybrid-search RAG), multi-agent teams, voice agents, and agent skills; runnable via Streamlit. (Free.) — [Shubhamsaboo/awesome-llm-apps (GitHub)](https://github.com/Shubhamsaboo/awesome-llm-apps)
- **Arindam200/awesome-ai-apps** — smaller curated collection: ~12 MCP examples, ~11 RAG examples. (Free.) — [Arindam200/awesome-ai-apps (GitHub)](https://github.com/Arindam200/awesome-ai-apps)

#### Cited Findings — Pillar 4 (customer-facing / solutions books)
- **SPIN Selling** (Neil Rackham) — most-recommended discovery/questioning framework for complex/consultative sales; "best for anyone selling complex services (consulting, custom development, enterprise software) where deals take more than one conversation." (Paid.) — [Umbrex business-development reading list](https://umbrex.com/resources/recommended-reading/best-books-on-business-development/); [Consensus: Presales Reading List](https://goconsensus.com/blog/the-presales-reading-list)
- **Gap Selling** (Keenan) — discovery-centric; "an in-depth discovery process to understand and quantify the full scope of a customer's current situation and their desired future state." (Paid.) — [Consensus: Presales Reading List](https://goconsensus.com/blog/the-presales-reading-list)
- **The Trusted Advisor** (Maister, Green, Galford) — standard reference on client trust/advisory relationships; "one of the best books ever written on… consultancy." (Paid.) — [Benzinga: Best Consulting Books](https://www.benzinga.com/money/best-consulting-books/)
- **The Trusted Advisor Sales Engineer** (John Care) — SE-specific; "building trust through Discovery, Presentations, Demos and all the other standard activities of an SE." (Paid; note: the well-known companion title is *Mastering Technical Sales* by John Care.) — [Consensus: Presales Reading List](https://goconsensus.com/blog/the-presales-reading-list)
- **Flawless Consulting** (Peter Block) — "one of the most frequently recommended books on consulting." (Paid.) — [Shortform: Best Consulting Books](https://www.shortform.com/best-books/genre/best-consulting-books-of-all-time)
- **Reprise 2025 Solutions Engineering Career Guide** — free PDF on the SE career/skills (discovery, demos, objection handling, commercial acumen). — [Reprise: 2025 SE Career Guide (PDF)](https://reprise.com/wp-content/uploads/2025/04/The-2025-Solutions-Engineering-Career-Guide.pdf)

#### Inferences (specific, named stack per pillar; free unless noted)
These are my concrete recommendations synthesized from the above plus well-established reputations; where I could not fetch a canonical URL this session, the resource is still named but treat the link as "search to confirm current URL/price."

- **Pillar 1 — SWE / Python fundamentals.** *Free:* Harvard **CS50x** (intro CS) and **CS50P** (CS50's Introduction to Programming with Python) via edX/freeCodeCamp YouTube; **freeCodeCamp** (Python, Git, APIs, SQL); roadmap.sh **Backend** and **Python** roadmaps; the **Python** docs + **Real Python** tutorials; **Git/GitHub** via GitHub Docs. *Book:* *Fluent Python* (Ramalho) for intermediate Python; *The Pragmatic Programmer*. Target: clean Python, FastAPI, REST APIs, SQL, Git, testing, reading others' codebases fast (core FDE integration skill).
- **Pillar 2 — Agentic AI / LLM engineering.** *Anchor book:* Chip Huyen **AI Engineering** (paid). *Free courses:* **Anthropic Academy** (Claude API, MCP intro + advanced, Claude Code in Action); **DeepLearning.AI short courses** (free): *ChatGPT Prompt Engineering for Developers*, *Building Systems with the ChatGPT API*, *LangChain for LLM App Development*, *LangChain: Chat with Your Data*, *Building & Evaluating Advanced RAG*, *Functions/Tools/Agents*, *Building Agentic RAG with LlamaIndex*, *AI Agents in LangGraph*, *Evaluating AI Agents*. *Docs:* **Anthropic docs** (tool use, MCP, prompt caching, agents), **Model Context Protocol** spec/docs (modelcontextprotocol.io), **OpenAI** API docs. *Repos:* awesome-llm-apps, awesome-ai-apps, LangChain/LangGraph + LlamaIndex example repos.
- **Pillar 3 — Cloud / DevOps / Data.** *Anchor book:* **Designing Data-Intensive Applications** (Kleppmann) — repeatedly cited as "the most important book once the basics are in place," covering databases + distributed systems ([aws.plainenglish.io system-design roadmap](https://aws.plainenglish.io/how-to-learn-system-design-a-practical-roadmap-for-backend-engineers-18af9461e198)). *Free/entry certs (paid exam):* one cloud provider to associate level (AWS Certified Cloud Practitioner → Solutions Architect Associate, or GCP/Azure equivalent); **Docker** + **Kubernetes** basics; CI/CD (GitHub Actions); IaC (Terraform) basics; a vector DB (pgvector/Pinecone/Weaviate). roadmap.sh **DevOps** and **System Design** roadmaps. Emphasis for FDE: deploying and integrating into a *customer's* existing infra, data, and security constraints.
- **Pillar 4 — Customer-facing / solutions.** Books above (SPIN Selling, Gap Selling, The Trusted Advisor, Mastering Technical Sales / John Care, Flawless Consulting). *Free:* Reprise & Consensus SE career guides/blogs; Guideflow + Salesforce SE blogs; YC Startup Library / a16z essays on go-to-market and enterprise sales; practice demos and write-ups publicly (LinkedIn/blog). Writing craft: *On Writing Well* (Zinsser); Google's free *Technical Writing* courses.

#### Gaps
- Could not fetch deeplearning.ai or datacamp.com directly (hosts blocked) to confirm exact current course titles/prices for DeepLearning.AI short courses and the DataCamp track; named courses above are from reputation + search summaries and should be confirmed on the live catalog.
- No fetched source for CS50/freeCodeCamp/Kleppmann/Terraform specifics this session; these are well-established but are listed as inference.

---

### Key question B2 — Recommended cross-pillar learning ORDER (basics → advanced)

#### Takeaway
Build a programming + API spine first, then LLM-app fundamentals, then agents/RAG + evals, then cloud deployment, with customer-facing skills braided in from the start and proven through a capstone. This mirrors Ng's ordering (SWE fundamentals underpin AI-app building) and the DataCamp SWE track (API/prompting → embeddings/RAG → agents → LLMOps).

#### Inferences (recommended sequence)
1. **Programming + tooling spine (Pillar 1):** Python, Git/GitHub, HTTP/REST, SQL, basic data structures, testing, FastAPI. Read code fluently. *(CS50P/freeCodeCamp, roadmap.sh Backend.)*
2. **LLM-app fundamentals (Pillar 2a):** calling an LLM API, prompt engineering, structured outputs, tool/function calling, embeddings. *(Anthropic Academy "Building with the Claude API"; DeepLearning.AI prompt-eng + building-systems.)*
3. **RAG + evaluation (Pillar 2b):** chunking, retrieval, hybrid search, reranking, grounding/citations, and — critically — **evals** (offline test sets, LLM-as-judge, regression suites). Evals are the single highest-leverage skill for portfolios (see B4). *(Huyen ch. 3–6; DeepLearning.AI RAG + "Evaluating AI Agents".)*
4. **Agents + MCP + tools (Pillar 2c):** agent loops, planning, multi-step tool use, state/memory, failure recovery, MCP servers/clients to integrate external systems. *(Anthropic MCP courses; awesome-llm-apps MCP agents; LangGraph.)*
5. **Cloud / deployment / data & security (Pillar 3):** containerize, deploy to a cloud, add logging/monitoring/cost tracking, connect to a real datastore + vector DB, basic auth/access control and secrets handling. *(DDIA for data systems; one cloud cert; Docker + GitHub Actions.)*
6. **Customer-facing layer (Pillar 4) — braided throughout, intensified at the end:** from day one, write up every project for a non-technical reader; by the capstone, run a mock discovery, produce a scoped solution doc, record a tailored demo, and write a decision memo with tradeoffs. *(SPIN/Gap Selling, Trusted Advisor, Mastering Technical Sales.)*
7. **Depth/specialization (optional, advanced):** finetuning, inference optimization, LLMOps/observability, domain specialization (e.g., agriculture/agtech data). *(Huyen ch. 7–9.)*

#### Gaps
- Exact ordering is a reasoned synthesis; no single authoritative source prescribes a full cross-pillar FDE sequence (the role is non-standardized per Part A).

---

### Key question B3 — Ambitious capstone / portfolio project ideas (end-to-end FDE readiness)

#### Takeaway
A single ambitious capstone should look like a real FDE engagement: take a vague "business problem," run discovery, build an **agentic assistant with RAG + tools/MCP, deployed to cloud, with an eval suite, monitoring, access control, and a tailored demo + write-up.** This simultaneously exercises all four pillars and produces the exact artifacts hiring managers cite as strong signals (deployment + evals + documented tradeoffs). Note: a FDE-specific Substack ("The 4 Portfolio Projects Every AI FDE candidate should build in 2026") exists and is directly on-topic but its host was blocked this session — recommend the user fetch it later.

#### Cited Findings (what makes a portfolio project count)
- "Chat with your PDF" basic chatbots are saturated; what stands out is "the engineering work tutorials usually skip — evaluation, guardrails, and access control." — [dev.to: 5 AI Portfolio Projects That Actually Get You Hired in 2026](https://dev.to/klement_gunndu/5-ai-portfolio-projects-that-actually-get-you-hired-in-2026-5bpl) *(host blocked; search summary)*
- Portfolios "that stop before deployment, evaluation, monitoring, or maintenance don't show you can own an AI product"; build it, deploy it, document architecture + tradeoffs. — [pub.towardsai.net: How to Get an AI Engineer Job in 2026](https://pub.towardsai.net/how-to-get-an-ai-engineer-job-in-2026-1f8ae589367e) *(host blocked; search summary)*
- Strong RAG expose chunking, retrieval, generation, and evaluation — citing page numbers, hybrid search, reranking, grounding; strong agent projects "recover from failures and maintain state" rather than being one-shot demos. — [dev.to: Show Your Work — AI Engineer Proof-of-Work Portfolio](https://dev.to/rishi_kora/show-your-work-the-ai-engineer-proof-of-work-portfolio-2f2k) *(host blocked; search summary)*
- A README covering "assumptions, tradeoffs, and next steps" is a recurring hiring-manager ask; "has an eval suite" is cited as a top portfolio signal (survey unverified). — [louisbouchard.ai: What I Look For When Hiring AI Engineers](https://www.louisbouchard.ai/what-i-look-for-when-hiring-ai-engineers/); [DataTalks.Club: AI Engineering Portfolio Projects](https://datatalks.club/podwiki/wiki/ai-engineering-portfolio-projects/)
- An FDE-specific portfolio guide exists: "The 4 Portfolio Projects Every AI Forward Deployed Engineer candidate should build in 2026." — [deepsunai.substack.com](https://deepsunai.substack.com/p/the-4-portfolio-projects-every-ai) *(host blocked; could not fetch — flagged for follow-up)*

#### Inferences (3 concrete capstone ideas)
**Capstone 1 (primary / most FDE-like): "Embedded enterprise agentic assistant."** An agentic assistant for a specific vertical (agriculture/agtech fits this repo) that ingests a messy, realistic document+data corpus (regulations, field/sensor data, supplier PDFs, spreadsheets) and answers operational questions.
- *Scope:* RAG over mixed docs (chunking, hybrid search, reranking, cited answers with page numbers) + an agent that uses tools/**MCP servers** to query a database, call an external API (e.g., weather/market prices), and write back results; multi-step planning with **failure recovery and state/memory**; **eval suite** (gold Q&A set, retrieval metrics, LLM-as-judge, regression tests, hallucination/grounding checks); **deployed** to cloud (containerized, CI/CD) with **logging, cost/latency monitoring, auth/access control, and secrets handling**; a **tailored demo video** and a **solution/decision doc** (discovery notes → requirements → architecture → tradeoffs → next steps).
- *Demonstrates:* all four pillars end-to-end + the FDE differentiators (ambiguity, scoping, integration into "customer" systems, non-technical communication). This is the single best FDE-readiness artifact.

**Capstone 2: "Legacy-system integration / data-migration agent."** An agent that connects two systems a "client" already uses (e.g., a CSV/Excel/SQL source and a target API/CRM), maps schemas, validates/cleans data, and migrates or syncs it, with a human-in-the-loop review step and an audit log.
- *Demonstrates:* systems integration (repeatedly cited as the skill FDEs use most), working with incomplete/dirty data, guardrails/validation, and production reliability — closer to the day-to-day "connect our platform to the customer's stack" FDE reality than a chatbot.

**Capstone 3: "POC-in-a-week / demo kit."** A deliberately scrappy, well-produced vertical prototype built fast on synthetic/dummy data, packaged as a shareable live demo (Streamlit/Next.js), with a crisp discovery-to-demo narrative and an honest "what's real vs. faked for the POC" appendix.
- *Demonstrates:* scrappiness, product sense, demo/presentation skills, and pre-sales storytelling — the solutions-engineering side. Pairs well as a lighter companion to Capstone 1.

#### Gaps
- Could not fetch the FDE-specific Substack or the dev.to/towardsai sources directly; capstone specifics are synthesized from search summaries + the SE/portfolio consensus.

---

### Key question B4 — Building a portfolio / standing out for FDE roles

#### Takeaway
Stand out by showing **proof of ownership end-to-end**, not tutorials: deploy it, evaluate it rigorously, document the decisions, and — uniquely for FDE — demonstrate the client-facing layer (discovery → scoped solution → tailored demo → clear writeup for non-technical readers). Public writeups and demo videos matter as much as the code because communication is the role's top-ranked skill.

#### Cited Findings
- The most consistent cross-source signals: **ship a deployed system**, **include an eval suite**, and **document assumptions/tradeoffs/next steps**; agents should show failure recovery and state, RAG should show retrieval rigor + grounding/citations. — [dev.to: Proof-of-Work Portfolio](https://dev.to/rishi_kora/show-your-work-the-ai-engineer-proof-of-work-portfolio-2f2k); [louisbouchard.ai: Hiring AI Engineers](https://www.louisbouchard.ai/what-i-look-for-when-hiring-ai-engineers/) *(first host blocked; search summaries)*
- Communication outranks technical skill in solutions roles (90% vs 7% "very important"), so public explanation of your work is itself a hireable signal. — [Reprise: SE Skills Survey](https://www.reprise.com/resources/blog/survey-solutions-engineer-skills)
- Contributing field learnings back to product is part of the FDE loop — mirror this by contributing to open-source agent/RAG repos and writing up what you changed. — [Palantir Forward Deployed AI Engineer](https://jobs.lever.co/palantir/ff1029bd-bb6d-4d78-a03e-5f9744d0b798)

#### Inferences (concrete stand-out tactics)
- **Deploy + demo:** every project has a live URL and a 2–4 min tailored demo video; record a "demo-gone-wrong recovery" to show poise.
- **Evals as the headline:** publish the eval harness, metrics, and a short "what regressed and how I caught it" note — the highest-leverage differentiator in 2026.
- **Write for non-technical readers:** each repo README includes a one-paragraph business-outcome summary, assumptions, tradeoffs, and next steps; publish a companion blog post / LinkedIn writeup.
- **Simulate the engagement:** include a mock discovery doc (questions asked, requirements derived) and a decision memo — artifacts no generic AI portfolio has, directly matching the FDE discovery/scoping competency.
- **Open source + domain depth:** contribute PRs to awesome-llm-apps / LangGraph / LlamaIndex examples; pick one vertical (agriculture/agtech here) and go deep so you can speak the client's language.
- **Breadth of integration:** show at least one real integration via MCP/tools to a database + external API, since "systems integration" is the skill FDEs use most.

#### Gaps
- "#1 portfolio signal in 2026 hiring surveys" and similar benchmark figures are unverified single-source claims; use the qualitative consensus (deploy + evals + docs + client-facing artifacts), not the numbers.
