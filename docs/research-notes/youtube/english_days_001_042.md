# English YouTube videos and playlists for study days 1 to 42 (junior AI Forward Deployed Engineer plan)

IMPORTANT LIMITS OF THIS RESEARCH (read first)
- Every URL below was copied exactly from a WebSearch result (restricted to youtube.com) that showed the page title and URL. No ID was invented or guessed.
- The WebSearch results did NOT show channel names or video lengths. The YouTube summarizer tool hit its free plan limit on its first call, the transcriber tool hit its daily capacity limit, and direct fetches of youtube.com, freecodecamp.org and classcentral.com are blocked by the session network. The WebSearch budget for this turn was then exhausted, so several planned searches were not run.
- The only YouTube tool check that worked was `check_video` on ZtqBQ68cfJc, which says only that the link is a supported public YouTube video. It does not return a title.
- So "Verified how" is `search-result (title+URL seen; channel/length not shown)` for almost all rows. No row is "tool-confirmed" in the strict sense (title returned by a YouTube tool).
- Channel column rules: a channel is written without qualification only when a search summary text explicitly attributed that video or playlist to it. "likely X" means the title pattern matches X's known series but the result did not show the channel. "not shown" means unknown. Lengths are given only when a search summary stated one; otherwise "not shown".
- Please spot-check each link (title, channel, length, date) before putting it on the site, especially every "not shown" or "likely" row. Dates were also not shown except where a title contains a year.

## Key question 1: Which videos or playlists fit each day, with exact URLs?

### Takeaway
Candidate links were found for 38 of 42 days. Days 14, 28, 35 and 42 (the Sunday review and soft-skill days) have no trustworthy match, and day 13 (reading unfamiliar code), day 41 (security and privacy awareness topics) and the coverage part of day 38 are only partly covered. Strongest anchors by evidence: freeCodeCamp Git crash course (day 4), Corey Schafer OOP, generators and FastAPI series, the freeCodeCamp Linux 50 commands course (day 1, but about 5 hours, so use chapters), and ArjanCodes on dataclasses and type hints.

### Cited Findings

Table columns: day, day title, URL, video title, channel, length, why it fits, verified how.
"SR" = `search-result (title+URL seen; channel/length not shown)` unless stated otherwise.

| Day | Day title | URL | Video title | Channel | Length | Why it fits | Verified how |
|---|---|---|---|---|---|---|---|
| 1 | Set up your terminal like a working engineer | https://www.youtube.com/watch?v=ZtqBQ68cfJc | The 50 Most Popular Linux & Terminal Commands - Full Course for Beginners | freeCodeCamp.org (instructor Colt Steele per search summaries) | about 5 h (too long: start-here, use the chapter list for navigation, files and permissions only) | Covers shells, bash, navigation, files, permissions on Linux, Mac and WSL | search-result (title+URL, channel and 5 h from search summary); also `check_video` returned "Supported: YouTube video ZtqBQ68cfJc" (link recognised only) |
| 1 | (same) | https://www.youtube.com/watch?v=16d2lHc0Pe8 | Linux Command Line for Beginners | not shown | not shown | Alternative shorter beginner command-line video (unchecked length) | SR |
| 2 | Python basics I: values, control flow, functions | https://www.youtube.com/playlist?list=PLHvgCDEDL_ZfHZZkuU8Duevx4B7cGCVWq | Corey schafer Python Beginners (playlist) | Playlist owner not shown; the result's text says it lists Corey Schafer beginner tutorials (install, strings, conditionals and booleans, numbers, lists, dicts) | not shown | A third-party playlist of Corey Schafer's beginner series; pick the strings, conditionals/booleans and functions parts. Caution: it is not on Corey's own channel as far as shown | SR |
| 2 | (same) | https://www.youtube.com/watch?v=Oz6nU0FQKzQ | Python for Beginners (Full Course 2026) | not shown | not shown (likely long) | Current-year beginner course covering install through basics | SR |
| 3 | Python basics II: data structures and comprehensions | https://www.youtube.com/watch?v=R-HLU9Fl5ug | Python: Data Structures - Lists, Tuples, Sets & Dictionaries tutorial | not shown | not shown | Covers all four built-in structures incl. slicing and iterating | SR |
| 3 | (same) | https://www.youtube.com/watch?v=JDI15LsZt3s | List Comprehensions (and dict, set, tuple, generator comprehension) | not shown | not shown | Covers every comprehension kind in one video | SR |
| 3 | (same) | https://www.youtube.com/watch?v=UE0QVegRmHk | Python Dictionary & Set Comprehensions Explained (2026 Tutorial) | not shown | not shown | Recent dict/set comprehension video | SR |
| 4 | Git and GitHub flow | https://www.youtube.com/watch?v=RGOj5yH7evk | Git and GitHub for Beginners - Crash Course | freeCodeCamp.org (instructor Gwen Faraday per one search summary; another source credited a different instructor, so instructor name uncertain) | about 1 h 10 min | Install, SSH keys, commit, push, branches, undo, fork. Best start-here. Older (about 3 years) but Git is stable | SR (channel and length from search summary) |
| 4 | (same) | https://www.youtube.com/watch?v=mAFoROnOfHs | Git & GitHub Crash Course for Beginners [2026] | freeCodeCamp.org (per search summary) | not shown | Newer: branching, merging, stashing, rebase, pull requests | SR |
| 5 | Project tooling: uv, pyproject.toml, Ruff | https://www.youtube.com/watch?v=AMdG7IjgSPM | Python Tutorial: UV - A Faster, All-in-One Package Manager to Replace Pip and Venv | likely Corey Schafer (title pattern), not shown | not shown | uv install, project creation, adding dependencies | SR |
| 5 | (same) | https://www.youtube.com/watch?v=828S-DMQog8 | Python Tutorial: Ruff - A Fast Linter & Formatter to Replace Multiple Tools and Improve Code Quality | likely Corey Schafer (title pattern), not shown | not shown | Ruff linting and formatting | SR |
| 5 | (same) | https://www.youtube.com/watch?v=bNw34Mo0FOQ | Level up your Python scripts with uv | not shown | not shown | uv for scripts and inline dependencies | SR |
| 6 | Project day: Fieldkit CLI v0 (crop log) | https://www.youtube.com/watch?v=aGy7U5ItLRk | Argparse Tutorial - Python 2023 (Creating Your First CLI) | not shown | not shown | Standard-library CLI for the crop-log project | SR |
| 6 | (same) | https://www.youtube.com/watch?v=uKsKR-n0Z8E | Getting Started with Command Line Interfaces using Python, Typer and Rich | not shown | not shown | Typer plus Rich for a nicer CLI | SR |
| 7 | Sunday: review, spaced repetition, and how the FDE role works | https://www.youtube.com/watch?v=5G46l8GLaEE | What is a Forward Deployed Engineer? FDEs Explained for Beginners! | not shown | not shown | Role overview for beginners. No spaced-repetition video searched | SR |
| 7 | (same) | https://www.youtube.com/watch?v=AD-EmZ3v6-g | This Is How Forward Deployed Engineering Is Actually Done | not shown | not shown | How FDE work happens in practice | SR |
| 8 | Classes, dataclasses, exceptions, modules | https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc | Python OOP Tutorials - Working with Classes | Corey Schafer (per search summary of his OOP series) | 6 parts, each not shown | Classes, class variables, classmethods, inheritance, dunder methods, properties. Start with part 1 | SR |
| 8 | (same) | https://www.youtube.com/watch?v=ZDa-Z5JzLYM | Python OOP Tutorial 1: Classes and Instances | Corey Schafer (per search summary) | not shown | Start-here video for the playlist | SR |
| 8 | (same) | https://www.youtube.com/watch?v=vRVVyl9uaZc | If You're Not Using Python DATA CLASSES Yet, You Should | ArjanCodes (appeared in an ArjanCodes search; channel not shown on the result itself) | not shown | Dataclasses basics, defaults, frozen | SR |
| 8 | (same) | https://www.youtube.com/watch?v=aT3ezz_zSw8 | Exception Classes in Python | not shown | not shown | Custom exception classes; no better exceptions video found | SR |
| 9 | Type hints and static checking | https://www.youtube.com/watch?v=wrC7NRr92Qs | Python Type Hints Crash Course | not shown (surfaced under an ArjanCodes query) | not shown | Crash course on annotations | SR |
| 9 | (same) | https://www.youtube.com/watch?v=0oBLMwHdZ2Y | The REAL Reason You Should Use Type Hints in Python | ArjanCodes (per search summary) | not shown | Motivation for typing | SR |
| 9 | (same) | https://www.youtube.com/watch?v=f4Q-L4vGdh8 | Type checking in Python using mypy | not shown | not shown | Static checking with mypy | SR |
| 10 | Decorators, context managers, generators | https://www.youtube.com/watch?v=FsAPt_9Bf3U | Python Tutorial: Decorators - Dynamically Alter The Functionality Of Your Functions | not shown (title pattern of Corey Schafer; search summary said it could not confirm the creator) | not shown | Decorators | SR |
| 10 | (same) | https://www.youtube.com/watch?v=bD05uGo_sVI | Python Tutorial: Generators - How to use them and the benefits you receive | Corey Schafer (per search summary) | not shown | Generators, benefits, performance | SR |
| 10 | (same) | https://www.youtube.com/watch?v=fEjTeYJ0eM0 | Python Context Manager | not shown | not shown | Context managers (class-based and contextlib not confirmed) | SR |
| 11 | CS fundamentals you actually need | https://www.youtube.com/watch?v=YUJN6C3Qi14 | Big O Notation Explained in 7 Minutes | not shown | about 7 min (from title) | Fast Big O primer | SR |
| 11 | (same) | https://www.youtube.com/watch?v=itn09C2ZB9Y | Learn Big O Notation In 12 Minutes | not shown | about 12 min (from title) | Big O with examples. No separate video on hash maps, stacks or recursion searched | SR |
| 12 | Testing with pytest | https://www.youtube.com/watch?v=YbpKMIUjvK8 | How To Write Unit Tests in Python - Pytest Tutorial | not shown | not shown | Writing tests, raises, fixtures, mocking; description links official pytest docs | SR |
| 12 | (same) | https://www.youtube.com/playlist?list=PLL34mf651faNqwhZEM91zU3c-dcc4dLF0 | PYTEST TUTORIAL - PyTest for Absolute Beginners | Software Testing Mentor (likely, same playlist ID prefix as a playlist the search summary attributed to that channel) | series | Install, first tests, markers, fixtures, conftest, parametrize | SR |
| 12 | (same) | none found by ID | freeCodeCamp "Pytest Tutorial - How to Test Python Code" (about 2 h) was described in a search summary but no YouTube URL was seen | freeCodeCamp.org | about 2 h | Would be a good fit but URL not seen | not recorded (no URL) |
| 13 | Debugging method and reading unfamiliar code | https://www.youtube.com/watch?v=PY4TKPzR9j8 | Python 101 - Debugging Your Code with pdb | not shown | not shown | pdb and breakpoints. Nothing found on reading unfamiliar code or tracebacks | SR |
| 13 | (same) | https://www.youtube.com/watch?v=6KQ_h0XBmxk | How to Debug Your Python Code with the Python Debugger | not shown | not shown | breakpoint() and pdb commands | SR |
| 14 | Sunday: week 2 review and communicating technical ideas | none found | | | | Planned search on communicating technical ideas was not run (search budget exhausted) | |
| 15 | HTTP fundamentals | https://www.youtube.com/watch?v=iYM2zFP3Zn0 | HTTP Crash Course & Exploration | not shown | not shown | Request/response cycle, methods, headers, status codes | SR |
| 15 | (same) | https://www.youtube.com/watch?v=iD2fgC74ZtA | How websites and HTTP work? Web Basics Crash Course | not shown | not shown | Includes raw HTTP requests with netcat, DNS, ports | SR |
| 16 | REST API design | https://www.youtube.com/watch?v=XOY4CUsUs-Q | REST API Design in 20 Minutes: 7 Practices That Matter | not shown | about 20 min (from title) | Resource naming, methods, status codes | SR |
| 16 | (same) | https://www.youtube.com/watch?v=pJ83mmqcvoQ | 9 Must-Know REST API Design Principles for Developers | not shown | not shown | Principles overview | SR |
| 17 | Calling APIs robustly: timeouts, retries, pagination | https://www.youtube.com/watch?v=jVZT-gV2WuM | lesson 18-Python API Client Tutorial: Pagination, Retries, Timeouts, and GitHub Issues in Pandas | not shown | not shown | Directly matches title: paginated client with retries and timeouts | SR |
| 17 | (same) | https://www.youtube.com/watch?v=Hui1IvaIAfM | Python Requests: How To Retry Failed Requests | likely The Python Web Scraping Playbook (per search summary of a retry video; ID mapping not certain) | not shown | Retry config with requests | SR |
| 18 | async/await and concurrent API calls | https://www.youtube.com/watch?v=ft2fC9yuQ_c | How To Make Multiple API Calls Concurrently With Asyncio In Python (Asynchronously Programming) | not shown | not shown | Sync versus asyncio API calls; description links asyncio docs | SR |
| 18 | (same) | https://www.youtube.com/watch?v=Gi4SzbpxltE | Python NASA CLI App #4 - Concurrent Network Requests with Asyncio and HTTPX | not shown | not shown | asyncio plus httpx concurrency | SR |
| 19 | Clean code and code review | https://www.youtube.com/watch?v=vhdUyGs_f6c | 5 Tips for Writing Clean Python Code | ArjanCodes (most results of that search were his; not shown on this result) | not shown | Clean code tips | SR |
| 19 | (same) | https://www.youtube.com/watch?v=ts38mSIUPSg | 10 Python Anti-Patterns That Are Breaking Your Code | ArjanCodes (likely) | not shown | Anti-patterns, 2025 per summary | SR |
| 20 | Project day: resilient API client | reuse day 17 and day 18 links | | | | Project day | |
| 21 | Sunday: week 3 review and requirements discovery | https://www.youtube.com/watch?v=KU223uZYg4s | How to Ask the Right Questions During Requirements Elicitation | not shown | not shown | Discovery questions | SR |
| 21 | (same) | https://www.youtube.com/watch?v=jmlFehQaUH4 | How to do REAL Discovery (And Why It Matters) | not shown | not shown | Discovery practice | SR |
| 22 | Relational modeling | https://www.youtube.com/watch?v=bcU4f2RVjJU | Database Design: ER Modeling & Normalization (1NF, 2NF, 3NF) Tutorial for Beginners | not shown | not shown | ER modeling then normalisation | SR |
| 22 | (same) | https://www.youtube.com/watch?v=Ipr9ws2bPEU | Easy explanation of Normalization Relational Database Design for Beginners - 1NF, 2NF, 3NF | not shown | not shown | Keys, relationship types, 3NF design | SR |
| 23 | SQL I: SELECT, WHERE, JOIN | https://www.youtube.com/watch?v=U4qvLA1QwEE | Modern SQL Full Course (Beginner to Expert) | not shown (labelled PostgreSQL 2026 per summary) | not shown (likely long; use the SELECT/WHERE/JOIN chapters) | Current PostgreSQL-flavoured SQL course | SR |
| 23 | (same) | https://www.youtube.com/watch?v=uXop1IWw1VM | Every PostgreSQL concept Explained in 16 Minutes | not shown | about 16 min (from title) | Quick overview incl. constraints, indexes, transactions | SR |
| 24 | SQL II: aggregates, GROUP BY, subqueries, CTEs | https://www.youtube.com/watch?v=U4qvLA1QwEE | Modern SQL Full Course (Beginner to Expert) | not shown | not shown | Use GROUP BY, subquery and CTE chapters. No dedicated CTE video searched | SR |
| 25 | SQL III: window functions | https://www.youtube.com/watch?v=o666k19mZwE | SQL Window Functions Basics (Visually Explained) | not shown | not shown | PARTITION BY, ORDER BY, frame, visual | SR |
| 25 | (same) | https://www.youtube.com/watch?v=Nz4vDHE-eJo | SQL Window Functions EXPLAINED: The Only Tutorial You'll Ever Need! | not shown | not shown | RANK, PARTITION BY | SR |
| 26 | Indexes and reading query plans | https://www.youtube.com/watch?v=aoBvHod1tEs | What is EXPLAIN ANALYZE? Read any Postgres query plan | not shown | not shown | Real timings and row counts in a Postgres plan | SR |
| 26 | (same) | https://www.youtube.com/watch?v=YZSHpDn7GP4 | Lesson 3, PostgreSQL Indexes and B-Trees (and an introduction to EXPLAIN) | not shown | not shown | B-tree indexes with EXPLAIN | SR |
| 27 | Transactions and ACID; project day | https://www.youtube.com/watch?v=pomxJOFVcQs | Relational Database ACID Transactions (Explained by Example) | not shown | not shown | ACID by worked example | SR |
| 27 | (same) | https://www.youtube.com/watch?v=oGmxzUBCYtY | Intro to ACID Database Transactions | not shown | not shown | Short intro | SR |
| 28 | Sunday: week 4 review and working with ambiguity | none found | | | | Not searched (budget) | |
| 29 | FastAPI I: first endpoints with Pydantic models | https://www.youtube.com/playlist?list=PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI | FastAPI Tutorials | Corey Schafer (per search summary), 19 videos | series | Build a full app from scratch; part 4 is Pydantic schemas. Start with the first 2 to 4 parts | SR |
| 29 | (same) | https://www.youtube.com/watch?v=9GHxnttXxrA | Python FastAPI Tutorial (Part 4): Pydantic Schemas - Request and Response Validation | likely Corey Schafer (title pattern matches the playlist) | not shown | Pydantic request/response models | SR |
| 29 | (same) | https://www.youtube.com/watch?v=hjfS8Gp_y8s | FastAPI Tutorial for Beginners - Build Your First REST API with Python | not shown | about 3 h per search summary (long) | Alternative single-video intro | SR |
| 30 | FastAPI II: dependencies, errors, async, OpenAPI | https://www.youtube.com/playlist?list=PL-osiE80TeTsak-c-QsVeg0YYG_0TeyXI | FastAPI Tutorials | Corey Schafer (per search summary) | series | Later parts of the same series; I did not see part titles for dependencies or OpenAPI, so check the playlist | SR |
| 31 | Authentication I: API keys and JWT | https://www.youtube.com/watch?v=jFELsjLotaQ | FastAPI Authentication Guide: OAuth2 & JWT Explained | not shown | not shown | OAuth2 password flow and JWT in FastAPI. No API-key-specific video searched | SR |
| 31 | (same) | https://www.youtube.com/watch?v=5ZicBNzzK58 | FAST API AUTHENTICATION - OAuth2 with Password (and hashing), Bearer with JWT tokens | not shown | not shown | Mirrors FastAPI docs tutorial | SR |
| 32 | Authentication II: OAuth 2.0 and enterprise SSO awareness | https://www.youtube.com/watch?v=996OiexHze0 | OAuth 2.0 and OpenID Connect (in plain English) | not shown (the well-known talk of this title is from Okta Developer, not confirmed here; likely about 1 h and several years old, so check) | not shown | Plain-English OAuth and OIDC | SR |
| 32 | (same) | https://www.youtube.com/watch?v=nSl-6H7oiaE | OpenID Connect (OIDC) Explained Simply: OAuth 2.0 + JWT + SSO | not shown | not shown | Ties OAuth, JWT and SSO together | SR |
| 33 | Webhooks: receive, verify, deduplicate | https://www.youtube.com/watch?v=wbZODIQlFbY | How Webhooks Work in Software Engineering | not shown | not shown | Covers retries, idempotency, security, queues per summary | SR |
| 33 | (same) | https://www.youtube.com/watch?v=CrL3iFqJIJw | Verify HMAC Signatures to Authenticate Webhooks | not shown | not shown | HMAC signature verification. No deduplication video found | SR |
| 34 | Request lifecycle, config and structured logging | https://www.youtube.com/watch?v=-ARI4Cz-awo | Python Tutorial: Logging Basics - Logging to Files, Setting Levels, and Formatting | not shown (title pattern of Corey Schafer) | not shown | stdlib logging basics | SR |
| 34 | (same) | https://www.youtube.com/watch?v=g1RvnM5lkp0 | structlog Python Tutorial: Structured JSON Logging (2026) | not shown | not shown | Structured JSON logging | SR |
| 35 | Sunday: Farm-API v0 checkpoint and written deliverables | none found | | | | Not searched (budget) | |
| 36 | Software design: layers and dependency injection | https://www.youtube.com/watch?v=bPsI9rREypg | "Dependency Injection with Python" - Bernard O'Leary (Kiwi Pycon XI) | Kiwi PyCon conference talk (speaker named in title) | not shown | DI concepts in Python | SR |
| 36 | (same) | https://www.youtube.com/watch?v=l_7ZpHE4EEY | Using the Repository Pattern for better data access encapsulation (in Python) | not shown | not shown | Repository/data-access layer | SR |
| 37 | ORM: SQLAlchemy 2.0 versus raw SQL | https://www.youtube.com/watch?v=r6XasrHGI_A | SQLAlchemy 2.0 Introduction - Create, Insert, Select and Relationships | not shown | not shown | 2.0-style ORM intro | SR |
| 37 | (same) | https://www.youtube.com/watch?v=ygcxDZhhBJQ | SQLAlchemy 2.x Mapped & mapped_column Explained | not shown | not shown | Typed declarative style | SR |
| 38 | Testing the API and measuring coverage | https://www.youtube.com/watch?v=SO7m7nod0ts | Python FastAPI Tutorial (Part 17): Testing the API - Pytest, Fixtures, and Mocking External Services | likely Corey Schafer (series title pattern) | not shown | API testing with pytest and mocking. Coverage (pytest-cov) not covered in any result | SR |
| 38 | (same) | https://www.youtube.com/watch?v=gop9Or2V_80 | Testing A FastAPI App With Pytest | not shown | not shown | TestClient basics | SR |
| 39 | Background jobs and queues | https://www.youtube.com/watch?v=Jei94GJshMw | FastAPI Celery Redis Tutorial | not shown | not shown | FastAPI with Celery and Redis | SR |
| 39 | (same) | https://www.youtube.com/watch?v=VRHVEporra0 | Getting Started With Celery: Asynchronous Tasks in Python | not shown | not shown | Celery primer | SR |
| 40 | Caching and NoSQL basics | https://www.youtube.com/watch?v=8A6s9d0jnWI | Caching Strategies With Redis | not shown | not shown | Cache-aside, TTL (timeline seen in summary) | SR |
| 40 | (same) | https://www.youtube.com/watch?v=-Q9rSBMKSkE | Using Redis/Redict/Valkey in Python (2024 tutorial) | not shown | not shown | Redis from Python. No NoSQL-overview video found | SR |
| 41 | Architecture diagrams, failure modes, and awareness topics | https://www.youtube.com/watch?v=IaXdLscJ7Ng | High-Level Architecture Design for Beginners: System Architecture Explained! | not shown | not shown | Architecture diagrams intro | SR |
| 41 | (same) | https://www.youtube.com/watch?v=ITu4dLo3a68 | Fail-Open vs Fail-Closed Explained Simply | not shown | not shown (short) | A failure-mode concept. No security/privacy/compliance awareness video searched | SR |
| 42 | Sunday: Farm-API v1 checkpoint and learning a client's domain | none found | | | | Not searched (budget) | |

### Inferences
- Corey Schafer's playlists (OOP, FastAPI) are the best-evidenced educator anchors for days 8, 29, 30 and probably 38, 34, 10, 5. If the site wants "known educators", confirm his channel for the uv, Ruff and logging videos, since the channel was not shown.
- The day 1 course is about 5 hours, so the lesson should point to specific chapters rather than the whole video.
- Many results are small channels with unknown quality. The report writer should treat any "not shown" row as a candidate pending a spot check, not as a recommendation.

### Gaps
- Channel names and lengths for most videos were not obtainable (YouTube pages and the summarizer/transcriber tools were unavailable).
- No candidates searched or found for days 14, 28, 35, 42 (review and soft-skill days), reading unfamiliar code (day 13), spaced repetition (day 7), pytest-cov coverage (day 38), NoSQL overview (day 40), security and privacy awareness (day 41), deduplication of webhooks (day 33), API-key auth (day 31).
- freeCodeCamp's pytest course (about 2 h) and Dave Gray's 9 h Python course were named in search summaries, but I did not see their YouTube URLs, so they are not listed.
- Publication dates were not shown, so currency (2023 or later) is only known where the title contains a year (2023, 2024, 2025, 2026).
- Recommended follow-up: a second researcher with working YouTube access should confirm title, channel, length and upload date for each listed URL and fill the gaps above.

## Key question 2: How was each entry verified?

### Takeaway
Only link-level evidence was available: titles and URLs seen in WebSearch results restricted to youtube.com. No YouTube tool confirmed any title.

### Cited Findings
- `check_video` (Video Transcriber connector) returned "Supported: YouTube video ZtqBQ68cfJc" for the day 1 link, which confirms only that the link is a recognised public video.
- The YouTube summarizer connector returned a plan limit error ("used your 3 free summaries this week"), and the transcriber returned "daily transcription capacity is used up", so neither could return titles, chapters or lengths.
- Direct fetches of youtube.com, www.freecodecamp.org and classcentral.com failed (host not allowed in the session network).

### Inferences
- "search-result" in this file means the exact title and URL appeared together in a search result; it is weaker than the requested "title and channel" evidence.

### Gaps
- No row qualifies as "tool-confirmed" with a returned title.
