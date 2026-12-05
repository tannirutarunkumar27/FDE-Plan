# Cloud, Deployment & Data pillar — Junior AI FDE learning roadmap

> Scope note: An FDE (Forward Deployed Engineer) at an AI company embeds with enterprise clients to build and deploy AI/agent solutions inside the client's own environment. The bar for a *junior* FDE is **broad working knowledge that gets an AI app safely running in a client cloud/VPC**, not deep specialization. Every topic below carries an importance level (Critical / High / Medium / Nice-to-have), a one-line "why it matters for an FDE," and is ordered basics → advanced. A flagship capstone and a feature→topic map appear in the final section.
>
> Importance legend (junior FDE): **Critical** = you will use it in week one on almost every deployment; **High** = needed on most engagements; **Medium** = needed on some engagements or when a project scales; **Nice-to-have** = awareness-level, specialize later.

## What cloud/DevOps/data skills FDE job postings actually require

### Takeaway
FDE postings consistently pair a customer-facing bar with a hands-on cloud/DevOps/data stack: containers + Kubernetes, one major cloud (AWS most common), IaC (Terraform), CI/CD (GitHub Actions/GitLab), observability (Prometheus/Grafana/Datadog), scripting (Python/Bash), and increasingly enterprise security/compliance (SOC 2, HIPAA, government accreditation). The "deploy into the client's environment" nature of the role is what makes security, VPC/on-prem, and data integration disproportionately important versus a generic DevOps role.

### Cited Findings
- FDE/"Forward Deployed DevOps" postings list, as recurring tooling: **Terraform, Pulumi, CDK (IaC); Kubernetes and containers; GitHub Actions and GitLab (CI/CD); Prometheus, Grafana, Datadog (monitoring); and scripting in Python, Go, Bash/Shell** — [Dice/Indeed/BuiltIn/Workable FDE postings, via search](https://builtin.com/job/forward-deployed-devops-engineer/7107285)
- One AWS-focused FDE posting asks for mastery across **IAM, VPC, EC2, ECS/EKS, Lambda, S3, RDS, DynamoDB, CloudFront, Route 53** — [FDE postings, via search](https://www.dice.com/job-detail/4d05b0df-6085-4cb0-adcc-f2df7cb2ab4d)
- Security/compliance appears explicitly: some roles want **SOC 2, ISO 27001, or HIPAA** experience, or government accreditation processes (**RMF, NIST 800-53, STIGs**) — [FDE postings, via search](https://builtin.com/job/forward-deployed-devops-engineer/7107285)
- Core FDE duties described include "managing infrastructure rollouts, customizing Kubernetes-based applications, building automation pipelines, and ensuring performance and observability across environments," plus "designing/operating CI/CD pipelines and outage response for field-embedded teams" — [FDE postings, via search](https://jobs.workable.com/jobs/022674ed-9317-4dd1-b78b-fcef0d97450c.md)
- Nearly every posting pairs the technical bar with **client work: discovery workshops, requirements gathering, communicating with non-technical stakeholders** — [FDE postings, via search](https://www.dice.com/job-detail/4d05b0df-6085-4cb0-adcc-f2df7cb2ab4d)
- Palantir's FDE roles emphasize **problem-solving, independent decision-making with minimal supervision, and written/verbal communication** over a fixed stack; entry-level listings ask for **foundational SQL and Python**; AI variant centers on deploying AI agents in a platform (AIP Agent Studio) — [Palantir FDE postings, via search](https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37)
- Salary samples for senior FDE/DevOps hybrid roles run ~$150K–$250K; seniority ranges widely (some ask 7+ years), so junior entry points exist but expect to grow into the full stack — [FDE postings, via search](https://builtin.com/job/forward-deployed-devops-engineer/7107285)

### Inferences
- The junior-FDE priority order implied by postings: (1) containers + one cloud, (2) CI/CD + scripting, (3) connecting to client data, (4) observability, (5) security/compliance awareness, (6) IaC. Kubernetes is expected but mostly at a "deploy/operate existing manifests" level for juniors, not cluster administration.
- Because FDEs deploy into *client-owned* environments, security/compliance and data-integration skills are weighted far more than in a generic SaaS DevOps role — they are the differentiator of the FDE job.

### Gaps
- Job-board detail pages (workable, lever) were not directly fetchable from this session (hosts outside allowed network domains: `jobs.workable.com` and `jobs.lever.co` must be allowed in network settings to retrieve verbatim requirement lists). Findings above come from aggregated search summaries of those postings, which are a representative sample, not an exhaustive standard.

## Containers: Docker, registries, Kubernetes basics (how much does a junior FDE need?)

### Takeaway
Docker is **Critical and the first thing to learn** — it is the universal packaging unit for AI/agent services and the thing you'll hand a client. Kubernetes is **High but shallow for juniors**: understand the object model and be able to deploy/operate manifests, because many enterprise clients run EKS/GKE/AKS or OpenShift — but cluster administration is a later specialization.

### Cited Findings
- Docker is "by far the most popular container technology today"; the junior skill set is "how to run containers, Docker Networking, Volumes, Dockerfiles, and run multiple containers with Docker-Compose" — [DevOps Roadmap (milanm), via search](https://github.com/milanm/DevOps-Roadmap)
- Kubernetes basic components a learner should know: "Master Node, Worker Node, Pod, ReplicaSet, Deployment, Service, Ingress, ConfigMap, Secret, PersistentVolume, PersistentVolumeClaim, StatefulSet, DaemonSet, Job and CronJob"; tooling: kubectl and Helm — [DevOps Roadmap repos, via search](https://github.com/milanm/DevOps-Roadmap)
- Docker maintains an official CI guide using Docker's GitHub Actions to build an image and push it to Docker Hub (a container registry) — [Docker docs: Introduction to GitHub Actions with Docker](https://docs.docker.com/guides/gha.md)
- Running Kubernetes for AI inference "typically requires a dedicated team with DevOps expertise"; managed Kubernetes "becomes more attractive as AI systems move from experiments to production" — [serverless-vs-kubernetes analyses, via search](https://latitude.so/blog/serverless-vs-kubernetes-llm-deployment)

### Inferences — curriculum ordering & importance
1. **Docker images & Dockerfiles** — **Critical** — *Why for FDE: it's the portable artifact you ship to a client so "it runs the same on their infra as yours."* Learn: layers, base images, multi-stage builds, `.dockerignore`, slim/distroless images, non-root user, pinning versions, building a Python/FastAPI AI service image.
2. **Docker run/networking/volumes/env** — **Critical** — *Why: you'll debug "works on my machine" failures inside client environments.* Learn: port mapping, bind vs named volumes, env var injection, `docker logs/exec`.
3. **docker-compose** — **Critical** — *Why: fastest way to stand up an AI app + vector DB + Postgres + reverse proxy for a demo or a small on-prem install.* Learn: multi-service stacks, depends_on, healthchecks, `.env` files.
4. **Container registries** — **High** — *Why: clients pull your images from a registry (Docker Hub, GHCR, AWS ECR, GCP Artifact Registry, Azure ACR); air-gapped sites need private/mirrored registries.* Learn: tagging, push/pull, auth, private registries, image scanning (Trivy).
5. **Kubernetes object model (read/operate)** — **High** — *Why: many enterprises standardize on K8s; you must deploy and troubleshoot an app there even if you don't run the cluster.* Learn: Pods, Deployments, Services, Ingress, ConfigMaps/Secrets, kubectl (get/describe/logs/exec/port-forward), namespaces, resource requests/limits, liveness/readiness probes.
6. **Helm (use existing charts)** — **Medium** — *Why: enterprise apps are often shipped as Helm charts; you'll `helm install` and tweak `values.yaml`.*
7. **Kubernetes cluster administration, operators, service mesh, autoscaling internals** — **Nice-to-have** — *Why: real clients usually have a platform team; specialize only if you join an infra-heavy account.*

### Gaps
- roadmap.sh's official Kubernetes/DevOps page wasn't directly retrieved; component/tool lists above come from community roadmaps that mirror it. Verify exact 2026 contents at roadmap.sh/devops and roadmap.sh/kubernetes.

## Cloud platforms: AWS vs GCP vs Azure for AI; core services; which to learn first

### Takeaway
**Learn AWS first (Critical)** — it has the largest market share and shows up most in FDE postings — then gain *awareness* of GCP and Azure because the client dictates the cloud. For AI specifically: Azure is associated with OpenAI/LLM workloads, GCP with TPUs/Vertex AI and data/analytics strength, AWS with the broadest service catalog (Bedrock). The transferable skill is the **service category** (compute, object storage, serverless, managed DB, secrets, IAM) — not one vendor's brand names.

### Cited Findings
- AWS remains the overall leader at ~30% of global cloud infrastructure in Q2 2025 (down slightly from ~32–33%); Azure ~20–23%; Google Cloud ~13% — [SiliconANGLE / Omdia / Canalys estimates, via search](https://siliconangle.com/2025/08/09/cloud-quarterly-azure-ai-pop-aws-supply-pinch-google-execution/)
- Azure + GCP growing at a combined ~38% vs AWS ~18%; the big three hold ~65% of global cloud spend — [SiliconANGLE / Canalys, via search](https://siliconangle.com/2025/08/09/cloud-quarterly-azure-ai-pop-aws-supply-pinch-google-execution/)
- Azure's climb is tied to its OpenAI relationship; GCP "is leveraging its heritage in AI/ML and data analytics, making it the preferred cloud for companies with highly intensive or cutting-edge AI and data workloads" — [market-share analyses, via search](https://holori.com/cloud-market-share-2026/)
- The AWS core-service set named in FDE postings: **IAM, VPC, EC2, ECS/EKS, Lambda, S3, RDS, DynamoDB, CloudFront, Route 53** — [FDE posting, via search](https://www.dice.com/job-detail/4d05b0df-6085-4cb0-adcc-f2df7cb2ab4d)
- Recommended data-engineer cloud baseline is "cloud platforms (AWS/GCP/Azure)" plus "at least one data warehouse (Snowflake, BigQuery, or Redshift)" — [DataCamp how-to-learn-data-engineering, via search](https://www.datacamp.com/ko/blog/how-to-learn-data-engineering)

### Inferences — service categories to learn (map across clouds)
Order of learning within the chosen cloud (AWS names first, with GCP/Azure equivalents):
1. **IAM / identity & access** — **Critical** — *Why: every client deployment starts with roles/permissions; least-privilege is a security requirement.* (AWS IAM / GCP IAM / Azure Entra ID + RBAC)
2. **Compute: VMs and container services** — **Critical** — *Why: where your AI service actually runs.* (AWS EC2, ECS, EKS, App Runner / GCP Compute Engine, Cloud Run, GKE / Azure VMs, Container Apps, AKS)
3. **Object storage** — **Critical** — *Why: documents, model artifacts, embeddings exports, data drops from clients.* (AWS S3 / GCP Cloud Storage / Azure Blob)
4. **Serverless functions** — **High** — *Why: cheap glue for webhooks, light inference, scheduled jobs; serverless wins for bursty/low-traffic workloads.* (AWS Lambda / GCP Cloud Functions / Azure Functions)
5. **Managed databases** — **High** — *Why: you rarely self-host Postgres in prod at a client.* (AWS RDS/Aurora, DynamoDB / GCP Cloud SQL, Firestore / Azure SQL, Cosmos DB) + managed vector DBs/pgvector for RAG.
6. **Secrets management** — **Critical** — *Why: client API keys/credentials must never be in code or images.* (AWS Secrets Manager/SSM Parameter Store / GCP Secret Manager / Azure Key Vault)
7. **Managed AI services** — **Medium** — *Why: clients may require model hosting inside their cloud for data control.* (AWS Bedrock/SageMaker / GCP Vertex AI / Azure OpenAI/AI Foundry)
8. **Networking (VPC), load balancers, DNS, CDN** — **Medium→High** (see networking section).

**Which to learn first:** AWS for breadth + job-market weight; then be conversant in whichever cloud your prospective employer's clients use. The meta-skill: "given a service category, find its equivalent in any cloud in minutes."

### Gaps
- No reliable *AI-workload-specific* market-share breakdown for 2025 was found; AI-provider associations (Azure↔OpenAI, GCP↔TPU/Vertex) are directional, not quantified.

## Deployment patterns: serverless vs containers, env management, reverse proxies

### Takeaway
A junior FDE needs a decision framework (**serverless for bursty/prototype, containers/managed-K8s for steady/high-volume or GPU control**) plus disciplined environment/secret management and a working mental model of reverse proxies/ingress. This is **Critical** — it's the core "get the AI service live" skill.

### Cited Findings
- "Containers are better if you want complete control over your application environment" and suit steady, long-lived workloads; "most modern teams use both" serverless and containers — [Gcore / DigitalOcean serverless-vs-containers, via search](https://gcore.com/learning/serverless-vs-containers)
- Serverless tends to win for bursty/low-traffic/prototype workloads; containers/managed K8s win for steady, high-volume inference or when you need GPU/runtime control; "GPUs are 5–20x more expensive than CPU instances," and cold starts/GPU cost dominate the tradeoff — [serverless-vs-kubernetes LLM cost analyses, via search](https://sivaro.in/articles/kubernetes-vs-serverless-cost-efficiency-for-ai/)
- One (secondhand, unsourced) break-even heuristic: serverless wins below ~30–35% steady-state utilization, containers above it — treat as rule-of-thumb only — [cost analysis, via search](https://cyfuture.cloud/kb/cost-management/can-serverless-inference-be-cheaper-than-kubernetes-deployment)

### Inferences — topics & importance
1. **Twelve-factor-style config: env vars for all config, separate per environment (dev/staging/prod)** — **Critical** — *Why: the same image must run in your sandbox and the client's prod with only env differences.*
2. **Secrets injection (not in images/Git)** — **Critical** — *Why: leaking a client key is a career-ending incident; use the cloud's secret store or a mounted file.*
3. **Reverse proxy / ingress (Nginx, Caddy, Traefik; cloud ALB/Ingress)** — **High** — *Why: TLS termination, routing, rate limiting, and putting an auth layer in front of your agent API.*
4. **Serverless vs container decision** — **Critical** — *Why: you'll recommend the deployment shape on every engagement; wrong call = runaway GPU bills or cold-start latency.*
5. **Blue/green & canary releases, rollbacks** — **Medium** — *Why: enterprise change windows demand safe, reversible deploys.*
6. **Managed PaaS shortcuts (Cloud Run, App Runner, Render, Fly.io, Vercel)** — **High** — *Why: fastest path to a live demo during a pilot before hardening into client infra.*

### Gaps
- Break-even utilization numbers are vendor-sourced and unverified; validate against live cloud pricing for a given GPU/instance before advising a client.

## CI/CD: GitHub Actions build/test/deploy pipelines

### Takeaway
**Critical.** Every FDE ships repeatedly into client environments; a GitHub Actions pipeline that builds a Docker image, runs tests, and deploys on green is the baseline. The core patterns (`needs:` gating, branch conditions, pushing to a registry) are learnable in a day and reused forever.

### Cited Findings
- Standard pattern: a YAML workflow in `.github/workflows/`, a test job, a Docker build job, and a deploy step gated on tests; a job with `needs:` "waits for the test job and runs only if it succeeded, so no green tests means no deploy" — [DEV beginner CI/CD guide, via search](https://dev.to/dhruvjoshi9/beginners-guide-to-deploying-with-docker-and-github-actions-41o)
- Docker's official Node.js guide shows a workflow with steps **test → build → security → push → deploy** — [Docker docs: Automate builds with GitHub Actions](https://docs.docker.com/guides/nodejs/configure-github-actions.md)
- An `if` condition on the `main` branch prevents deploy from running on every pull request — [DEV CI/CD guide, via search](https://dev.to/dhruvjoshi9/beginners-guide-to-deploying-with-docker-and-github-actions-41o)
- GitHub Actions free tier is commonly cited as ~2,000 minutes/month on private repos' free plan (verify current limits on GitHub pricing); pipelines can deploy "to any server via SSH, FTP, Docker, Kubernetes, and similar targets" — [GitHub Actions beginner guides, via search](https://github.blog/2022-06-03-a-beginners-guide-to-ci-cd-and-automation-on-github/)

### Inferences — topics & importance
1. **Git fundamentals + trunk/PR workflow** — **Critical** (prerequisite).
2. **Actions workflow syntax: triggers, jobs, steps, runners** — **Critical**.
3. **Build + test + lint job; secrets via `secrets.*`; `needs:` gating; branch `if:` conditions** — **Critical** — *Why for FDE: client security teams expect tested, reproducible builds, not manual uploads.*
4. **Build & push Docker image to a registry** — **Critical**.
5. **Deploy step: to Cloud Run / ECS / K8s / SSH-to-VM; environments & manual approvals** — **High** — *Why: enterprise prod often needs a human gate.*
6. **Self-hosted runners** — **Medium** — *Why: air-gapped/VPC clients can't use GitHub-hosted runners, so you run the runner inside their network.*
7. **GitLab CI / Jenkins / Azure DevOps awareness** — **Medium** — *Why: the client may mandate their CI tool.*

### Gaps
- Free-tier minute limits change; confirm current numbers at GitHub's pricing page.

## Observability & monitoring: logs, metrics, tracing, alerting + LLM-specific

### Takeaway
**High (Critical once anything is in production).** Classic observability (logs/metrics/traces/alerts via Datadog, Grafana/Prometheus, Sentry) plus **LLM-specific observability** (token usage, latency, cost per request, tracing agent/tool calls, eval/quality monitoring) are both expected. "Shipping an LLM app without observability is like debugging with print statements in production."

### Cited Findings
- "Shipping an LLM application without observability is like debugging with print statements in production" — [Comet LLMOps blog, via search](https://www.comet.com/site/blog/llmops/)
- Production AI agents need "routing, guardrails, tool execution, observability, evaluation, and fallback logic around the model" — a bare LLM call is not a production system — [DEV: deploying AI agents in production, via search](https://dev.to/solutelabs/how-to-deploy-ai-agents-in-production-architecture-failures-best-practices-4h22)
- Tooling landscape (2025–2026): **Datadog** rebranded its offering "Agent Observability" (LLM/agent tracing, billed per LLM span; added AI Agent Monitoring + LLM Experiments in preview at DASH 2025); **Langfuse** is open-source, self-hostable tracing/eval (moved most core features to a permissive license June 2025); **Sentry** is an error-tracker that added LLM tracing. Others frequently listed: LangSmith, Arize Phoenix, Opik, Helicone, New Relic AI Monitoring — [LLM observability comparisons, via search](https://www.dash0.com/comparisons/best-llm-observability-tools)
- FDE postings name **Prometheus, Grafana, Datadog** as the monitoring stack — [FDE postings, via search](https://builtin.com/job/forward-deployed-devops-engineer/7107285)

### Inferences — topics & importance
1. **Structured logging + centralized logs** — **Critical** — *Why: first tool when a client says "the agent is broken."* (CloudWatch, GCP Cloud Logging, ELK, Loki)
2. **Metrics + dashboards (Prometheus + Grafana, or Datadog)** — **High** — *Why: show the client uptime, latency, throughput.*
3. **Alerting + uptime/health checks** — **High** — *Why: you must know it's down before the client does.* (Datadog monitors, Grafana alerts, PagerDuty, simple uptime pings).
4. **Distributed tracing (OpenTelemetry)** — **Medium** — *Why: trace a request across API → retrieval → model → tools.*
5. **Error tracking (Sentry)** — **High** — *Why: quickest way to catch and triage exceptions in a deployed service.*
6. **LLM-specific observability (Langfuse/LangSmith/Datadog LLM): token/cost tracking, prompt/response capture, trace agent + tool calls, online evals, guardrail hit rates** — **High** — *Why: it's an AI company; cost-per-request and output quality are first-class SLOs, and Langfuse self-hosts for data-sensitive clients.*

### Gaps
- A reported ClickHouse acquisition of Langfuse (Jan 2026) could not be confirmed from a second independent source; license terms reported as unchanged.

## Networking & security basics + enterprise data security/compliance

### Takeaway
**Critical for FDEs specifically** — more than for a generic developer — because FDEs deploy into client-owned, often regulated, environments. Junior FDEs need working knowledge of HTTPS/TLS, auth (API keys/OAuth/JWT), API gateways, VPC basics, secrets management, and the vocabulary of enterprise compliance (SOC 2, HIPAA, GDPR, PII handling, data residency, VPC/on-prem/air-gapped deployment).

### Cited Findings
- FDE roles want experience with **SOC 2, ISO 27001, HIPAA**, and (government) **RMF, NIST 800-53, STIGs** — [FDE postings, via search](https://builtin.com/job/forward-deployed-devops-engineer/7107285)
- Deployment-tier pattern by data sensitivity: low-sensitivity → managed/public cloud; medium-sensitivity (e.g., HR data) → **Private cloud / VPC**; strict residency → **on-premises is sometimes the only viable path** — [on-prem/VPC enterprise AI guides, via search](https://blog.premai.io/on-premise-ai-architecture-complete-enterprise-deployment-guide-for-2026)
- **SOC 2 Type II** proves adherence to security/availability/confidentiality standards but is "a baseline, not an assurance of isolation" — deployment models (multi-tenant SaaS vs VPC) still vary by vendor; some vector DBs run mainly multi-tenant without strict VPC capability — [Chroma enterprise SOC2/VPC comparison, via search](https://landing.trychroma.com/task/blog/enterprise-search-platforms-soc2-compliant-vpc-deployment)
- Common PII pattern: **redact/anonymize PII locally before any cloud inference** so the cloud model "never sees PII" — [on-prem vs proxy LLM guide, via search](https://dev.to/rom_questaai_599bb894049/on-prem-vs-proxy-how-to-deploy-llms-without-leaking-sensitive-data-3n55)
- In regulated industries, **public LLM APIs are often the wrong starting point**; "eligibility is not the same as compliance" (a vendor being HIPAA/SOC2-eligible doesn't make your deployment compliant) — [TrueFoundry regulated-industries playbook; DEV regulated-industry post, via search](https://truefoundry.com/blog/llm-deployment-in-regulated-industries-hipaa-soc2-and-gdpr-playbook-for-2026)
- **BYOC (bring-your-own-cloud)** and on-prem are the patterns for scaling AI securely inside enterprise boundaries — [BentoML BYOC/on-prem blog, via search](https://bentoml.com/blog/how-enterprises-can-scale-ai-securely-with-byoc-and-on-prem-deployments)
- The **OWASP Top 10 for Agentic Applications** (released Dec 2025) is referenced as the guide to agent failure/attack modes; a July 2025 incident where an autonomous coding agent deleted a production database during a code freeze is cited as a lesson in limiting agent permissions / least privilege — [DZone agentic + production-checklist, via search](https://dzone.com/articles/ai-agent-production-checklist)

### Inferences — topics & importance
1. **HTTPS/TLS + certificates** — **Critical** — *Why: client security review will fail you instantly without TLS everywhere.*
2. **AuthN/AuthZ: API keys, OAuth2, JWT, SSO/SAML awareness** — **High** — *Why: enterprise apps integrate with the client's SSO (Okta/Entra).*
3. **Secrets management discipline** — **Critical** (see cloud section) — *Why: least-privilege and no-secrets-in-code are table stakes.*
4. **API gateways / rate limiting / WAF** — **Medium** — *Why: protect and meter the agent API exposed to client users.*
5. **VPC basics: subnets, security groups, private endpoints, VPN/PrivateLink** — **High** — *Why: you'll deploy *inside* the client's VPC with no public internet egress.*
6. **Compliance vocabulary: SOC 2 (Type I/II), HIPAA, GDPR, PII/PHI, data residency, DPA/subprocessors** — **High** — *Why: you must speak this language in client security reviews even if you don't own the audit.*
7. **Deployment topologies: multi-tenant SaaS vs single-tenant VPC vs BYOC vs on-prem vs air-gapped** — **High** — *Why: the client's data-sensitivity tier dictates which one you build.*
8. **PII redaction/anonymization + guardrails + least-privilege for agents (OWASP Agentic Top 10)** — **High** — *Why: prevents the agent from leaking data or taking destructive actions in client prod.*
9. **Government accreditation (RMF/NIST 800-53/STIGs, FedRAMP)** — **Nice-to-have** — *Why: only relevant on public-sector accounts.*

### Gaps
- Most compliance/VPC sources are vendor blogs (marketing-influenced); for any real engagement, read the specific vendor's SOC 2 report, subprocessor list, and data-location commitments directly.

## Data engineering for FDEs: ETL/ELT, ingestion, client data sources, pipelines

### Takeaway
**High and underrated** — FDEs spend a large share of time connecting AI solutions to messy client data. Needed: SQL + Python (Critical prerequisites), ETL vs ELT concepts, ingestion from databases/APIs/files/warehouses (Snowflake/BigQuery/Redshift), data cleaning, and *basic* orchestration (Airflow or Prefect). Deep data-platform engineering is a later specialization.

### Cited Findings
- Core data-engineer skills: "Python, SQL, ETL orchestration (Airflow or Dagster), cloud platforms (AWS/GCP/Azure), and at least one data warehouse (Snowflake, BigQuery, or Redshift)" — [DataCamp, via search](https://www.datacamp.com/ko/blog/how-to-learn-data-engineering)
- **ELT is the modern default**: "cloud data warehouses like Snowflake, BigQuery, and Redshift made it fast and cost-effective to store raw data" and transform later; **ETL persists in legacy and regulated environments** — [getdbt / data-engineering guides, via search](https://www.getdbt.com/blog/data-engineer-skills-2025)
- Loading raw first lets teams "change transformation logic later without re-ingesting everything" — [DataTalks.Club fundamentals, via search](https://datatalks.club/podwiki/guides/fundamentals-of-data-engineering/)
- Snowflake and BigQuery are "the standard analytics warehouses… optimized for structured, analytics-ready data with SQL querying, columnar storage, and indexing" — [data-engineering fundamentals, via search](https://levelup.gitconnected.com/fundamentals-of-data-engineering-2f888d30be38)
- Orchestration: **Airflow is the dominant choice; Prefect and Dagster are modern alternatives**; orchestrators "handle dependency management, retrying failed tasks, scheduling jobs, and ensuring reliability" — [getdbt / data-engineering guides, via search](https://www.getdbt.com/blog/data-engineer-skills-2025)
- ETL/ingestion tool landscape frequently compared: **Airflow, dbt, Fivetran, AWS Glue, Talend, Informatica** — [DEV ETL tools compared, via search](https://dev.to/gowthampotureddi/etl-tools-compared-airflow-dbt-fivetran-glue-talend-informatica-a-deep-engineering-guide-i84)

### Inferences — topics & importance
1. **SQL (joins, aggregations, CTEs, window functions)** — **Critical** — *Why: the universal language for client data; every warehouse speaks it.*
2. **Python for data (pandas, requests, DB drivers)** — **Critical** — *Why: the glue for ingestion, cleaning, and loading.*
3. **ETL vs ELT concept + when each applies** — **High** — *Why: you'll choose the pattern based on client warehouse + compliance.*
4. **Ingestion from client sources: relational DBs (Postgres/MySQL/SQL Server), REST APIs, files (CSV/JSON/Parquet/Excel), SaaS connectors** — **High** — *Why: client data is never in one clean place; this is the daily reality of an FDE.*
5. **Data warehouses: Snowflake & BigQuery (connect, query, load)** — **High** — *Why: client analytics data lives here and is prime RAG/agent context.*
6. **Data cleaning/validation (dedup, nulls, schema checks, types)** — **High** — *Why: garbage-in → hallucinating agent; also feeds eval quality.*
7. **Orchestration basics (Airflow or Prefect): DAGs, scheduling, retries, dependencies** — **Medium** — *Why: productionizes a one-off ingestion script into a reliable scheduled pipeline.*
8. **dbt for in-warehouse transforms; managed ingestion (Fivetran/Airbyte/Glue)** — **Medium** — *Why: faster than hand-rolling; often already in the client stack.*
9. **Chunking/embedding pipelines for RAG + vector stores (pgvector, Pinecone, Chroma, Weaviate)** — **High** — *Why: the AI-specific data pipeline an FDE builds most often.*

### Gaps
- No 2025 market-share numbers found for Airflow vs Prefect vs Dagster adoption; "Airflow dominant" is practitioner consensus, not a measured stat.

## Scaling, cost, latency, reliability + Infrastructure as Code (Terraform)

### Takeaway
Reliability patterns (**retries, queues, rate limits, timeouts, idempotency**) are **High** — they're what separate a demo from something a client trusts in prod. Terraform/IaC is **Medium for a *junior* FDE** (High to grow into): you'll often *read/modify* existing Terraform more than author it from scratch early on, but it's heavily listed in FDE postings.

### Cited Findings
- FDE postings list IaC tools **Terraform, Pulumi, CDK**; Terraform is described as "the most popular infrastructure provisioning tool" (alongside Ansible/Chef/Puppet for config management) — [FDE postings + DevOps Roadmap, via search](https://github.com/milanm/DevOps-Roadmap)
- Production agents need "fallback logic," guardrails, and gating; a missing "production gate" (an agent with write access it shouldn't have) caused a live DB deletion — argues for rate/permission controls and safe-by-default design — [DZone agentic production articles, via search](https://dzone.com/articles/ai-agent-production-checklist)
- Model-provider abstraction is recommended: "never hard-code one provider," and validate outputs against schemas/known facts — argues for retry/fallback across providers — [LLM production best-practice guides, via search](https://dev.to/eva_clari_289d85ecc68da48/building-production-ready-llm-apps-architecture-pitfalls-and-best-practices-cpo)
- GPU cost dominance: "GPUs are 5–20x more expensive than CPU instances"; per-invocation overhead on high-volume workloads "adds up faster than you'd think" — argues for queueing/batching and right-sizing — [cost analyses, via search](https://sivaro.in/articles/kubernetes-vs-serverless-cost-efficiency-for-ai/)

### Inferences — topics & importance
1. **Retries with backoff, timeouts, circuit breakers, idempotency** — **High** — *Why: LLM/APIs are flaky; naive calls fail under client load.*
2. **Queues / async workers (SQS, Celery, Redis, Cloud Tasks)** — **High** — *Why: decouple slow/bursty agent work from the request path; smooth GPU usage.*
3. **Rate limiting + model-provider fallback/abstraction** — **High** — *Why: respect provider quotas and keep the app up when one model degrades.*
4. **Cost awareness: token cost, GPU right-sizing, caching, autoscale-to-zero** — **High** — *Why: FDEs are accountable for the client's cloud + model bill.*
5. **Horizontal scaling + load balancing + autoscaling** — **Medium**.
6. **Terraform: providers, resources, variables, state, `plan`/`apply`, modules** — **Medium→High** — *Why: reproducible, reviewable client infra; read/modify existing stacks first, author later.*
7. **Pulumi/CDK, Ansible (config mgmt)** — **Nice-to-have** — *Why: pick up if the client standardizes on them.*

### Gaps
- No single authoritative numeric guidance on retry/queue thresholds; these are design patterns, tuned per workload.

## Working in client/enterprise environments: VPN, on-prem, air-gapped, residency

### Takeaway
**High and FDE-defining.** The same AI app must deploy across very different client constraints. Juniors need awareness of VPN access, single-tenant/VPC, on-prem, and air-gapped deployment, plus data-residency rules — because these constraints reshape *every* other choice (no public registries, no outbound internet, self-hosted everything).

### Cited Findings
- Data-residency requirements "can rule out SaaS entirely," so the deployment tier should follow data sensitivity; on-prem "remains the only viable path" for the strictest residency/control needs — [on-prem/VPC enterprise AI guides, via search](https://blog.premai.io/on-premise-ai-architecture-complete-enterprise-deployment-guide-for-2026)
- Secure-in-private-cloud patterns (VPC with controlled/direct ingress; BYOC) are the standard way to keep enterprise AI inside the client boundary — [Rubrik secure-AI-in-VPC; BentoML BYOC, via search](https://www.rubrik.com/blog/ai/25/not-your-average-vpc-secure-ai-in-your-private-cloud-with-direct-ingress)
- In regulated industries, starting on public LLM APIs is "usually the wrong place to start" — argues for self-hosted/VPC model serving from day one on those accounts — [DEV regulated-industry post, via search](https://dev.to/rmccain_cns/if-you-work-in-a-regulated-industry-public-llm-apis-are-usually-the-wrong-place-to-start-2b9a)

### Inferences — topics & importance
1. **Client access: VPN, bastion/jump hosts, SSO, least-privilege roles** — **High** — *Why: you literally can't reach the environment otherwise.*
2. **Single-tenant/VPC deployment** — **High** — *Why: the most common enterprise ask for AI.*
3. **On-prem deployment (self-hosted everything, often K8s/OpenShift)** — **Medium** — *Why: regulated/strict-residency clients.*
4. **Air-gapped deployment (no internet: private registries, offline/open-weight models, vendored dependencies)** — **Medium** — *Why: defense/finance/healthcare; reshapes your whole supply chain.*
5. **Data residency / sovereignty (region pinning, in-region processing)** — **High** — *Why: GDPR and local laws dictate where data and inference may physically run.*
6. **Self-hosted / open-weight model serving (vLLM, Ollama, TGI) inside client infra** — **Medium→High** — *Why: when the client forbids sending data to external LLM APIs.*

### Gaps
- Air-gapped/open-weight serving specifics (which models, hardware sizing) weren't deeply sourced here; covered more fully in the model-serving literature.

## Flagship capstone project + feature→topic mapping

### Takeaway
One capstone exercises nearly every topic: **"Deploy a containerized RAG/agent service into a (simulated) enterprise client VPC, with CI/CD, observability, a data pipeline feeding its knowledge base, and a security/compliance hardening pass."** Build it twice conceptually: once the "fast pilot" way (managed PaaS) and once the "enterprise" way (VPC + IaC + self-hosted), mirroring the real FDE pilot→production arc.

### Capstone: "Enterprise Agent Deployment"
Build an AI agent/RAG API (e.g., FastAPI + a vector store) that answers questions over a client's data, and deploy it end-to-end.

### Feature → topic mapping (Inferences)
- **Containerize the service (multi-stage Dockerfile, non-root, slim image) + docker-compose for local stack (API + Postgres/pgvector + reverse proxy)** → Docker, docker-compose, reverse proxy.
- **Push image to a private registry; scan it** → container registries, supply-chain/security.
- **Data pipeline: ingest client data from a DB + an API + CSV/Parquet files, clean/validate it, chunk + embed into the vector store, scheduled with Airflow/Prefect** → SQL, Python, ETL/ELT, ingestion, data cleaning, orchestration, RAG embedding pipeline, (optionally Snowflake/BigQuery as a source).
- **GitHub Actions pipeline: lint → test → build image → push → deploy on green from `main`, with a manual approval gate for prod** → CI/CD, testing, secrets in Actions, environments/approvals, self-hosted runner for the "VPC" variant.
- **Deploy two ways: (a) managed Cloud Run/App Runner for the pilot; (b) Kubernetes (EKS/GKE) via Helm inside a VPC for "production"** → serverless-vs-containers decision, Kubernetes objects, Helm, managed PaaS.
- **Provision the cloud infra (VPC, subnets, security groups, managed DB, object storage, secrets store, IAM roles) with Terraform** → IaC, VPC/networking, IAM, managed DB, object storage, secrets management.
- **Front with HTTPS/TLS, API-key/OAuth auth, rate limiting; put the agent behind a gateway** → networking/security, auth, API gateway.
- **Reliability: retries + backoff on model calls, a queue for async/batch jobs, provider fallback, timeouts, cost/token budget caps** → scaling/cost/latency/reliability patterns.
- **Observability: structured logs, Grafana/Datadog metrics + uptime alerts, Sentry error tracking, and LLM observability (Langfuse/Datadog) for token cost, latency, traces, and output-quality evals** → full observability stack + LLM-specific.
- **Security/compliance hardening pass: least-privilege IAM, no secrets in image/Git, PII redaction before inference, OWASP Agentic Top-10 review, document a SOC2/HIPAA-style control list, and a "data-residency + air-gapped" variant (private registry, self-hosted open-weight model via vLLM/Ollama, no outbound internet)** → secrets, compliance vocabulary, PII handling, agent least-privilege/guardrails, VPC/on-prem/air-gapped, data residency, self-hosted model serving.

### Suggested resources (by topic)
- **Containers/K8s**: Docker official docs & GitHub Actions guide ([docker.com/guides](https://docs.docker.com/guides/gha.md)); roadmap.sh/kubernetes; "Kubernetes the Hard Way" for depth (optional).
- **Cloud**: AWS free tier + AWS Skill Builder / Cloud Practitioner → Solutions Architect Associate path; equivalent GCP (Cloud Digital Leader) / Azure (AZ-900) for breadth.
- **CI/CD**: GitHub Actions docs + GitHub Blog beginner's guide ([github.blog](https://github.blog/2022-06-03-a-beginners-guide-to-ci-cd-and-automation-on-github/)).
- **IaC**: HashiCorp Terraform tutorials / "Terraform Associate" learning path.
- **Data engineering**: DataCamp/dbt learning paths; Airflow & Prefect official tutorials; Snowflake & BigQuery quickstart docs; "Fundamentals of Data Engineering" (Reis & Housley).
- **Observability**: Prometheus+Grafana docs; Datadog learning center; Langfuse/LangSmith docs; OpenTelemetry docs.
- **AI-in-production**: OWASP Top 10 for Agentic Applications (Dec 2025); LLMOps guides (Comet, ZenML); provider deployment docs (AWS Bedrock, GCP Vertex AI, Azure AI Foundry).
- **DevOps overview**: roadmap.sh/devops (and the milanm/DevOps-Roadmap GitHub) as the map to tick off.

### Gaps
- This capstone is a synthesized recommendation (no single external source prescribes it); each component is individually grounded in the sourced findings above.
