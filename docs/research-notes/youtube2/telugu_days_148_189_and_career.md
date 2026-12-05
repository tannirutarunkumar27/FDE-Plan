# Telugu YouTube videos for plan days 148-189 and career/interview topics

Method and limits (read first):
- About 28 WebSearch queries restricted to youtube.com. Every URL below was copied exactly from a search result; no ID was guessed.
- The search tool does not expose channel, length or upload year for most results, so those columns say "not shown". Channels marked "(per summary)" came from the search tool's text description, not the YouTube page. Language is inferred from "Telugu"/"తెలుగు" in the title or the search summary; no video was transcribed, so nothing is "tool-confirmed".
- Verified how: "exists (check_video)" = Video_Transcriber check_video returned "Supported" (public and transcribable; it returns no title or language). "search-result" = title and URL seen in a search result only. The Video Summarizer was not used (it hit its free-plan limit in the earlier session).
- Videos already listed in the earlier notes (telugu_videos.md) are not repeated: CBDD8asa4iQ, AzRRFBsb-XI, 1nvNVddmghg, _ELblPahzrk, DFR_2G-1YXY, tCR99Jq3Mdk, ShRMfWRWb_o, UZzqspfNh9Q, JUp864DLvss, v2f9FlVssAY, f7tB6pMOzPE, pY-wW7evxOg, jwYTL5zZnx4, the Spoken English Through Telugu playlist PLdcD4UcEaOgLvWS3OrNqARZ1K-0eVL1sx. Those remain the best matches for Claude Code, MCP, system design, resume and spoken English.
- No personal information about the user is included.

## Plan days 148-189: Telugu coverage by topic

### Takeaway
Telugu coverage is thin for days 148-189. Only three areas have any Telugu video: Claude Code (day 183 and nearby), RAG document loading (day 151), and requirements gathering (via one Telugu business-analyst channel, day 148). Everything else (ADRs, hybrid retrieval, evals, MCP building, approval gates, tracing, security, deployment, air-gapped, Terraform beyond the earlier notes, dashboards, Agent SDK, agent evals, long-running agents) returned only English results. Say "none found", not "none exist".

### Cited Findings
Table (9 columns). Rows with "none found" in the URL column are explicit gaps; the second line of the video title cell notes what was seen instead.

| topic group | plan days | URL | video or playlist title | channel | language | length | year | verified how |
|---|---|---|---|---|---|---|---|---|
| Customer discovery and requirements gathering | 148 | https://www.youtube.com/channel/UC80jpLJc6Pax53q8AZCcMAA | BA Mastery Academy (channel; described as Telugu-friendly Business Analyst training: requirements gathering and documentation, BRD/FRD, user stories) | BA Mastery Academy (alt URL https://www.youtube.com/c/TeluguTechSteps) | Telugu-friendly (per search summary; not in title) | channel, no single video | not shown | search-result; no individual video URL seen |
| Customer discovery interviews, discovery call | 148 | none found | Only English requirements-gathering interview videos surfaced | - | - | - | - | gap |
| Architecture decision records, design docs | 149 | none found | Only English/Portuguese/Polish ADR videos; for system design see earlier notes (UZzqspfNh9Q, JUp864DLvss) | - | - | - | - | gap |
| System design (supplement for 149) | 149 | https://www.youtube.com/watch?v=V8E_5gkhxqw | System Design Basics \|\| Important Interview Questions | not shown | unconfirmed (search summary did not say Telugu; appeared in the Telugu query) | not shown | not shown | search-result, language unverified |
| Data ingestion (document loaders, chunking) | 151 | https://www.youtube.com/watch?v=78a8l0TJ9lA | 2. RAG Document Loaders Explained in Simple Telugu (LangChain; PDF, Word, CSV, JSON, websites per summary) | not shown | Telugu (title) | not shown | not shown | search-result |
| Hybrid retrieval (BM25 + vectors, rerank) | 152 | none found | Only English hybrid-search videos | - | - | - | - | gap |
| Evaluation planning, RAG eval, RAGAS | 150, 152, 153, 159, 166 | none found | Only English RAGAS / LLM-as-judge / agent-eval videos | - | - | - | - | gap |
| Building MCP tools / MCP server | 155 | none found | New search returned English only; the earlier-found "MCP Full Course in Telugu" (tCR99Jq3Mdk) is the only Telugu lead, depth on building servers unverified | - | - | - | - | gap |
| Agent approval gates, human-in-the-loop | 156 | none found | Only English LangGraph HITL videos; earlier Telugu LangGraph video huAyN6TOz38 is general | - | - | - | - | gap |
| Tracing and observability for LLM apps | 157, 162 | none found | Only English LangSmith videos | - | - | - | - | gap |
| Security hardening, prompt injection, OWASP | 161 | none found | Only English OWASP LLM01 videos | - | - | - | - | gap |
| Deployment to cloud (FastAPI on AWS EC2) | 163 | none found for FastAPI-on-EC2 specifically | English only; use earlier AWS and Terraform Telugu items (Telugu DevOps Guru playlists) | - | - | - | - | gap |
| Private / air-gapped deployment, local LLM (Ollama) | 164 | none found | Only English Ollama offline videos | - | - | - | - | gap |
| Dashboards (Grafana, Prometheus) | 162, 165, 167 | none found | Only English/German/French Grafana results | - | - | - | - | gap |
| Case study, demo video, README, portfolio | 170-173 | https://www.youtube.com/watch?v=weubFTizgr8 | GitHub Complete Guide in Telugu (2025); summary: "Learn GitHub in Telugu from ZERO to JOB-READY" with profile README | not shown | Telugu (title/summary) | not shown | 2025 | exists (check_video) |
| Portfolio website | 172, 179 | none found with a verifiable URL | The search summary mentioned a Telugu "portfolio site with AI" video, but no URL for it was returned | - | - | - | - | gap |
| Claude Code (agents, skills, subagents) | 183, 184 | https://www.youtube.com/watch?v=HnNAUfDakpc | Claude Code Telugu Tutorial (summary quotes "Claude Code Telugu Introduction \| Complete AI Agent Setup") | Code Craft Telugu (per summary) | Telugu (title) | not shown | not shown | exists (check_video) |
| Claude Code series | 183, 184 | https://www.youtube.com/watch?v=3Rh9hw0hQHk | Mastering Claude Code Video series | Aviz Academy / Avinash Reddy Thipparthi (per summary) | Telugu (per summary) | not shown | not shown | search-result; subagent and skills coverage not confirmed |
| Claude Agent SDK | 183, 188 | none found | Only English Agent SDK videos (for example Anthropic workshop https://www.youtube.com/watch?v=TqC1qOfiVcQ, English) | - | English | - | - | gap |
| Agent skills, tool search, server tools, citations, context management | 184, 185 | none found | Only the general Claude Code Telugu courses above | - | - | - | - | gap |
| Budgets, refusals, compliance, spend governance | 186, 187 | none found | Not searched separately; no hint of Telugu content in any result | - | - | - | - | gap (not specifically searched) |
| Agent evals, long-running agents, managed agents | 188 | none found | Only English agent-eval videos | - | - | - | - | gap |
| MCP connector, computer use, text-to-SQL agents | 189 | none found | Not searched separately; no Telugu hits in related searches | - | - | - | - | gap (not specifically searched) |

### Inferences
- For days 184-189, the Telugu Claude Code courses (earlier notes plus HnNAUfDakpc and 3Rh9hw0hQHk) are a primer only. Use English Anthropic docs for the Agent SDK, skills, evals and long-running agents.
- Telugu material in this range is concept-level (RAG loaders, GitHub, Claude Code). Build-level content (MCP servers, tracing, evals, Terraform for a client VPC) is English-only in what I found.

### Gaps
- Channel names, lengths and upload years were not visible for most results.
- Days 186, 187 and 189 and some sub-topics were not searched individually, to stay in the search budget.

## Career and interview topics

### Takeaway
Telugu coverage is good for resume writing, "tell me about yourself", HR round, LinkedIn, GitHub, off-campus job updates, and spoken English for interviews. It is absent for the Forward Deployed Engineer role, Palantir interviews, STAR/behavioral rounds as such, jobs abroad for freshers, and explaining technical work to non-technical people (only English found).

### Cited Findings
(plan days column is "career" for every row)

| topic group | plan days | URL | video or playlist title | channel | language | length | year | verified how |
|---|---|---|---|---|---|---|---|---|
| What a Forward Deployed Engineer does | career | none found | English videos only (for example https://www.youtube.com/watch?v=eVYX9BmJ4V0 "What is a Forward Deployed Engineer? The Hottest AI Job (Full Roadmap)"). One FDE course playlist https://www.youtube.com/playlist?list=PLWSlr9idVBc0 ("Forward Deployed Engineer Full Course \|\| GENAI Full Course"; a demo series by an instructor "Veerababu" at 9 PM IST was mentioned, Telugu not confirmed) | - | English / unknown | - | - | gap |
| Palantir interview | career | none found | English only (for example https://www.youtube.com/watch?v=qCX9pI49qIs "Palantir Deployment Strategist Interview: Full Process & Tips") | - | English | - | - | gap |
| System design interview basics in Telugu | career | https://www.youtube.com/playlist?list=PLJq-63ZRPdBt423WbyAD1YZO0Ljo1pzvY | System Design Interview Basics (playlist; Telugu not confirmed in the result text) | not shown | unconfirmed | playlist | not shown | search-result, language unverified; stronger Telugu items are UZzqspfNh9Q and JUp864DLvss in earlier notes |
| Behavioral interview / STAR in Telugu | career | none found | Only English STAR-method videos | - | English | - | - | gap |
| HR round questions in Telugu | career | https://www.youtube.com/watch?v=pFYG9b5FJH8 | HR ROUND INTERVIEW QUESTION AND ANSWERS FOR FRESHERS IN TELUGU | not shown | Telugu (title) | not shown | not shown | exists (check_video) |
| Tell me about yourself (Telugu) | career | https://www.youtube.com/watch?v=XPBM2F1v-ME | Tell Me About Yourself or Self Introduction in an Interview in Telugu \|\| Learn English With Rajesh | Learn English With Rajesh | Telugu (title) | not shown | not shown | search-result |
| Tell me about yourself (Telugu) | career | https://www.youtube.com/watch?v=dMTxaWrX_50 | Tell Me About Yourself - Self Introduction for Interviews in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Resume writing for freshers in Telugu | career | https://www.youtube.com/watch?v=yWHFDbwQQDo | How to Create a Resume from Scratch in Telugu (Google Docs per summary) | not shown | Telugu (title) | not shown | not shown | search-result |
| Resume writing for freshers in Telugu | career | https://www.youtube.com/watch?v=9FxGpAZ-phI | How to Write a Resume Explained in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Resume writing in Telugu | career | https://www.youtube.com/watch?v=3rrYHn286Rw | How to write a Job Resume explained in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Resume sections in Telugu | career | https://www.youtube.com/watch?v=PJB2Gr-gLeY | Elements in a Resume Explained in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Naukri profile for freshers | career | https://www.youtube.com/watch?v=Jxf0gim-1Ho | How to Create Naukri Profile for Freshers in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| LinkedIn profile | career | https://www.youtube.com/watch?v=fWRlg0KEyDM | Linkedin Masterclass in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| LinkedIn profile | career | https://www.youtube.com/watch?v=-Oa2814AlvY | Linkedin profile for students and freshers in telugu | NeoExplore (per summary) | Telugu (title) | not shown | not shown | search-result |
| GitHub portfolio | career | https://www.youtube.com/watch?v=weubFTizgr8 | GitHub Complete Guide in Telugu (2025) (zero to job-ready, profile README) | not shown | Telugu | not shown | 2025 | exists (check_video) |
| Off-campus placements and fresher job search (India) | career | https://www.youtube.com/watch?v=YvEq_zuByEo | Off campus placement in telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Fresher job search (India) | career | https://www.youtube.com/watch?v=X7Nf2stMRwY | 2 websites to get Fresher software Engineer Jobs in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Fresher job search (India) | career | https://www.youtube.com/watch?v=wBLmogjKGS0 | Best IT Domains for Freshers in 2026/2027 in Telugu (creator claims ML and GenAI have most openings; single-video claim) | not shown | Telugu (title) | not shown | 2026 to 2027 (title) | search-result |
| Fresher job search (India) | career | https://www.youtube.com/@freejobsinformation | Free Jobs Information (channel; Telugu fresher/software job updates per summary) | Free Jobs Information | Telugu (per summary) | channel | not shown | search-result; individual job-update videos expire quickly |
| Jobs abroad for freshers | career | none found in Telugu | English results only (Germany and Canada experience videos, for example https://www.youtube.com/watch?v=caJ7BTLlzcw "IT Jobs In Germany 2025 (Real Experience)"; one Tamil-language video seen, not Telugu) | - | English | - | - | gap |
| Spoken English for interviews (Telugu medium) | career | https://www.youtube.com/watch?v=ZoX-DDT-PC0 | Conversation for job interview in Telugu | not shown | Telugu (title) | not shown | not shown | search-result |
| Spoken English for interviews (Telugu medium) | career | https://www.youtube.com/watch?v=ZqSHaUgy0zI | Conversation in Interview - Spoken English through Telugu | TeluguPebbles series (per summary) | Telugu | not shown | not shown | search-result |
| Spoken English (Telugu medium) | career | https://www.youtube.com/playlist?list=PLIdG63kGP7iOYFTzu5XLMGGR29um4JsUd | Spoken English Classes In Telugu | not shown | Telugu | playlist | not shown | search-result |
| Explain technical work to non-technical people | career | none found in Telugu | English only (for example https://www.youtube.com/watch?v=6Fx2dDs4qdU "How to Explain Technical Concepts to Non-Technical Stakeholders") | - | English | - | - | gap |

### Inferences
- For Telugu-medium interview prep, combine one resume video, one "tell me about yourself" video, the HR round video, and the Spoken English interview conversation video, and use English videos for STAR, Palantir and FDE-specific preparation.
- Job-update channels go stale quickly; use official career pages.

### Gaps
- FDE role, Palantir interview, STAR behavioral round, jobs abroad, and explaining technical work to non-technical people: no Telugu videos surfaced in one precise query each. A Telugu-script resume query returned unrelated results, so the transliterated English query was the productive form.
- Quality, accuracy and upload year of every career video are unverified; many creators appeared several years old.
