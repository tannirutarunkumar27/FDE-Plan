# Forward Deployed Engineer (FDE) Role & Hiring — especially JUNIOR FDE at AI / agentic-AI companies (as of 2026)

> Scope note: This briefing anchors a learning roadmap for a JUNIOR FDE. It emphasizes the mapping from role → skills a junior must master. Focus is AI/agentic-AI FDE roles, with Palantir-style data-integration FDE as background. Current as of late 2026; older context is marked as [BACKGROUND].
>
> Source-quality caveat (applies throughout): Much FDE coverage lives in vendor blogs, career-prep sites (Exponent, Educative, fde.academy, Scaler, DataCamp), and recruiter content with promotional framing. Primary sources used where possible = company career postings (OpenAI, Anthropic greenhouse/lever, Palantir lever), Levels.fyi, and reporting from Fortune / Fast Company / Financial Times-via-Indeed / Business Insider / a16z / Latent Space / Pragmatic Engineer. Treat round-by-round interview lists and time-split percentages as "typical patterns," not confirmed formats, and verify named hiring tracks on company career pages.

---

## Key Question 1: What is an FDE? Origin at Palantir and evolution at AI labs/startups

### Takeaway
An FDE is an engineer who embeds directly with a customer to build/deploy/operationalize the vendor's software (now: LLM/agentic systems) inside the customer's real environment, writing production code AND acting as the bridge back to the product team. Palantir invented the model (internally "Delta" / "Forward Deployed Software Engineer"); OpenAI, Anthropic, Cohere, Scale, Salesforce and a wave of agent startups (Sierra, Decagon, Cognition, Glean) copied it in 2024–2026 to drive enterprise AI adoption, though some deliberately rebrand it ("agent engineer," "product engineer," "customer engineer").

### Cited Findings
- Palantir is widely credited with creating the FDE role; its internal term is "Forward Deployed Software Engineer" (FDSE), nicknamed "Delta." The split is "Devs" (build reusable platform capabilities) vs "Deltas" (help one customer use many capabilities). Role created in the early 2010s — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers); [Umbrex FDE Playbook](https://umbrex.com/resources/the-forward-deployed-engineer-playbook/the-history-and-evolution-of-the-fde-model/)
- Palantir self-describes the FDE as "a software engineer who embeds directly with our customers to configure Palantir's existing software platforms to solve their toughest problems" — [InterviewBit](https://www.interviewbit.com/varsity/blog/palantir-fde/)
- One account credits Shyam Sankar (Palantir employee #13, later CTO) with pioneering the role (single-source claim; verify against primary interview) — [PPC.land](https://ppc.land/forward-deployed-engineer/)
- The term echoes military "forward-deployed" personnel (embedded in the field), but no source here confirms the etymological link — [Palantir community/various]
- FDEs write production code in the customer's environment AND act as a bridge to the product team, passing customer feedback back to improve the product — [eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)
- OpenAI set up its FDE team in 2024; Anthropic grows its "Applied AI" group; Salesforce launched its FDE team April 2025 and said it would build a team of 1,000 FDEs — [eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/); [Salesforce](https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/)
- Financial Times reported OpenAI, Anthropic and Cohere are expanding FDE teams to accelerate AI platform adoption — [eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)
- Sierra deliberately named the role "agent engineer" rather than "forward deployed engineer" (per its head of agent engineering); team of 120+ engineers building enterprise conversational customer-service agents — [Sacra](https://sacra.com/research/decagon-vs-sierra/); [Latent Space](https://latent.space/p/forward-deployed-engineers-aiewf)
- Decagon: sources conflict — one says it assigns dedicated Agent PMs + forward-deployed engineers embedded per enterprise customer with go-live in ~6 weeks; another says Decagon deliberately avoids the forward-deployed model Sierra uses and frames the work as "product engineering" — [guvi](https://www.guvi.in/blog/how-sierra-and-decagon-use-fdes-deploy-ai-agents/); [Decagon blog](https://decagon.ai/blog/how-decagon-is-redefining-forward-deployment); [AI Engineer talk](https://ai.engineer/talks/how-forward-deployed-engineering-is-done-at-decagon)
- a16z frames this as "services-led growth": for complex AI applications the role is often a professional-services employee "sometimes rebranded as a forward deployed engineer or an implementation/solutions specialist" — [a16z](https://a16z.com/services-led-growth/)
- ZenML/Varick case study: FDEs "embed within client organizations to map workflows and deploy agents on top of legacy systems like NetSuite, SAP, and Salesforce" — [ZenML](https://www.zenml.io/llmops-database/scaling-forward-deployed-engineering-with-ai-agents-for-enterprise-transformation.md)
- Critique: observers say the title is overused / is "consulting with a better title"; FDE role may be "becoming less desirable" — [KDnuggets](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title); [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable)

### Inferences
- "FDE" in 2026 is a spectrum, not one job: at one end Palantir-style data-integration/platform configuration; at the other end AI-lab FDEs who build LLM/agentic apps on the vendor's models. The common denominator is embedded, customer-facing, production delivery + product feedback loop.
- A junior should treat the title loosely and read the duties: shipping/supporting production code in a customer's environment = FDE, regardless of the posted title (agent engineer, customer engineer, solutions engineer, deployment engineer).

### Gaps
- Glean's FDE/agent-engineer model did not surface in any result; could not confirm specifics for Glean or Cognition's exact deployment-team structure beyond Cognition's interview style (below).
- Shyam Sankar origin claim is single-sourced here.

---

## Key Question 2: What does a JUNIOR FDE actually do day-to-day?

### Takeaway
Day-to-day = own one customer deployment end-to-end: understand their data/constraints/edge cases, write production code and integrations in their environment, build prototypes/custom apps, tune LLM/agentic behavior via prompts + retrieval + evals, debug in the field, and stay through staging → launch → stabilization while relaying feedback to the product team. Roughly ~60% customer-facing per one estimate.

### Cited Findings
- FDEs "center their day-to-day attention on one deployment, including understanding the data, constraints, and edge cases, and staying involved through staging, launch, and stabilization" — [New Relic](https://newrelic.com/blog/ai/do-you-need-forward-deployed-engineers)
- Palantir posting describes a day as "discussing architecture with fellow engineers, wrangling massive-scale data, coding a custom web app, speaking with customer executives" — [Palantir lever / search summary](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)
- OpenAI FDE postings: embed with customers, "own delivery from first prototype through production," scope work, write code alongside customer teams; success measured by "production adoption, measurable workflow impact, and eval-driven feedback that changes product and model roadmaps" — [OpenAI careers / search summary](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)
- Agentic/RAG delivery work named in practitioner write-ups: retrieval strategy, chunking, "negative prompts," measuring groundedness; example target "raising eval pass rates from 60% to 85% on top intents"; "weekly evals drive prompt and policy updates" — [DronaHQ / Dev.to](https://dev.to/dronahq/ai-forward-deployed-engineers-the-force-powering-real-world-ai-adoption-3oeo)
- Debug-in-the-field example: a refund agent "made up its own refund policy," traced to a single prompt change, fixed by building a custom evaluator from production data — [New Relic](https://newrelic.com/blog/ai/do-you-need-forward-deployed-engineers)
- Enterprise integration against legacy systems of record (NetSuite, SAP, Salesforce) + MCP (Model Context Protocol) to connect models to those systems — [New Relic](https://newrelic.com/blog/ai/do-you-need-forward-deployed-engineers); [ZenML](https://www.zenml.io/llmops-database/scaling-forward-deployed-engineering-with-ai-agents-for-enterprise-transformation.md)
- FDE described as a "bottleneck fixer" for cases where "the AI system works in demos but fails in production inside real customer infrastructure" — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)
- Time split: one source estimates FDEs spend ~60% of time customer-facing — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)
- Travel varies widely by posting: Palantir "up to 25%"; OpenAI SF role "up to 50%"; an OpenAI platform-engineer FDE role "optional-by-project, typically <10%" — [Palantir lever](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34); [OpenAI careers](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)

### Inferences
- The junior FDE's "unit of work" is a single customer deployment, not a feature in a shared codebase — implies strong ownership, context-switching, and comfort in undefined/legacy environments.
- The AI-era day-to-day is less about training models and more about the "last mile": integration + prompt/retrieval/eval iteration + production debugging + observability.

### Gaps
- No clean primary breakdown of a *junior-specific* day (most descriptions are role-generic). Junior day-to-day inferred as the same work under more supervision / smaller deployment scope.

---

## Key Question 3: Explicit skill requirements in real FDE job postings

### Takeaway
Across OpenAI, Anthropic, and Palantir postings the hard-skill core is consistent: strong production coding (Python first, then TS/JS/Java/C++), APIs, databases/SQL, cloud, and — at AI labs — demonstrated experience building/deploying LLM/generative/agentic systems with evals and guardrails. Experience bars vary 1+ to 7+ years; junior/associate tracks ask 1–2+ years.

### Cited Findings — OpenAI
- "5+ years of engineering or technical deployment experience that includes customer-facing work" (general FDE); the "Forward Deployed Software Engineer" variant asks "7+ years of professional full stack engineering experience, with customer-facing experience highly desirable" — [OpenAI careers / search summary](https://openai.com/careers/forward-deployed-software-engineer-sf/)
- Production code in "Python, JavaScript, or comparable stacks"; AI Infra role wants candidates who "have built or deployed systems powered by LLMs or generative models"; SWE variant lists relational DBs (Postgres/MySQL) as a plus — [OpenAI careers](https://openai.com/careers/forward-deployed-engineer-(fde)-ai-infra-sf-san-francisco/)
- Legal vertical: "experience deploying LLM systems with attention to evaluation and guardrails"; Healthcare vertical: PHI/HIPAA/privacy/security safeguards (and explicitly does NOT require prior FDE title or clinical credentials) — [OpenAI careers](https://openai.com/careers/forward-deployed-engineer-(fde)-healthcare-sf-san-francisco/)
- Soft-skill language: "spot risks early and adjust without slowing down," "stay steady when stakes are high" — [OpenAI careers](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)

### Cited Findings — Anthropic (Applied AI / FDE)
- Role: "embed directly with the most strategic customers to drive AI adoption, building production applications" on Claude — [Anthropic greenhouse / search summary](https://job-boards.greenhouse.io/anthropic/jobs/4985877008)
- Experience bars span seniority: a junior variant "2+ years of experience in technical customer-facing roles"; common mid bar "4+ years in a technical, customer-facing role or as a Software Engineer with consulting experience" (or "Customer Engineer, Forward Deployed Engineer, Software Engineer or Technical Product Manager"); founding/leadership "10+ years" — [Anthropic greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/5012991008)
- Technical: "strong programming skills with proficiency in Python and experience building production applications"; "exceptional understanding of LLM capabilities and limitations" — [Anthropic greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/4985877008)
- Customer/delivery: "partner with account executives and solutions architects to translate customer business requirements into technical solutions" — [Anthropic greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/5012991008)
- Education: "Bachelor's degree in a related field or equivalent experience" — [Anthropic greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/4985877008)

### Cited Findings — Palantir (FDSE; AI-adjacent + data-integration [BACKGROUND])
- "Strong coder with demonstrated proficiency in programming languages such as Python, Java, C++, TypeScript/JavaScript, or similar"; "Python and/or TypeScript used regularly in day-to-day development" — [Palantir lever](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)
- Alternative tracks: "software engineering (Python, Java, TypeScript/React, or similar), OR data engineering (SQL, Spark, cloud data platforms)" — [Palantir lever](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37)
- "Excellent written and verbal communication skills, capable of interacting effectively with both technical and non-technical stakeholders"; "creative problem solving"; "comfort with a rapidly changing environment with dynamic objectives and iteration with users" — [Palantir lever](https://jobs.lever.co/palantir/a8eb96f4-e39b-4c0f-b42e-610165b88f34)
- Experience/education flexible: "1+ years of relevant, post-college work experience"; "Bachelor's in CS, Engineering, Data Science or related (or equivalent experience)"; some roles "skills and mindset over a specific educational background"; Palantir also runs FDSE **internships** (commercial) and hires from campus — [Palantir lever](https://jobs.lever.co/palantir/0bdf7847-6010-4dc8-802b-98a8da579f15/); [builtin internship listing](https://builtin.com/job/forward-deployed-software-engineer-internship-commercial/9738474)
- Government roles can require clearance (e.g., "US Top Secret Clearance") — [Palantir lever](https://jobs.lever.co/palantir/73d1a90c-162d-4cb6-9e0c-4c8de9561ad0)

### Consolidated junior skill map (synthesized from the above postings)
- **Languages:** Python (near-universal #1), then TypeScript/JavaScript (incl. React), Java, C++, SQL.
- **AI/LLM:** build/deploy LLM & agentic systems; prompt engineering; retrieval/RAG (chunking, groundedness); evals (building evaluators from production data, pass-rate targets); guardrails/safety; MCP for tool/data integration.
- **Data/backend:** relational DBs (Postgres/MySQL), data wrangling, Spark/SQL, APIs/integrations.
- **Cloud/infra:** cloud data platforms, deployment, observability/monitoring of agents and token spend.
- **Vertical/compliance (role-dependent):** PHI/HIPAA (healthcare), regulated-industry/compliance.
- **Communication:** clear written/verbal; translating business requirements ↔ technical solutions for non-technical execs.

### Gaps
- Exact verbatim bullet lists are paraphrased via search summaries (WebFetch to company domains was DNS-blocked in this session — see "Research limitations"). The report-writer should spot-verify verbatim bullets on live postings if quoting.

---

## Key Question 4: How the FDE interview process works

### Takeaway
Loops are practical-coding-heavy (not LeetCode-hard), plus a system-design/"decomposition" round that is usually AI-flavored at labs, plus one or more customer/communication/case/behavioral rounds that are frequently the real filter. Structure varies by company; some (Cognition) drop classic coding/design rounds entirely in favor of customer-impact framing.

### Cited Findings
- Typical loop: take-home → practical coding → decomposition → behavioral, with system design as a less common add-on; "if it does include a system design round, expect it to be AI-flavored" — [Exponent FDE loop](https://www.tryexponent.com/courses/forward-deployed-engineering/intro-fde-interviews/fde-loop)
- Coding is "practical engineering, not LeetCode hard" per prep guides; but a Glassdoor review reported a coding round "unusually difficult despite being told it would be leetcode-medium" — [Exponent](https://www.tryexponent.com/guides/openai-forward-deployed-engineer-interview); [Glassdoor]
- System design examples: Google asked to "design an agentic system around a certain application and explain scalability, privacy, etc."; OpenAI design round "tests whether you can design production systems that hold up under real-world conditions" — [Exponent Google guide](https://www.tryexponent.com/guides/google-forward-deployed-engineer-interview); [Exponent OpenAI guide](https://www.tryexponent.com/guides/openai-forward-deployed-engineer-interview)
- "Decomposition" round (Palantir, Databricks): a vague business goal evaluated on how you translate it into a system design; Palantir example "Design a system to improve traffic in NYC" — [Exponent Palantir guide](https://www.tryexponent.com/guides/palantir-forward-deployed-engineer-interview); [Exponent Databricks guide](https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview)
- Cognition "drops the coding and system design rounds common at large tech companies and centers each stage on why your work matters to a customer" — [Exponent Cognition guide](https://www.tryexponent.com/guides/cognition-forward-deployed-engineer-interview)
- The non-code/customer round is often decisive: a six-round write-up says candidates "often fail the one that isn't about code" — [Medium (shivanathd)](https://medium.com/@shivanathd/the-forward-deployed-engineer-interview-has-six-rounds-365df0544e2c)
- Company-specific prep guides exist for OpenAI, Anthropic, Scale AI, Databricks, Palantir, ElevenLabs, Cognition, Google — [Exponent guides](https://www.tryexponent.com/guides/anthropic-forward-deployed-engineer-interview)

### Inferences
- For a junior, the highest-leverage prep is: (1) fluent practical Python coding against a real spec; (2) ability to decompose an ambiguous business problem into an architecture out loud; (3) a crisp customer-case / discovery narrative. Pure algorithm grinding is lower-yield than for standard SWE loops.

### Gaps
- Most round-by-round detail is prep-vendor/candidate-report sourced and self-admittedly changes over time; not company-confirmed formats.

---

## Key Question 5: Junior FDE vs solutions engineer / sales engineer / ML engineer / standard SWE

### Takeaway
The axis is timing + ownership + deliverable. Sales/solutions engineers work mostly PRE-sale (demos, POCs, win the deal, lighter coding); the FDE works POST-sale and owns working production software in the customer's environment through go-live and beyond. ML engineers build/train/serve the model (upstream); FDEs make it work at the customer site (last mile). Standard SWEs own features in a shared internal codebase with far less customer contact.

### Cited Findings
- Timing split: "Sales engineers work before the deal, FDEs work after it. Solutions engineers sit in between." SE deliverable = "a won deal"; FDE deliverable = "working software in the customer's environment" — [blockchain-council](https://www.blockchain-council.org/ai/forward-deployed-engineer-vs-solutions-engineer-vs-sales-engineer/)
- Solutions engineers "usually prototype or build demos" (lighter coding); FDE "owns the production system after the sale, through go-live and often well beyond it" — [Svitla](https://svitla.com/blog/forward-deployed-engineer/)
- Heuristic: "if a posting says 'solutions engineer' but the duties include shipping and supporting production code, it is a forward deployed role" — [Paraform](https://www.paraform.com/insights/forward-deployed-engineer-vs-solutions-engineer-vs-customer-engineer)
- Overlapping titles: "'Agent engineer', 'Solutions Architect', 'Sales Engineer', and 'Technical Delivery Engineer' all come pretty close to what FDEs do" — [datacamp](https://www.datacamp.com/blog/what-is-forward-deployed-engineer)
- ML engineer "designs, builds, trains, optimizes models" and lives upstream ("data pipelines, training infrastructure, model architecture"); FDE "embeds with customers to deploy and operationalize AI inside their environments" — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap); [analyticsvidhya](https://www.analyticsvidhya.com/blog/2026/10/fde-vs-ai-engineer-roles-skills/)
- Shared base: "FDEs and SWEs share many technical skills — programming, databases, APIs, testing, and debugging"; an MLE "can become an FDE because the roles share a common technical base" — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)
- Warning: companies "relabeling SE roles as FDE roles to attract engineering talent" blur the distinction — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap)

### Inferences (for roadmap)
- A junior FDE needs the SWE technical base (code/APIs/DB/debugging) + the SE/consulting customer skills (discovery, demos, stakeholder mgmt) — it's explicitly a hybrid. It does NOT require the deep model-training/ML-theory depth of an MLE; LLM *application* fluency is enough and more relevant.

### Gaps
- Pay comparison vs MLE is contested (one source says MLE comp "modestly outpaces" FDE in the broad market, but both depend "heavily on company tier rather than job title") — [getperspective.ai](https://getperspective.ai/blog/forward-deployed-engineer-vs-ml-engineer-roles-skills-and-where-they-overlap).

---

## Key Question 6: Essential soft / customer-facing skills

### Takeaway
Communication with non-technical stakeholders and trust-building are rated at least as important as coding; they determine whether the FDE's technical work is ever adopted. Named skills: customer discovery, requirements gathering, technical communication, stakeholder management, demo delivery, conflict resolution, composure under pressure, and customer empathy.

### Cited Findings
- Salesforce: FDEs "must be clear and effective communicators because they deal with customers so often"; executive stakeholders "definitely don't understand technical jargon" — [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)
- ActionIQ engineer: these "soft skills" are "at least as necessary for success as technical ability" — [Medium/ActionIQ](https://medium.com/actioniq-tech/forward-deployed-engineer-c61a504f2136)
- InterviewBit names six: "customer discovery, requirements gathering, technical communication, stakeholder management, demo delivery and conflict resolution" — [InterviewBit](https://www.interviewbit.com/varsity/blog/forward-deployed-engineer-soft-skills/)
- Also emphasized: "communication under pressure," "staying calm when a customer's executive is frustrated," and "customer empathy"; soft skills "decide whether an FDE's technical work ever gets adopted" because the role depends on "building trust inside the customer's organization" — [Georgia Southern/Exponent reprint](https://ocpd.georgiasouthern.edu/blog/2026/08/05/what-is-a-forward-deployed-engineer-complete-2026-guide/)
- Role framed as needing "an unusual combination of skills: strong technical ability plus comfort in a customer-facing role" — [Salesforce blog](https://www.salesforce.com/blog/forward-deployed-engineer/)

### Inferences
- For the roadmap, soft skills are not optional polish — they should be a first-class track: practice discovery calls, demos, writing (status updates, architecture explainers for execs), and handling frustrated stakeholders.

### Gaps
- Sources are mostly vendor blogs + one practitioner account; the specific six-skill list is InterviewBit's framing, not an industry standard.

---

## Key Question 7: Salary ranges & demand trends (2025–2026)

### Takeaway
Demand exploded: ~800%+ growth in postings (Jan–Sep 2025, Indeed+FT), continuing into 2026 (729% YoY Apr 2026 Indeed; >1,000% Jan–Aug 2026 Lightcast vs 13% for broader tech; India up ~19x). US total comp clusters around $205K–$225K median, with top AI labs/Scale AI reaching $277K–$392K, and entry/associate levels (e.g., C3.ai) from ~$129K.

### Cited Findings — Demand
- "Monthly listings for the role rose more than 800% between January and September 2025" — Indeed + Financial Times analysis — [Fast Company](https://www.fastcompany.com/91435680/postings-for-this-ai-job-are-up-800); [eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)
- Indeed (via Business Insider): 5,330 FDE postings April 2026 vs 643 April 2025 = 729% increase — [Business Insider via search]
- Lightcast (via Fortune): postings "rose more than 1000% between January and August 2026" YoY, "and more than 4,600% compared to 2023," vs 13% YoY for broader tech — [Fortune](https://www.fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/)
- India: Indeed reported FDE postings "surging 1,807% year-on-year in June" 2026; ~19x rise over a year — [Analytics India Mag](https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report); [IB Times](https://www.ibtimes.co.in/ai-hiring-boom-pushes-fde-jobs-higher-questions-remain-907488)
- Growth estimates vary by definition/source: "350% (Paraform, Q1 2025→Q1 2026) to 729% (Indeed, April YoY)"; small base inflates percentages — [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/is-the-fde-role-becoming-less-desirable); [KDnuggets](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title)

### Cited Findings — Salary (US total comp unless noted)
- Levels.fyi: median ~$205,000 (25th ~$172K, 75th ~$277K), updated Sep 2026; a separate Levels.fyi FAQ reports median $225,000 (different title filter) — [Levels.fyi FDE](https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer)
- Scale AI FDE: $277K–$392K, median $351K — [Levels.fyi Scale AI](https://www.levels.fyi/companies/scale-ai/salaries/software-engineer/title/forward-deployed-engineer)
- Google L4 FDE: ~$284K total — [Levels.fyi Google](https://www.levels.fyi/companies/google/salaries/software-engineer/title/forward-deployed-engineer)
- C3.ai: ~$129K (Associate SWE) up to ~$222K (SWE) — **useful junior/entry anchor** — [Levels.fyi C3.ai](https://www.levels.fyi/companies/c3ai/salaries/software-engineer/title/forward-deployed-engineer)
- OpenAI FDE postings: pay ranges ~$153K–$385K + equity depending on location/role — [OpenAI careers / search summary](https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/)
- Anthropic FDE postings: e.g., $200,000–$300,000 and $280K–$320K/yr depending on listing — [Anthropic greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/4985877008)
- Glassdoor (self-reported, likely base): avg ~$156K, 25th–75th ~$125K–$198K — [Glassdoor](https://www.glassdoor.com/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm)
- Working Nomads (posted remote salaries): median ~$184K — [Working Nomads](https://www.workingnomads.com/salaries/remote-forward-deployed-engineer)

### Inferences
- Comp is heavily company-tier driven. A junior/entry anchor is ~$129K–$200K base-ish (C3.ai associate / Glassdoor 25th pct / lower OpenAI band); top-tier AI labs and Scale pay far more but hire more senior. Levels.fyi (total comp incl. equity) and Glassdoor (base/self-report) are not directly comparable.
- Demand is real and outpacing the broader tech market by ~10x+, but the percentages start from a tiny base and definitions are loose, so treat "fastest-growing job" framing with mild skepticism.

### Gaps
- No clean isolated "junior FDE" salary band from a primary source; entry figures inferred from C3.ai associate level and the bottom of OpenAI/Glassdoor ranges.
- 2025-specific (vs 2026) comp figures not isolable on Levels.fyi without year filtering.

---

## Research limitations (methodology note for the report-writer)
- **WebFetch to external domains was DNS-blocked in this cloud session** (hosts outside the session's allowed network domains: openai.com, anthropic.com, newsletter.pragmaticengineer.com, eweek.com, thenewstack.io, etc. all returned ENOTFOUND). All findings therefore come from the WebSearch tool's synthesized result summaries, which include the cited source URLs but are paraphrases, not verbatim page text. For any direct quotation in the final report, verify against the live source (those hosts must be allowed in the session's network settings to fetch them directly).
- High-confidence, well-triangulated: demand growth, salary bands, the role's hybrid nature, Palantir origin, the pre/post-sale distinction vs SE/sales-eng, and the customer-skills emphasis.
- Lower-confidence / verify: exact interview round structures (prep-vendor sourced), Decagon's FDE model (conflicting sources), Shyam Sankar origin (single source), and any specific verbatim job-posting bullet list.
