# Telugu YouTube videos for plan days 80 to 143 (second pass)

Method and limits (read first):
- 30 WebSearch queries (YouTube-restricted where useful). Every URL below was copied exactly from a search result or from the earlier notes' style of listing. No ID was guessed.
- Search results rarely show channel, length or upload date, so those columns say "not shown" where they were not visible. "Language" is inferred from "Telugu"/"తెలుగు" in the title or from the search tool's text summary (stated per row).
- Verification: "exists (check_video)" means the Video_Transcriber check_video tool returned "Supported ... public" for the ID. It did not return a title, channel or language. "search-result" means title/URL seen in a search result only. No row is "tool-confirmed" (no transcript or summary was fetched, to keep within budget).
- Videos already listed in the earlier notes (telugu_videos.md) are not repeated, except where noted.
- No personal information about the user is included.

## Key question 1: Which Telugu videos cover plan days 80 to 143 where coverage was missing?

### Takeaway
Telugu coverage is real only for the data and infrastructure end: pandas (120), Airflow (125), AWS VPC and networking (109, 136), Prometheus and Grafana on Kubernetes (113, 114), and a GitHub Actions series on the FreeCodes In Telugu channel (104, 105; channel URL only). A Telugu paid course (VLR Training) claims to cover guardrails, prompt injection and observability for agents (88 to 93, 96), but its individual videos were not found. For MCP clients, evals and LLM-as-judge, Langfuse, caching and context engineering, ECS/Fargate/App Runner/Cloud Run, blue/green and canary, TLS/HTTPS, dbt, SSO, SOC 2/ISO 27001, Ollama, OCR and fine-tuning: none found.

### Cited Findings

| Topic group | Plan days | URL | Video or playlist title | Channel | Language | Length | Year | Verified how |
|---|---|---|---|---|---|---|---|---|
| Pandas | 120 | https://www.youtube.com/watch?v=brgzTJwHIKI | PYTHON PANDAS TUTORIAL IN TELUGU (తెలుగు లో) \|\| COMPLETE PANDAS TUTORIALS IN TELUGU \|\| DATA SCIENCE | not shown | Telugu (title) | not shown | not shown | exists (check_video) |
| Airflow orchestration | 125 | https://www.youtube.com/watch?v=9swyGVpXAwE | Apache Airflow Tutorial for Data Engineers | not shown (description promotes a paid course at regularpython.com) | Telugu (per search summary of the description; title is English) | not shown | not shown (search label said about 447 days old at search time) | exists (check_video) |
| Prometheus, Grafana monitoring | 113, 114 | https://www.youtube.com/watch?v=wEm7t9AXNeo | Devops End2End real time Project with Kubernetes \|\| kubernetes monitoring with Grafana & Prometheus | not shown | Telugu (per search summary: "explained exclusively in Telugu"; not in title) | not shown | not shown (summary says about 2 to 4 years old) | exists (check_video) |
| Prometheus, Grafana monitoring | 113, 114 | https://m.youtube.com/watch?pp=ygUScHJvamVjdCBwcm9tZXRoZXVz&v=EeiYpnBHnhY | DAY-42 (Kubernetes cluster monitoring with Prometheus and Grafana, per search summary) | not shown | Telugu uncertain (search summary grouped it with Telugu results; title has no language word) | not shown | not shown | search-result (weak language evidence) |
| VPC and networking | 109, 136 | https://www.youtube.com/watch?v=cyy2ok-00qs | AWS Basic Project 1 \|\| VPC + EC2 Hands On \|\| VPC \|\| Subnets \|\| IGW \|\| SG \|\| EC2 \|\| In Telugu | not shown | Telugu (title) | not shown | not shown | exists (check_video) |
| VPC and networking | 109, 136 | https://www.youtube.com/watch?v=HzwSb4xqnOQ | AWS beginners guide -1 in telugu VPC, Subnets,NAT and Internet Gateway, SG ,Route table#aws#devops | not shown | Telugu (title) | not shown | not shown | search-result |
| GitHub Actions CI/CD for Docker and deploys | 104, 105 | https://www.youtube.com/@FreeCodesInTelugu | FreeCodes In Telugu channel: GitHub Actions series (search text lists "GitHub Actions Full Course \| YAML Fundamentals & Workflow Syntax \| CI/CD Session 02", Parts 4 to 6, matrix and secrets, CI with tests, Trivy/Gitleaks/Bandit, Docker with AWS ECR/ECS, Part 7 self-hosted runners and CodeQL) | FreeCodes In Telugu | Telugu (channel name; videos described as Telugu) | series; a "7 h DevSecOps course" per earlier notes | not shown | search-result (channel URL only; no individual video URL was returned, so the specific video IDs are unverified) |
| Agent security, guardrails, prompt injection, HITL, observability | 88 to 93, 96 | https://www.youtube.com/user/VLRTraining | VLR Training channel: course "Agentic AI with LangGraph, MCP & AWS, Production Focused in Telugu" (chapters per search text: Observability and Guardrails, Security and Prompt Injection, tool poisoning, human-in-the-loop) | VLR Training | Telugu (per search summary of course title) | not shown | not shown | search-result (channel URL only; paid-training promotion; individual videos not seen) |
| MCP clients and hosts | 80 | none found (earlier notes already list "MCP Full Course in Telugu", https://www.youtube.com/watch?v=tCR99Jq3Mdk, use that for days 78 to 80) | none found | - | - | - | - | gap |
| LLM evals and LLM-as-judge | 85 to 87 | none found | none found | - | - | - | - | gap (only English videos and Telugu-language research papers on LLM judges) |
| Tracing and LLM observability (Langfuse) | 88, 115 | none found | none found | - | - | - | - | gap |
| Cost control, caching, context engineering | 95 to 97 | none found | none found | - | - | - | - | gap |
| Prompt injection, guardrails (individual videos) | 92, 93 | none found (see VLR Training row above for a course-level lead only) | none found | - | - | - | - | gap |
| AWS ECS/Fargate, App Runner, Cloud Run | 111, 112 | none found (the earlier notes list a 30+ hour Telugu DevOps Guru AWS playlist, https://www.youtube.com/playlist?list=PLuJTeEt6HH9frH1AC8kqfEvWvAeIsnTD0, which may include ECS; contents not checked) | none found | - | - | - | - | gap |
| TLS and HTTPS, Nginx SSL | 116 | none found | none found | - | - | - | - | gap |
| dbt | 126 | none found | none found | - | - | - | - | gap |
| Scaling and cost control (cloud) | 129 | none found | none found | - | - | - | - | gap (not searched separately; no Telugu result surfaced in any cloud search) |
| Blue/green and canary releases | 130 | none found | none found | - | - | - | - | gap |
| Identity and SSO | 134 | none found | none found | - | - | - | - | gap |
| Compliance vocabulary (SOC 2, ISO 27001) | 135 | none found | none found | - | - | - | - | gap |
| Data residency, on-prem and air-gapped deployment | 137, 138 | none found (not searched separately) | none found | - | - | - | - | gap |
| Self-hosted LLMs with Ollama | 139 | none found | none found | - | - | - | - | gap |
| Production agent ops, multimodal and document AI (OCR), fine-tuning | 141 to 143 | none found | none found | - | - | - | - | gap (the OCR search surfaced only a short claiming Mistral OCR reads Telugu documents; that is about OCR language support, not a Telugu-narrated video) |

### Inferences
- The FreeCodes In Telugu channel and the VLR Training course are the only leads for the CI/CD and agent-security days. Both need a manual look on the channel page to pick specific videos, because the search tool returned only channel URLs.
- For days 113 and 114 the Kubernetes-focused Prometheus/Grafana project video is acceptable as a Telugu primer, but its age (about 2 to 4 years per the search summary) means UI and Helm chart versions may differ.
- Telugu-narrated videos on the LLM-specific days (85 to 97, 141 to 143) probably do not exist as standalone items, or are not indexed by this search tool. This is an inference from repeated empty searches, not proof.

### Gaps
- Channel names, durations and upload years were not shown for most rows.
- The language of the Airflow video (title in English), the Prometheus/Grafana project video (title in English) and the DAY-42 video rests on the search tool's text summary, not on audio or transcript. I did not transcribe any video.
- Telugu-language material exists for Telugu LLM models (for example Telugu-LLM-Labs and abhinand Telugu-Llama models on Hugging Face, which can be run with Ollama), but these are model pages, not Telugu-narrated videos, so they are not in the table. Source: [Hugging Face Telugu-Llama2-7B-v0-Instruct](https://huggingface.co/Telugu-LLM-Labs/Telugu-Llama2-7B-v0-Instruct).
- A GitHub Actions "Part 1" video was seen (https://www.youtube.com/watch?v=FbV57lDXEbY, "GitHub Actions Part 1 — CI/CD, YAML, Triggers & Runners") but nothing in the result showed it was Telugu, so it is excluded.
