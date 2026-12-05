# FDE interview loops, non-coding expectations, portfolio artifacts, entry routes, and gaps in a technical-only study plan (as of Dec 2026)

Method note: WebSearch worked; WebFetch was blocked for every host tried (tryexponent.com, educative.io, review.firstround.com, blog.palantir.com, fde.academy, substack). Every finding below therefore comes from search-result summaries, not full-page reads. Most sources are prep-site guides (Exponent/Aced, Educative, DesignGurus, thita.ai, etc.) or anonymous candidate reports; they sell courses and disagree on details. No company publishes its FDE loop officially except Palantir's "Navigating Open-Ended Questions" guidance, which I could not open directly. Nothing found is older than 2024 unless stated; Glassdoor items cited were 2022-2025. Treat round names as typical, not guaranteed, and confirm with each recruiter.

## 1. What are the interview stages, and what is each scored on? (with example prompts)

### Takeaway
Across Palantir, OpenAI, Anthropic, Databricks, Scale and others, the loop is recruiter screen, a coding screen, then FDE-specific rounds (decomposition/scoping, learning or re-engineering at Palantir, customer scenario or discovery role-play, project deep dive or take-home defence), plus a values or behavioral round. The decomposition-style round is the signature FDE round and is scored on how you clarify, structure, prioritise and adapt, not on a single right answer.

### Cited Findings
**Palantir (FDSE; intern and new-grad pipeline)**
- Recruiter call is ~30 minutes, with "tell me about yourself" and "Why Palantir?" questions (one Glassdoor report). Process described as four stages, recruiter call through final hiring-manager interview; full process commonly 3-4 weeks, individual reports range 1 week to 3 months — [Glassdoor report](https://www.glassdoor.com/Interview/Palantir-Technologies-Interview-E236375-RVW4182923.htm); [Exponent Palantir FDE guide](https://www.tryexponent.com/guides/palantir-forward-deployed-engineer-interview)
- Coding screen: online LeetCode-style, often Karat or HackerRank; one candidate says medium-to-hard, one-on-one with an engineer from the area applied to — same Glassdoor/Exponent results above.
- Learning interview: interviewer introduces a new technical concept or system and expects you to learn it during the interview; a Blind post says candidates were taught a made-up SQL-like language and had to write queries/code in it; a Glassdoor reviewer said instructions were very unclear (tests composure with ambiguity) — [LeetCode discuss, New Grad 2026](https://leetcode.com/discuss/post/8334276/palantir-software-engineer-interview-exp-qa09/); [Blind](https://www.teamblind.com/post/new-grad-starting-fde-interview-process-at-palantir-ecwpcvfs)
- Re-engineering / technical problem solving: a Blind post lists Learning, Technical Problem Solving and Re-Engineering interviews; Educative's outline describes re-engineering as a systematic debugging method for unfamiliar code — [Educative Palantir FDE mock interview](https://www.educative.io/courses/palantir-forward-deployed-engineer-interview/fde-scoping-interview/mock-interview)
- Decomposition: 45-60 minutes (Exponent) or 45-90 (another guide); interviewer plays a customer with an unclear need; mostly code-free; breaks a vague real-world challenge into buildable parts; one candidate said theirs mixed high-level system design with an easy-medium coding problem — [Educative decomposition](https://www.educative.io/courses/palantir-decomposition-interview/palantirs-decomposition-round-and-where-it-fits); [Exponent decomposition](https://www.tryexponent.com/blog/decomposition-interview)
- Palantir's own "Navigating Open-Ended Questions" guidance (as paraphrased by prep sites, not verified directly): problems have several solutions with different trade-offs; reach a concrete approach rather than an exhaustive one; articulate alternatives; deliver a functioning idea before expanding — [Prepfully Palantir guide](https://prepfully.com/interview-guides/palantir-software-engineer). One source claims it lists seven signals including clarifying before solving and handling edge cases/failure modes — [Scaler/other prep summaries](https://www.scaler.com/blog/palantir-decomposition-interview/)
- Reported scoring rubric (prep sites, unverified): structured breakdown, end-user anchoring, data reasoning, scoping to an MVP, iteration with success metrics. "Interviewers score how you clarify, structure, prioritise, and adapt, not whether you reach a textbook answer" — [thita.ai decomposition](https://thita.ai/blog/fde/fde-decomposition-interview); [FinalRound decomposition](https://www.finalroundai.com/blog/palantir-decomposition-interview)
- Reported decomposition prompts (not confirmed verbatim): improve NYC traffic; sync two employee-record systems; let teams query a shared dataset without exposing raw data; catalogue species in an unfamiliar environment; a logistics client losing money on deliveries; city 911 response time — [FinalRound decomposition questions](https://www.finalroundai.com/blog/decomposition-interview-questions); [Scaler](https://www.scaler.com/blog/palantir-decomposition-interview/)
- Recommended openers: "What is the primary decision being made and who makes it?"; ask who the real user is (e.g. dispatchers vs call takers), what the number is today, and what success looks like; offer 3-4 options incl. one moonshot, then check in on which to pursue — same sources.
- A Palantir interview guide on Educative references a "no-AI rule" in the hiring process (title of page: "Stages, Timeline, and No-AI Rule"); I could not read the content — [Educative hiring process](https://www.educative.io/courses/forward-deployed-engineer/the-hiring-process-stages-timeline-and-no-ai-rule)

**OpenAI**
- Reported loop: recruiter screen, customer-facing take-home case study, AI-enabled coding screen, project deep dive, system design / customer round, hiring manager — [Exponent OpenAI FDE guide](https://www.tryexponent.com/guides/openai-forward-deployed-engineer-interview); [DesignGurus OpenAI FDE](https://www.designgurus.io/answers/detail/what-is-the-openai-forward-deployed-engineer-interview-like-round-by-round)
- Take-home reports conflict: ~5-hour build on OpenAI APIs (retrieval feature, small agent, or eval harness) delivered as code plus a recorded video walkthrough; or ~1 week case study with live walkthrough; or one account of a design doc with no code — [Aced OpenAI FDE guide](https://www.aced.io/guides/openai-forward-deployed-engineer-interview); [vibeengines OpenAI](https://vibeengines.com/handbook/fde-interview-openai)
- Deep dive: explain design choices, then probed on RAG, fine-tuning vs prompting, guardrails, evals; advice to treat the walkthrough like a customer demo and discuss decisions and trade-offs, not code line by line — same sources. No source gave a verbatim take-home prompt.

**Anthropic (Applied AI / FDE)**
- No official public loop; reports vary (five or six stages, 4-6 weeks). Elements reported: take-home (format unclear), timed multi-stage coding (often CodeSignal, requirements added each stage), technical use-case/deployment round (retrieval, agents, tool schemas, evals, long-running task with MCP and context management), a live customer-scenario session where Anthropic staff role-play skeptical non-technical enterprise executives and you run discovery, and a values/mission interview weighted heavily — [Perspective AI](https://getperspective.ai/blog/anthropic-applied-ai-engineer-interview-process-frontier-lab-2026); [vibeengines Anthropic](https://vibeengines.com/handbook/fde-interview-anthropic); [Medium "What Anthropic FDE interviews test beyond coding"](https://medium.com/@khayyam.h/what-anthropic-fde-interviews-actually-test-beyond-coding-e8ef0a65edc3); [DesignGurus Anthropic](https://www.designgurus.io/answers/detail/what-is-the-anthropic-forward-deployed-engineer-interview-like-round-by-round)
- AI-use policy: Anthropic's candidate guidance reportedly bars AI assistance in live interviews and take-homes unless permitted; one posting asks candidates not to use AI assistants in the application — same sources; [Anthropic job posting](https://www.anthropic.com/careers/jobs/5057647008)

**Databricks**
- Fully remote, ~4-6 weeks. Rounds: ~60-min practical coding in a notebook (easy-to-medium); decomposition (vague business goal into system design); values-based leadership round; Databricks often sends a PDF describing what to expect — [Exponent Databricks FDE](https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview); [Prepfully Databricks FDE](https://prepfully.com/interview-guides/databricks-forward-deployed-engineer)

**Scale AI / Glean / Ramp**
- Scale: loop resembles SWE loop; FDE held to same bar as SWE; early hard online assessment, recruiter screen, non-technical phone screen, coding phone screen; FDE-vs-SWE placement often settled near hiring-manager round — [Exponent Scale AI FDE](https://www.tryexponent.com/guides/scale-ai-forward-deployed-engineer-interview); sparse Glassdoor reports.
- Glean: public posting says the process includes a brief AI-focused exercise or discussion on how you "think about, design, and use AI to drive impact" — [Glean posting](https://job-boards.greenhouse.io/gleanwork/jobs/4651991005)
- Ramp: no relevant results found.

**Generic FDE loop (Exponent's 2026 guide, via mirrors)**
- Common elements: coding, decomposition/scoping, system design, customer scenario/pitch with live questions, behavioral on uncertainty and customer teams — [Harvard FAS mirror of Exponent guide](https://careerservices.fas.harvard.edu/blog/2026/08/01/forward-deployed-engineer-interview-the-definitive-2026-guide-fde/); [Exponent FDE loop](https://www.tryexponent.com/courses/forward-deployed-engineering/intro-fde-interviews/fde-loop)
- Junior candidates are typically judged on coding fundamentals and learning speed; the bar moves to architecture, deployment process and adoption metrics at mid/senior — [Umbrex recruiting FDEs](https://umbrex.com/resources/the-forward-deployed-engineer-playbook/recruiting-forward-deployed-engineers/)

### Inferences
- A plan with "a week on interviews" is thin: the signature rounds (decomposition, learning interview, customer role-play, take-home defence) are skills trained by repetition with feedback, not a week of reading. Budget recurring practice across the whole plan.
- Coding bars are still real (CodeSignal/Karat/LeetCode-style at Palantir, Anthropic, Scale), so DSA/timed-coding practice is needed even though the plan is applied-AI heavy. The plan lists Python/SQL but no algorithm practice.
- Several loops ban AI tools in live rounds and take-homes (Anthropic reported, Palantir "no-AI rule" page title), so practice without Claude/Copilot.
- Candidates should expect the take-home to be defended live; build and rehearse a video walkthrough.

### Gaps
- No official, current round-by-round description from Palantir, OpenAI or Anthropic; all secondhand.
- No verbatim customer-scenario or take-home prompts found for OpenAI/Anthropic; decomposition prompts are unconfirmed.
- Ramp loop not found. Glean details limited to one posting line. Palantir's "Navigating Open-Ended Questions" not read directly (fetch blocked).
- No evidence found of how rounds differ specifically for new-grad vs experienced FDSE beyond general statements.

## 2. Which non-coding abilities are emphasised?

### Takeaway
Discovery before design, scoping to an MVP, stakeholder communication across technical and executive audiences, comfort with ambiguity, customer-demo style presentation, and willingness to travel/work on site are the repeatedly named non-coding signals; reliability in the customer's real workflow is valued over a flashy demo.

### Cited Findings
- "Customer Discovery First": establish customer, users, workflow, pain point, impact, success criteria, constraints, priorities before proposing technology — [Exponent/aced FDE guide results](https://www.aced.io/blog/forward-deployed-engineer-interview-the-definitive-2026-guide-fde); [Harvard FAS mirror](https://careerservices.fas.harvard.edu/blog/2026/08/01/forward-deployed-engineer-interview-the-definitive-2026-guide-fde/)
- Exponent has FDE behavioral content on scoping a GenAI engagement, navigating technical/product/executive stakeholders, and "customer interaction questions without experience" (aimed at candidates without work history) — [Exponent: customer interaction questions without experience](https://www.tryexponent.com/courses/forward-deployed-engineering/fde-behavioral/customer-interaction-questions-without-experience)
- Sample behavioral prompts: "Describe a time you went above and beyond for a customer"; how would you communicate with the dev team about a bug a user reported in a new deployment — [Glassdoor FDE questions](https://static.glassdoor.com.mx/Interview/forward-deployed-engineer-interview-questions-SRCH_KO0,25_IP24.htm); [startup.jobs FDE questions](https://startup.jobs/interview-questions/forward-deployed-engineer)
- Anthropic live role-play: discovery conversation with skeptical non-technical executives — [Medium Anthropic FDE](https://medium.com/@khayyam.h/what-anthropic-fde-interviews-actually-test-beyond-coding-e8ef0a65edc3)
- Anthropic Applied AI postings: trusted technical advisor to customers working with account executives; discovery through deployment; some roles travel to customer sites for workshops and implementation — [Anthropic posting](https://www.anthropic.com/careers/jobs/5057647008); [Anthropic enterprise tech posting](https://jobs.generalcatalyst.com/companies/anthropic/jobs/64837875-applied-ai-engineer-enterprise-tech)
- Palantir postings: work directly with end users and customer executives to gather requirements; willingness to travel to client sites, 25-50% preferred (varies by team); onsite roles require office work; US Government roles may need a background investigation — [Palantir Lever intern posting](https://jobs.lever.co/palantir/e0010393-c300-446f-bf67-fa2ef067f16f); [Built In listing](https://builtin.com/job/forward-deployed-software-engineer-internship-us-government/9738468)
- Hiring screens for evidence of real delivery, and of turning a one-off customer fix into something reusable; customers care whether it works reliably in their workflow, not whether the demo impresses — [Umbrex](https://umbrex.com/resources/the-forward-deployed-engineer-playbook/recruiting-forward-deployed-engineers/); [Paraform](https://www.paraform.com/insights/how-to-hire-a-forward-deployed-engineer)
- First Round Review has a hiring-side FDE piece ("So you want to hire a forward deployed engineer") — I could not open it — [First Round Review](https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer.md)
- Writing and demos: OpenAI take-home reportedly graded via recorded walkthrough and treated like a customer demo; Palantir Build-to-Apply requires a <5 minute demo video (see Q3).

### Inferences
- Skills likely absent from a technical-only plan: running a discovery call (question banks, restating, success metrics), scoping/MVP cuts, expectation-setting and saying no, executive-level explanation of LLM limits (hallucination, cost, latency, data privacy), written status updates/one-pagers/design docs, live demo skills including recovery from failure, handling a skeptical stakeholder, and a values position on AI safety (Anthropic).
- Handoff/documentation/runbooks as an FDE competency are plausible but I found no source supporting them directly; treat as inference.

### Gaps
- No first-person candidate write-ups read in full on how scored non-coding rubrics work; no source on written-communication exercises specifically.
- Travel/on-site expectations only evidenced for Palantir (and some Anthropic postings); not found for OpenAI, Databricks, Scale, Glean, Ramp.

## 3. Which portfolio artifacts do hiring managers say help a junior candidate?

### Takeaway
Evidence is mostly from course and blog sites, not hiring managers: one or two deployed projects with a written case study (what broke, how fixed) on messy real data beat many tutorial demos. The only first-party artifact route found is Palantir's Build-to-Apply: a short recorded demo built on Palantir's platform.

### Cited Findings
- Depth over volume: one real deployed project with a case study covering what broke and how it was fixed; messy real-world data and API integration with failure handling are stronger than clean tutorial work — [fde.academy portfolio guide](https://fde.academy/blog/how-to-build-a-forward-deployed-engineer-portfolio) (vendor site)
- Tutorial projects (MNIST, Titanic, thin chatbot wrappers) described as hurting candidates — [MentorCruise AI portfolio](https://mentorcruise.com/blog/career-roadmap-how-to-build-an-ai-portfolio-that-gets-you-hired/)
- FDE-specific: evidence of building against legacy systems, vague requirements and non-technical stakeholders — [aicodex FDE portfolio projects](https://www.aicodex.to/articles/fde-portfolio-projects); a Substack lists "4 portfolio projects every AI FDE candidate should build in 2026" — [deepsunai](https://deepsunai.substack.com/p/the-4-portfolio-projects-every-ai?open=false) (contents not read)
- Entry-level resumes: lead with projects, internships, hackathons, fundamentals — [Guvi](https://www.guvi.in/blog/forward-deployed-engineer-resume-template/); open-source contributions claimed to help — [Scoutify](https://scoutify.com/entry-level/forward-deployed-engineer/) (commercial listing site)
- Palantir "Build to Apply": FDSE posting asks for resume plus link to an "AIP Developer Tier Stack"; video details sent after applying; Deployment Strategist versions ask for an unlisted YouTube video under five minutes showing the workflow, which must use AIP in addition to Foundry; LLMs/AI tools permitted while building — [Palantir FDSE Build to Apply](https://jobs.lever.co/palantir/08de0376-68e1-460b-bd4c-42b57f8a0ecc); [Palantir Deployment Strategist Build to Apply](https://jobs.lever.co/palantir/842d6bc5-823c-4a77-8839-3f0f427bcd8c)
- OpenAI take-home outputs are code plus recorded video walkthrough, so a candidate already has the artifact types (repo + walkthrough video) — [Aced OpenAI guide](https://www.aced.io/guides/openai-forward-deployed-engineer-interview)

### Inferences
- Artifacts worth adding beyond a capstone repo: README written for a non-technical reader; a 3-5 minute demo video (unlisted, with narrated workflow); a short case-study write-up (problem, discovery assumptions, decisions, what failed, metrics, eval results); a deployed live URL; an eval report; a one-page "customer brief" showing scoping. Build a Palantir AIP/Foundry developer-tier project, since it is a direct application route.
- Capstone should use messy, multi-source data and a realistic stakeholder story (even a simulated one), with documented failure handling.

### Gaps
- No direct quotes from hiring managers at Palantir, Anthropic, OpenAI on junior portfolios; all advice is from prep/blog sites with commercial interests.
- Palantir's own Build-to-Apply page (not just postings) not read.

## 4. Which junior or bridge roles are realistic entry points as of late 2026?

### Takeaway
True entry-level FDE roles are scarce and concentrated at Palantir (internships and new-grad tracks, plus Build-to-Apply); a few startups post new-grad FDE roles. Frontier labs (Anthropic, OpenAI) mostly want 2-4+ years of customer-facing or forward-deployed experience, so bridge roles (solutions/sales/customer engineer, support engineer, SWE at a platform company, internship) are the realistic path to them.

### Cited Findings
- Analysis of 260 FDE roles: entry points are internships and new-grad programs, 19 roles, nearly all Palantir; tracks include commercial, US government, UK government; one commercial pay range $135k-$145k; ~12% of FDE roles are 0-2 years, 60% ask 3-5 years — [ghanemzadeh FDE job market](https://ghanemzadeh.com/forward-deployed-engineer-job-market/) (blog, small/unspecified sample)
- Other new-grad/early FDE postings: Applied Intuition (BS/MS in CS/CE/EE, graduating December 2026), Netic, LiteLLM; Sierra new-grad track and LangChain early-career deployed engineer mentioned — [Applied Intuition posting](https://rolesprint.io/jobs/YXNoYnk6YXBwbGllZDozMTE0MDk1OC1kNzY4LTQ1MmMtODQ5OC0wYjFjN2Y0MDM5NDM); [jobright new-grad FDE](https://jobright.ai/jobs/forward-deployed-engineer---new-grad,-2026-jobs-in-new-york,-ny); [Marina Wyss roadmap](https://www.marinawyss.com/blog/forward-deployed-engineer-roadmap)
- Netic posting asks for Python (asyncio, FastAPI) and TypeScript (Node, React) production systems plus LLM/TTS/speech APIs, fine-tuning, vector DBs, RAG, eval frameworks — same jobright result.
- Palantir FDSE internship: 12 weeks summer; graduation Fall 2027 or Spring 2028 in one commercial posting; proficiency in one or more of Python, Java, C++, TypeScript/JavaScript; variants by commercial, US Government, Intel, Defense Tech, France, Poland, UK Government — [Palantir Lever intern](https://jobs.lever.co/palantir/4d29249a-d7e8-4c39-880d-3b35d7b2f6f6/apply); [Built In](https://builtin.com/job/forward-deployed-software-engineer-internship-defense-tech/9738495)
- Anthropic Applied AI postings: 2+ years in Customer Engineer/FDE/Sales Engineer/Platform Engineer roles for the lower bands, 4+ for others, 7+ for senior; US salary ranges up to $200k-$300k listed — [Anthropic posting](https://www.anthropic.com/careers/jobs/5057647008); [Anthropic enterprise tech posting](https://jobs.generalcatalyst.com/companies/anthropic/jobs/64837875-applied-ai-engineer-enterprise-tech)
- Production coding enough to own a deployed system is the key technical gap for juniors; product engineers lack customer experience — [Umbrex](https://umbrex.com/resources/the-forward-deployed-engineer-playbook/recruiting-forward-deployed-engineers/)
- Deployment Strategist (Palantir) is a related non-SWE track with its own Build-to-Apply and interview guide — [Palantir DS Build to Apply](https://jobs.lever.co/palantir/842d6bc5-823c-4a77-8839-3f0f427bcd8c); [Aced Palantir Deployment Strategist guide](https://www.aced.io/guides/palantir-deployment-strategist-interview)

### Inferences
- Realistic ladder: Palantir intern/new-grad or Build-to-Apply; startups with new-grad FDE tracks; or bridge roles (solutions engineer, customer engineer, technical support/implementation engineer, SWE at a data/AI platform) for 1-2 years, then Anthropic/OpenAI/Databricks FDE.
- Timing: Palantir and Applied Intuition new-grad cycles key to graduation dates; intern postings seen for summer 2027; check which cycle the candidate is in (posting dates were not verified).

### Gaps
- Database of 2026 junior postings at OpenAI, Databricks, Scale, Glean, Ramp not found; Ramp/Glean junior FDE routes unconfirmed.
- Percentages above come from a single blog; no authoritative labour-market data.
- Posting details change; I could not view Palantir's official careers page directly (only Lever mirrors and aggregators).

## 5. Prioritized gaps in the existing plan (Python, Git, SQL, FastAPI, LLM APIs, RAG, agents, MCP, LangGraph, evals, Docker, CI/CD, cloud, observability, data integration, IaC, capstone, one interview week)

### Takeaway
The plan is strong on build skills but missing the interview-specific and customer-facing layers. In order of value: (1) decomposition/scoping practice, (2) discovery and customer role-play, (3) timed coding and DSA, (4) learning-interview and debugging-unfamiliar-code drills, (5) communication artifacts (demo video, write-up, docs), (6) behavioral/values stories, (7) platform-specific build (Palantir AIP/Foundry), (8) application strategy and entry routes.

### Cited Findings
(Each item rests on findings cited above; no new claims.)
1. Decomposition/scoping practice — the signature FDE round at Palantir and Databricks; Anthropic/OpenAI have scenario equivalents. Needs repeated mock sessions, framework (clarify user and decision, assumptions, MVP, options with trade-offs, success metric, failure modes). [Educative](https://www.educative.io/courses/palantir-decomposition-interview/palantirs-decomposition-round-and-where-it-fits); [Exponent Databricks](https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview)
2. Customer discovery and role-play (skeptical non-technical exec; scoping a GenAI engagement; explaining limits/cost/privacy). [Medium Anthropic](https://medium.com/@khayyam.h/what-anthropic-fde-interviews-actually-test-beyond-coding-e8ef0a65edc3)
3. Timed coding without AI: DSA at LeetCode medium level, multi-stage CodeSignal-style problems, practical notebook coding; plan has no algorithm practice. [Exponent Palantir](https://www.tryexponent.com/guides/palantir-forward-deployed-engineer-interview); [Perspective AI](https://getperspective.ai/blog/anthropic-applied-ai-engineer-interview-process-frontier-lab-2026)
4. Learning interview and re-engineering/debugging drills: learn an unfamiliar DSL or system in 30-45 minutes and use it; read and debug unfamiliar code. [LeetCode discuss](https://leetcode.com/discuss/post/8334276/palantir-software-engineer-interview-exp-qa09/)
5. Communication artifacts: 3-5 minute demo video, customer-readable README, case study, design doc; practice presenting and defending a project under rapid follow-up (OpenAI deep dive). [Aced OpenAI](https://www.aced.io/guides/openai-forward-deployed-engineer-interview)
6. Behavioral and values: customer-impact stories, uncertainty stories, "why this company", and an informed view on AI safety for Anthropic; the plan has one week for all of it. [vibeengines Anthropic](https://vibeengines.com/handbook/fde-interview-anthropic)
7. Palantir platform exposure: an AIP/Foundry developer-tier project for Build-to-Apply and to answer "why Palantir". [Palantir Build to Apply](https://jobs.lever.co/palantir/08de0376-68e1-460b-bd4c-42b57f8a0ecc)
8. Application logistics: tailoring resume to projects/impact, referrals, Karat/HackerRank practice environments, confirming loop format with recruiters, and checking graduation-date eligibility and security-clearance/background-check and travel willingness for government tracks. [Palantir Lever posting](https://jobs.lever.co/palantir/e0010393-c300-446f-bf67-fa2ef067f16f)

### Inferences
- Items 1-4 are what get a junior through the loop; the existing technical topics mostly serve the capstone and the deep dive, not the screening rounds.
- Suggest weaving mocks (decomp weekly, a coding block several times a week, one recorded demo per project) through the plan instead of a final week.
- Lower priority and plausible but uncited: stakeholder-management reading, basic security/data-privacy and compliance literacy for enterprise customers, cost/latency estimation, customer-facing status writing and runbooks.

### Gaps
- Relative weighting between rounds at each company is unknown; value ordering is judgment based on how many sources and companies mention each item.
- Prep-site claims may be marketing; verify with recruiters and official candidate-prep pages (Palantir's "Navigating Open-Ended Questions", Databricks PDF, Anthropic candidate AI-use guidance).
