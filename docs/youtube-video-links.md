# Spot-check these FDE plan YouTube picks first

The researchers found candidate English links for most days up to day 98 and for about half of days 99 to 147, plus Telugu links for most technical topic groups, but almost none was verified. They could not open YouTube from the sandbox, and the YouTube summarizer and transcriber connectors hit usage limits. Three links had title and length returned by a tool, 33 more (25 English, 8 Telugu) were confirmed only as public videos, and everything else is a title and URL seen in a web search result. Channel names and lengths are missing for most rows. Best-evidenced anchors are Anthropic's agent and MCP talks, Corey Schafer's OOP and FastAPI playlists, the LangChain RAG series and the Kevin Bai FDE talk. The weakest areas are Claude API how-tos (third-party, Claude 3.5 era), interview prep (coaching funnels), and days 116 to 147, where most topics were never searched. Treat every link as a candidate, not a recommendation.

## Verification: three links with title and length, 33 that only exist

Three links got title and duration from the summarizer before its free quota ended: [D7_ipDqhtwk](https://www.youtube.com/watch?v=D7_ipDqhtwk) (Barry Zhang, "How We Build Effective Agents", 15 min), [kQmXtrmQ5Zg](https://www.youtube.com/watch?v=kQmXtrmQ5Zg) (Mahesh Murag MCP workshop, 104 min) and [s_o8dwzRlu4](https://www.youtube.com/watch?v=s_o8dwzRlu4) (Kubernetes crash course, about 72 min). Channels for these still come from search text or ai.engineer pages.

The `check_video` tool confirmed only that these IDs are public, supported videos, with no title, channel or language returned. English: ZtqBQ68cfJc, 7xTGNNLPyMI, T9aRN5JkmL8, zduSFxRajkE, WMcwoIyK4DA, 8OJC21T2SL4, MJHUVUXBRFE, yj-wSRJwrrc, tmiBae2goJM, E0k9Ppq6yXY, TwSeuobsL7c, js6rgedzjGs, 3icd7_-NF9Y, GL0XhAj5LPE, Xfl50508LZM, FB-MLPhL9Ms, X4dEHRzBLmc, 9-vGxMoUM9Y, 9QebvrrY3KY, TqC1qOfiVcQ, jZOes6Tbm1w, CEvIs9y1uog, Uv0nAf_7tyU, FGftGOzfohc, KwhgfwOSToQ. Telugu: h1WdbfoHeac, XEqTRwT9cW4, CBDD8asa4iQ, ShRMfWRWb_o, tCR99Jq3Mdk, s5HBHuqeA4Y, y8pRLoy7E_A, WJH_jPaNbVg (the Telugu note says seven were checked but marks eight). One researcher cautions that this check may only recognise link format. Two IDs are unverified: [0vphxNt4wyk](https://www.youtube.com/watch?v=0vphxNt4wyk) (day 189, ID taken from an ai.engineer URL) and [IslCQszgr4I](https://www.youtube.com/watch?v=IslCQszgr4I) (title never seen, from a Blind post).

## Best starting picks by phase

Flags: OLD = outdated or old, 3P = third-party or channel unconfirmed, WEAK = weakly matched, MKT = marketing or coaching funnel.

**Weeks 1 to 6 (days 1 to 42).**
- Day 1: [freeCodeCamp 50 Linux commands](https://www.youtube.com/watch?v=ZtqBQ68cfJc), about 5 h, so use chapters only.
- Day 4: [Git and GitHub crash course](https://www.youtube.com/watch?v=RGOj5yH7evk), about 1 h 10 min, about 3 years old (OLD, concepts stable).
- Day 7: [What is a Forward Deployed Engineer?](https://www.youtube.com/watch?v=5G46l8GLaEE), channel not shown (3P).
- Day 8: Corey Schafer [OOP playlist](https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc).
- Days 29 and 30: Corey Schafer [FastAPI playlist](https://www.youtube.com/playlist?list=PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI), 19 videos.
- Day 12: [pytest tutorial](https://www.youtube.com/watch?v=YbpKMIUjvK8), channel not shown (3P).
- Day 25: [Window functions, visually explained](https://www.youtube.com/watch?v=o666k19mZwE), channel not shown (3P).
- Day 2: the [Python beginners playlist](https://www.youtube.com/playlist?list=PLHvgCDEDL_ZfHZZkuU8Duevx4B7cGCVWq) is a third-party copy of Corey Schafer's series (3P).
- Day 32: [OAuth 2.0 and OIDC in plain English](https://www.youtube.com/watch?v=996OiexHze0), probably an older talk (OLD, unconfirmed).

**Weeks 7 to 10 (days 43 to 70).**
- Day 43: [3Blue1Brown, LLMs explained briefly](https://www.youtube.com/watch?v=WMcwoIyK4DA), about 7 min, and Karpathy's [GPT tokenizer](https://www.youtube.com/watch?v=zduSFxRajkE), about 2 h (watch the first 30 to 40 min).
- Day 50: [Anthropic's prompt engineering panel](https://www.youtube.com/watch?v=T9aRN5JkmL8), about 56 min, 2024 (OLD model names).
- Day 57: LangChain [RAG From Scratch playlist](https://www.youtube.com/playlist?list=PLfaIDFEXuae2LXbO1_PKyVJiQ23ZztA0x); watch the first 3 to 5 videos.
- Day 58: Greg Kamradt, [5 levels of text splitting](https://www.youtube.com/watch?v=8OJC21T2SL4), about 1 h, 2023 (OLD, concepts hold).
- Day 60: Pamela Fox, [pgvector for Python developers](https://www.youtube.com/watch?v=MJHUVUXBRFE).
- Day 67: [Contextual retrieval explained](https://www.youtube.com/watch?v=tmiBae2goJM) (3P); the "67% fewer failures" claim came from a social post, so check Anthropic's own post.
- Claude API days 44, 46, 47, 54: [W68VEFHCsLc](https://www.youtube.com/watch?v=W68VEFHCsLc) (Claude 3.5, OLD), [WTcrbHGBhdM](https://www.youtube.com/watch?v=WTcrbHGBhdM) (WEAK), [Fv_j52DDJUE](https://www.youtube.com/watch?v=Fv_j52DDJUE) (2024, hype title), [2HsmNeT8TCg](https://www.youtube.com/watch?v=2HsmNeT8TCg). All are third-party and none is official, so use Anthropic's docs as primary. Day 52's [Pydantic is all you need](https://www.youtube.com/watch?v=yj-wSRJwrrc) uses OpenAI-era examples.

**Weeks 11 to 14 (days 71 to 98).**
- Days 71 and 72: [Barry Zhang, effective agents](https://www.youtube.com/watch?v=D7_ipDqhtwk), 15 min; the five patterns are in Anthropic's written post, not confirmed in the video.
- Day 78: [Mahesh Murag, MCP workshop](https://www.youtube.com/watch?v=kQmXtrmQ5Zg), 104 min; watch only the opening segments.
- Days 80 and 92: [Prompt injection and the lethal trifecta](https://www.youtube.com/watch?v=js6rgedzjGs), channel unknown.
- Days 85 to 87: [Hamel Husain on evals](https://www.youtube.com/watch?v=GL0XhAj5LPE), [Ship Real Agents](https://www.youtube.com/watch?v=Xfl50508LZM), [Judge the Judge](https://www.youtube.com/watch?v=X4dEHRzBLmc) (vendor talk).
- Days 89 and 95: [Trust, but Verify](https://www.youtube.com/watch?v=9-vGxMoUM9Y), date unchecked.
- Day 97: [Claude for Long-Horizon Tasks](https://www.youtube.com/watch?v=9QebvrrY3KY).
- Days 79 and 82 (3P, API drift): [FastMCP tutorial](https://www.youtube.com/watch?v=LwFKMtrGx5s), [LangGraph state, nodes, edges](https://www.youtube.com/watch?v=3icd7_-NF9Y).

**Weeks 15 to 21 (days 99 to 147).**
- Day 117: [Kubernetes crash course](https://www.youtube.com/watch?v=s_o8dwzRlu4), about 72 min, the only fully confirmed pick here.
- Day 99: [Docker beginners playlist](https://www.youtube.com/playlist?list=PLy7NrYWoggjzfAHlUusx2wuDwfCrmJYcs), channel unconfirmed (3P).
- Day 103: [GitHub Actions basics](https://www.youtube.com/watch?v=R8_veQiYBjI), about six years old (OLD).
- Day 104: [build, test and push a Docker image](https://www.youtube.com/watch?v=oAYx4nQlEVg); day 105: [approvals and environments](https://www.youtube.com/watch?v=w_37LDOy4sI); day 106: [AWS IAM in 7 minutes](https://www.youtube.com/watch?v=y8cbKJAo3B4).
- Day 111: [Fargate with ECR and ECS](https://www.youtube.com/watch?v=JzsSjcyN3MI); day 114: [Grafana tutorial](https://www.youtube.com/watch?v=vf5MJLoXUG0).
- Day 127: [freeCodeCamp Terraform](https://www.youtube.com/watch?v=SLB_c_ayRMo), July 2020 (OLD, check syntax in current docs).
- Day 132: [OpenTelemetry with FastAPI](https://www.youtube.com/watch?v=azyVG0T1aVc); day 145: [Matt Pocock's TypeScript crash course](https://www.youtube.com/watch?v=p6dO9u0M7MQ). All of these are search-result only except day 117.

**Weeks 22 to 26 plus interviews (days 148 to 182).**
- Day 174 and the role overview: [Forward Deployed Engineering 101, Kevin Bai](https://www.youtube.com/watch?v=KwhgfwOSToQ), AI Engineer World's Fair 2026; exists-confirmed.
- Day 148: [Rob Fitzpatrick, customer interviews](https://www.youtube.com/watch?v=OBac5a8rDbY), about 20 min, and the [Y Combinator talk on talking to users](https://www.youtube.com/watch?v=MT4Ig2uqjTc).
- Day 149: [Michael Keeling on ADRs](https://www.youtube.com/watch?v=-JqraBhrrjI).
- Days 152 and 166: [RAG evaluation with RAGAS](https://www.youtube.com/watch?v=7_LTU0LA374).
- Day 161: [OWASP LLM01 prompt injection](https://www.youtube.com/watch?v=yTUaOiCaHLY); day 167: [blameless postmortems](https://www.youtube.com/watch?v=Wv4loyVa048); day 173: [presenting to non-technical audiences](https://www.youtube.com/watch?v=7HQrHv2ro9M).
- Day 181: [FDE mock interview](https://www.youtube.com/watch?v=glg3wx4jtLU).
- Flagged: [Palantir FDE interview guide](https://www.youtube.com/watch?v=NYPP6kFuL8U) and [STAR method](https://www.youtube.com/watch?v=sduvSv-yFFQ) read as coaching marketing (MKT). [Hello Interview's Bitly design](https://www.youtube.com/watch?v=iUU4O1sWtJA) comes from a vendor with paid content (MKT). The [product demo video](https://www.youtube.com/watch?v=ppQox2EMXkA) genre is full of tool ads (MKT). The [2020 salary negotiation video](https://www.youtube.com/watch?v=vGZaeJpO8-c) is OLD. The [cold-outreach video](https://www.youtube.com/watch?v=4Amf5FsnvOQ) makes an unsourced "0.1% vs 30-50%" claim, so do not repeat it.

**Bonus week (days 183 to 189).**
- Day 183: [Claude Agent SDK workshop, Thariq Shihipar](https://www.youtube.com/watch?v=TqC1qOfiVcQ), about 2 h per an unconfirmed site; watch the first 40 to 60 min.
- Day 184: [Don't Build Agents, Build Skills](https://www.youtube.com/watch?v=CEvIs9y1uog); the channel is AI Engineer or Anthropic, unresolved.
- Day 188: Anthropic's Managed Agents series, [part 1](https://www.youtube.com/watch?v=Uv0nAf_7tyU) and [part 2](https://www.youtube.com/watch?v=FGftGOzfohc); new and reportedly in beta, so check the docs.
- Day 189: [Don't Ship Skills Without Evals](https://www.youtube.com/watch?v=0vphxNt4wyk), unverified ID. Anthropic computer-use demos found are Claude 3.5 Sonnet era (OLD).

## Telugu: strong channels, unconfirmed audio

Telugu audio was inferred from titles and search text only. No Telugu video was transcribed or watched, and subscriber counts, dates and lengths were not visible. Treat Telugu videos as concept primers beside English primary sources.

**Channels that recur.**
- Vamsi Bhavani ([channel](https://www.youtube.com/VamsiBhavani)): [Python full course](https://www.youtube.com/watch?v=Pmsq7h_9XN4) (about 4 to 5 years old, OLD), [SQL, about 3.5 h](https://www.youtube.com/watch?v=XEqTRwT9cW4), [DSA, about 4 h](https://www.youtube.com/watch?v=WJH_jPaNbVg), [AI agents](https://www.youtube.com/watch?v=5HYnlA8c8LA), [prompt engineering live](https://www.youtube.com/watch?v=cdsq_dcsE0c).
- PythonLife ([channel](https://www.youtube.com/@PythonLifetelugu)): [Python full course](https://www.youtube.com/watch?v=h1WdbfoHeac), about 2.7M views; the channel also sells a paid course (MKT).
- Telugu DevOps Guru / TechWorld with Murali ([playlists](https://www.youtube.com/c/TechWorldwithMurali/playlists)): [AWS, 30+ h](https://www.youtube.com/playlist?list=PLuJTeEt6HH9frH1AC8kqfEvWvAeIsnTD0), [Terraform, 12+ h](https://www.youtube.com/playlist?list=PLuJTeEt6HH9fvaABkfxZgTXzr6tm-G46M), [Helm](https://www.youtube.com/watch?v=a_ublU79ru4). Sells courses (MKT).
- Others: [FreeCodes In Telugu](https://www.youtube.com/@FreeCodesInTelugu) (GitHub Actions lead, no video URL seen), [CodeWithKG](https://www.youtube.com/@codewithkg), [TechBuddy Prasanth](https://www.youtube.com/@techbuddyprasanth), [Job Finder Telugu](https://www.youtube.com/@Jobfindertelugu).

**Individual videos by topic.** Docker: [5 h course](https://www.youtube.com/watch?v=s5HBHuqeA4Y). Kubernetes: [5.5 h course](https://www.youtube.com/watch?v=y8pRLoy7E_A). Claude Code (day 183): [Aviz Academy](https://www.youtube.com/watch?v=CBDD8asa4iQ), none confirmed to cover the Agent SDK. LangChain: [LangChain explained](https://www.youtube.com/watch?v=ShRMfWRWb_o). MCP: [MCP full course](https://www.youtube.com/watch?v=tCR99Jq3Mdk); build and security depth unverified. RAG: [RAG in Telugu](https://www.youtube.com/watch?v=e_vyfzNtyIM) and [Nerchuko episode 11](https://www.youtube.com/watch?v=A72q7c3jPpE). FastAPI: [playlist](https://www.youtube.com/playlist?list=PLfXWSguRXGuX3sEpyfb-A3JkBGnrYLfgQ). Git: [8fjPpAQX_r4](https://www.youtube.com/watch?v=8fjPpAQX_r4). The [8-hour agents course](https://www.youtube.com/watch?v=kvOMVpqFExo) is n8n and no-code focused, and its title says "(2027)" (WEAK).

**Telugu gaps.** None found for the Anthropic API (days 44 to 48, 54, 55), HTTP, auth and webhooks (15 to 17, 31 to 33), embeddings and pgvector (59 to 62, 66), GitHub Actions (103 to 105), soft skills (7, 14, 21, 28, 70, 84, 98) or standalone TypeScript (145). Days 85 to 96, 134 to 139 and 184 to 189 were not searched in Telugu, so the honest claim is "none found", not "none exist".

## Coverage gaps by day

"Not searched" means the search budget ran out, not that nothing exists.

- Days 1 to 42: no match for 14, 28, 35, 42 (review and soft-skill days, not searched). Thin: 13 (reading unfamiliar code), 31 (API keys), 33 (deduplication), 38 (pytest-cov), 40 (NoSQL), 41 (security and privacy awareness).
- Days 43 to 70: none for 53 (prompt versioning), 65 (citations) or the review and project days 48, 49, 56, 63, 69, 70. No official Anthropic video on the first call, streaming, tool loop or model choice.
- Days 71 to 98: none found for 74 (planning), 81 (framework choice), 94 (PII and governance). Project and review days 76, 77, 84, 90, 91, 98 need no new video.
- Days 99 to 147: not searched: 116, 118, 120 to 126, 129 to 131, 134 to 139, 141 to 144, 146, 147. Partial: 102 (tags and registries), 110 (CDN, DNS), 113 (Python structured logging), 115 (Sentry), 128 (modules unconfirmed), 132 (Pulumi, CDK).
- Days 148 to 182: none for 171 (case study), 172 (repo polish), 182 (self-assessment); weak for 176 (spec-based coding), 158 (UI), 157 (memory, routing), 162 (reliability), 164 (VPC), 165, 174 (FDE first 90 days).
- Days 183 to 189: none found for 186 (budgets, refusals, model lifecycle); 185 (server tools, citations), 187 (compliance, spend) and 189 (MCP connector, text-to-SQL) are largely uncovered.

## How to use these links

Open each link and confirm title, channel, length and upload date before relying on it, starting with every row marked "not shown". For anything API-shaped (Claude models, streaming, tool use, LangGraph, FastMCP, Managed Agents, Terraform syntax), use official docs as the source of truth and treat videos as concept explainers, since several are 2020 to 2024 or Claude 3.5 era. Long videos (Linux 5 h, Karpathy 2 h to 3.5 h, MCP 104 min, Telugu courses of 5 h or more) need chapter-level use to fit 80 to 110 minute lessons. The 189-day plan is best served by a second pass with working YouTube access that fills the "not searched" days first.
