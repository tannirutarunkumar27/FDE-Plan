# FDE-Plan: Junior AI Forward Deployed Engineer, 6-month plan

A 182-day (26-week) core plan plus an optional 7-day bonus week, 1 to 2 hours a day, to prepare for a junior Forward Deployed Engineer role with a focus on AI and agentic AI.

## Open the tracker

**[Live tracker: daily plan, progress, streak, notes](https://claude.ai/artifact/Xgo6sfkMCmaqfPirQzvULA)**

It opens on your next unfinished day. Animated 3D wireframe backgrounds sit behind each tab (toggle On, Still or Off in the header). Each day lists what to read (with links), steps to do, a worked example, check questions, an optional stretch and a deliverable. Progress is saved to your Claude account and in the browser. Open it while signed in to claude.ai.

## What is in this repo

| Path | What it is |
|---|---|
| [`docs/junior-ai-fde-learning-roadmap.md`](docs/junior-ai-fde-learning-roadmap.md) | The full report: the role, 5 subjects, 167 topics with importance levels, a capstone project per subject, and the verification findings |
| [`docs/fde-plan-gap-check.md`](docs/fde-plan-gap-check.md) | Gap check of the plan: what was missing or outdated, what was fixed, what is still open |
| [`docs/youtube-video-links.md`](docs/youtube-video-links.md) | YouTube videos in English and Telugu per phase of the plan, with how far each link was verified and the coverage gaps |
| [`docs/roadmap_topics.json`](docs/roadmap_topics.json) | The 189 topics as data |
| [`docs/research-notes/`](docs/research-notes) | Research notes behind the report |
| [`tracker/`](tracker) | The published tracker page: `index.html` plus `plan.json` (189 days), `weeks.json` and `topics.json`. `tracker/src/` holds the editable source (`index.src.html`, `bg.js`) and `build_site.py`, which inlines `bg.js` into `index.html` |

## The plan at a glance

| Weeks | Focus |
|---|---|
| 1 to 6 | Python, Git, SQL, FastAPI and backend |
| 7 to 12 | LLM basics, prompting, tool calling, RAG, agents, MCP and LangGraph |
| 13 to 14 | Evals, security and reliability |
| 15 to 20 | Docker, CI/CD, cloud, observability, data integration, IaC, enterprise environments |
| 21 | Advanced AI and TypeScript/React |
| 22 to 25 | "Harvest Desk" capstone project |
| 26 | Portfolio, interviews and application strategy |
| 27 (bonus, optional) | Newer Claude platform features: Agent SDK, skills, tool search, citations, budgets, compliance, agent evals, managed agents |

## What the tracker does

- Day view with reading links, steps, worked example, check questions, minutes and notes.
- Spaced review queue (1, 3, 7, 21 and 45 days), a Sunday mixed quiz, a weekly if-then plan, and interview drills from week 8.
- Career tab: 22-item checklist, interview practice log and an application tracker.
- A "Watch" card on 175 of 189 days with 323 English and 207 Telugu YouTube videos (filter by language in Settings), plus 52 role and interview videos on the Career tab. Most links were seen in search results only, not opened, so spot-check before relying on one.
- Progress saves to your Claude account when signed in, and always in the browser.

## Honest notes

- Anthropic's forward-deployed engineer postings mostly ask for 4+ years of experience and OpenAI's for 5+. The realistic junior routes are Palantir's new-grad and intern track and bridge roles (solutions, implementation or integration engineer). Week 26 covers this.
- Of 393 reading links, 119 were machine-verified. The rest could not be checked from the build environment, so any may be stale. The tracker gives a "search the title" fallback for those.
