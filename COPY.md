# COPY.md — Full Site Copy for nikhilsai.uk

All page copy for the portfolio redesign. Each page lists its URL, title tag, meta description, and target searches, followed by the actual on-page copy. Placeholders that need a real value before build are marked `[TODO]`.

**Global facts used throughout** (source: CONTEXT.md + resume):
- Email: nikhilsai151416@gmail.com · GitHub: github.com/NSK-394 · LinkedIn: linkedin.com/in/nikhilsai151416 · WhatsApp: wa.me/917013079158 (number never printed on page)
- Resume file: link everywhere as `/resume.pdf` (copy `K_Nikhil_Sai_Resume (1).pdf` into the project as `resume.pdf` at build time)
- Spacetric chatbot is mentioned as deployed but **not hyperlinked** (per your instruction)
- Product Hunt link: https://www.producthunt.com/products/vigil-ai/launches/vigil-ai

---

## 1. Home — `/`

**Title tag:** Nikhil Sai — Cybersecurity Student & AI Automation Developer, Bengaluru
**Meta description:** Portfolio of Nikhil Sai — B.Tech cybersecurity student at SRMIST and AI automation developer building production voice AI, RAG chatbots, and security tooling for real clients. Open to internships and client projects.
**Target searches:** Nikhil Sai portfolio · nikhilsai.uk · cybersecurity student portfolio · AI automation developer India · hire AI developer Bengaluru

### Hero

# Cybersecurity student. Production AI builder.

I'm **Nikhil Sai** — a B.Tech cybersecurity student at SRMIST and an AI automation developer in Bengaluru. By day I test application security on a production school ERP at my internship. The rest of the time, I build and deploy AI systems that real businesses run on: voice agents that qualify leads over the phone, RAG chatbots that answer from live product catalogs, and billing platforms processing real money.

**[Get in touch]** **[Download resume (PDF)]**

### Proof bar (one line, under the hero)

Cybersecurity Developer Intern @ BrainMint · Live client systems in production · Launched on Product Hunt · B5CTF competitor · GCI World 2026 (University of Tokyo)

### Featured work

## Systems in production, not side projects

**Multi-Tenant Voice AI Lead-Qualification Agent** *(ongoing)*
A voice AI that calls leads and qualifies them over the phone — being built out for multi-tenant use in Hindi, Tamil, Telugu, and Kannada. FastAPI + Vapi + Claude, self-hosted on a Hetzner VPS; the core loop already works end to end in production testing.
→ [Read the case study](/projects/voice-ai-agent)

**Spacetric "Aria" — RAG Chatbot & Automation Suite**
An AI assistant for an industrial enclosure business that answers from 25+ product catalogs, plus four n8n workflows that took quote-to-invoice, payment reminders, and weekly reporting off the owner's plate entirely.
→ [Read the case study](/projects/spacetric-aria)

**Diagnostic Center Billing Dashboard**
A full-stack billing platform in daily production use — real patient bills, a 47+ test catalog, multi-clinic support, and a revenue dashboard tracking ₹1,18,000+ in billing.
→ [Read the case study](/projects/billing-dashboard)

**Vigil AI — API Threat Detection**
An agentic anomaly-detection platform that watches API traffic, reasons about it in a multi-agent loop, and acts on abuse. Validated against 10,000+ simulated requests and launched on Product Hunt.
→ [Read the case study](/projects/vigil-ai)

[See all projects →](/projects)

### Why both worlds

## Security mindset, builder's pace

Most people pick one lane. I've found the two feed each other: shipping real systems taught me where software actually breaks, and security work — XSS hunting, role-bypass testing, CodeQL pipelines at BrainMint — taught me to build things that don't. If you're hiring for application security or you need an AI automation system that won't fall over in production, that overlap is the point.

### Closing CTA

## Let's talk

I'm open to cybersecurity and AI internships, and I take on select automation projects for businesses.

**[Email me]** **[Download resume (PDF)]** — or find me on [GitHub](https://github.com/NSK-394) and [LinkedIn](https://www.linkedin.com/in/nikhilsai151416/).

---

## 2. Projects index — `/projects`

**Title tag:** Projects — AI Automation & Security Case Studies | Nikhil Sai
**Meta description:** Case studies of production AI and security systems: a multi-language voice AI agent, a RAG chatbot for business automation, API threat detection, and full-stack apps — built and deployed end-to-end.
**Target searches:** AI automation case study · voice AI case study · RAG chatbot for business · portfolio projects cybersecurity student

# Projects: case studies in shipping real systems

Every project here runs (or ran) in the real world — deployed on real infrastructure, most of them used by real clients. Each case study covers the problem, how I built it, and what happened after. No tutorials, no clones of tutorials.

**[Multi-Tenant Voice AI Lead-Qualification Agent](/projects/voice-ai-agent)** *(ongoing)*
Voice AI that qualifies leads over the phone, expanding to four Indian languages. FastAPI · Vapi · Claude · Sarvam TTS · Hetzner VPS.

**[Spacetric "Aria" — RAG Chatbot & Business Automation Suite](/projects/spacetric-aria)**
A production chatbot plus four n8n workflows that automated an industrial business's back office. n8n · Qdrant · OpenAI · Zoho CRM.

**[Diagnostic Center Billing & Admin Dashboard](/projects/billing-dashboard)**
Full-stack billing platform processing real patient bills across multiple clinics. React · Node.js · PostgreSQL.

**[Vigil AI — Agentic API Threat Detection](/projects/vigil-ai)**
Isolation Forest + a multi-agent reasoning loop for detecting API abuse. Launched on Product Hunt. Python · FastAPI · Streamlit.

**[Splitwise Clone](/projects/splitwise-clone)**
Full-stack expense splitting with a debt-simplification algorithm, self-hosted end to end. React · Node/Express · MongoDB. [Live demo](https://splitwise.nikhilsai.uk).

Want something like one of these built for your business? **[Get in touch →](/contact)**

---

## 3. Case study — `/projects/voice-ai-agent`

**Title tag:** Multi-Language Voice AI Lead Qualification Agent — Case Study | Nikhil Sai
**Meta description:** Building a multi-tenant voice AI agent that qualifies sales leads over the phone, expanding to Hindi, Tamil, Telugu, and Kannada — FastAPI, Vapi, Claude, and Sarvam TTS, self-hosted on a Hetzner VPS. An ongoing project with the core loop proven in production testing.
**Target searches:** voice AI lead qualification · FastAPI Vapi voice agent · multilingual voice AI India · Sarvam TTS voice agent

# A voice AI that qualifies leads in four Indian languages *(ongoing project)*

Businesses in India lose leads for a mundane reason: nobody calls them back fast enough, and when someone does, the conversation often isn't in the customer's language. I'm building a voice AI agent that solves both — it calls leads within moments, holds a natural qualification conversation, and files the result where the sales team already works. The core loop is proven end to end in production testing; multi-tenant, multi-language support in Hindi, Tamil, Telugu, and Kannada is the active build.

## The problem

Lead qualification is repetitive, time-sensitive, and multilingual — a bad fit for a small human team and a good fit for a well-built agent. The system also had to be **multi-tenant**: one deployment serving multiple businesses, each with its own scripts, qualification rules, and lead sheets, fully isolated from each other.

## How it works

- **Telephony and speech:** Vapi handles the call, speech-to-text, and turn-taking.
- **Conversation:** Claude drives the live conversation — asking qualification questions, handling objections, staying on script per tenant.
- **Regional languages (active build):** Sarvam TTS (bulbul:v3) gives the agent natural speech in Hindi, Tamil, Telugu, and Kannada — the difference between "a robot called me" and a conversation.
- **Post-call classification:** GPT-4o-mini reads the full transcript after the call and classifies the lead (qualified / not qualified / callback), keeping the expensive reasoning out of the latency-critical path.
- **Enrichment:** Context.dev enriches company details mid-call, so the agent knows who it's talking to.
- **Storage and handoff:** SQLite for call state, automatic export of qualified leads to each tenant's Google Sheet.
- **Infra:** A FastAPI webhook server self-hosted on a Hetzner VPS — no managed platform, full control over the stack.

## What made it hard

Two models with different jobs (conversation vs. classification), per-tenant isolation of prompts and data, and the unforgiving latency budget of a live phone call. Voice AI fails visibly — a two-second pause feels broken — so the architecture separates everything that can happen after the call from the little that must happen during it.

## Where it stands

The full loop is confirmed working in production testing: call placed → qualification conversation → transcript classified → qualified lead lands in the client's Google Sheet, untouched by human hands. The active work is the multi-tenant, multi-language rollout — Sarvam TTS (bulbul:v3) for Hindi, Tamil, Telugu, and Kannada, with per-tenant scripts, rules, and lead sheets. This is a live, evolving build, and this page will grow with it.

**Want a voice agent qualifying your leads?** **[Get in touch →](/contact)**

---

## 4. Case study — `/projects/spacetric-aria`

**Title tag:** Aria: RAG Chatbot & n8n Business Automation for Spacetric — Case Study | Nikhil Sai
**Meta description:** How a RAG chatbot (n8n + Qdrant + OpenAI) and four automation workflows — quote-to-invoice, payment reminders, overdue escalation, weekly digests — removed manual back-office work for an industrial enclosure business.
**Target searches:** RAG chatbot for business · n8n Qdrant RAG chatbot · n8n invoice automation · business automation case study India

# Aria: the AI employee an industrial business didn't have to hire

Spacetric Solutions makes industrial enclosures. Their bottleneck wasn't manufacturing — it was the back office: answering repetitive product questions, chasing quotes into invoices, chasing invoices into payments. I built them **Aria**, a RAG chatbot backed by a set of n8n automations that now runs that entire loop with zero manual effort from the client.

## The problem

Product questions arrived at all hours and the answers lived across 25+ product catalogs. Quotes had to become invoices by hand. Payment reminders depended on someone remembering. The owner was the automation.

## How it works

**The chatbot:**
- RAG over the full product knowledge base — 25+ catalogs embedded with OpenAI and stored in a **Qdrant** vector database on a self-managed VPS, so answers cite real specs instead of hallucinating them.
- Persistent session memory, so returning customers continue conversations instead of restarting them.
- Orchestrated in **n8n**, deployed for the client at chat.spacetricsolutions.com.

**The automation suite — four workflows around the chatbot:**
1. **Quote-to-Invoice:** a confirmed quote becomes an invoice automatically, with lead details upserted to Zoho CRM along the way.
2. **Due-date reminders:** invoices chase themselves before they're late.
3. **Overdue escalation:** unpaid invoices escalate on a schedule instead of depending on memory.
4. **Weekly business digest:** every week the owner gets a summary of leads, quotes, and payments — visibility without a dashboard to check.

## Outcome

The client's product Q&A, invoicing, and payment follow-up now run without anyone touching them. The owner reads a weekly digest instead of doing the work it describes.

**Have a back office that runs on memory and manual effort?** **[Get in touch →](/contact)**

---

## 5. Case study — `/projects/billing-dashboard`

**Title tag:** Diagnostic Center Billing & Admin Dashboard — Production Case Study | Nikhil Sai
**Meta description:** A full-stack billing platform (React, Node.js, PostgreSQL) in daily production use at a diagnostic center — real patient bills, a 47+ test catalog, multi-clinic support, and revenue analytics tracking ₹1,18,000+.
**Target searches:** billing dashboard case study · React Node PostgreSQL billing system · full stack developer portfolio project

# A billing platform processing real money, every day

This is the project I point to when someone asks whether student projects can be production software. It's a full-stack billing and admin dashboard for a diagnostic center — and it's in active daily use, processing real patient bills.

## The problem

Diagnostic centers bill dozens of test types across walk-ins and multiple clinic locations. Doing that on paper or spreadsheets means slow checkouts, pricing errors, and no picture of revenue. The center needed billing that was fast at the front desk and legible to the owner.

## How it works

- **Frontend:** React — a billing screen built for speed of entry, because the person using it has a patient standing in front of them.
- **Backend:** Node.js with a REST API over **PostgreSQL** — relational integrity matters when the rows are money.
- **Catalog:** 47+ diagnostic tests with structured pricing.
- **Multi-clinic:** one platform, multiple locations, cleanly separated.
- **Analytics:** a revenue dashboard that has tracked **₹1,18,000+** in billing so far — the owner sees daily and cumulative revenue instead of guessing.

## What made it hard

Billing software has no tolerance for "mostly correct." Totals, catalog prices, and multi-clinic separation have to be right on every bill, and the UI has to be fast enough that the software never becomes the queue.

## Outcome

In production, used daily, tracking over ₹1,18,000 in real billing. When the software handles someone's revenue, "it works on my machine" stops being a sentence you can say.

**Need internal software your business can actually run on?** **[Get in touch →](/contact)**

---

## 6. Case study — `/projects/vigil-ai`

**Title tag:** Vigil AI: Agentic API Threat Detection with Isolation Forest — Case Study | Nikhil Sai
**Meta description:** Vigil AI combines an Isolation Forest anomaly model with a multi-agent Observe → Reason → Decide → Act loop to detect and respond to API abuse. Validated on 10,000+ simulated requests and launched on Product Hunt.
**Target searches:** API threat detection · API abuse detection machine learning · Isolation Forest anomaly detection API · agentic security tool

# Vigil AI: teaching an agent to watch your API

APIs get abused quietly — scraping, credential stuffing, enumeration — and pure ML anomaly detection has a known weakness: it flags things without understanding them. Vigil AI is my answer: an **agentic threat-detection platform** where an Isolation Forest model does the fast statistical filtering and a multi-agent loop does what an analyst would do next — look closer, reason, decide, act.

## How it works

The system runs a closed **Observe → Reason → Decide → Act** loop:

- **Observe:** API traffic flows through a FastAPI backend that extracts behavioral features per client.
- **Reason:** An **Isolation Forest** model scores anomalies, and rule-based confidence scoring separates "weird but fine" from "weird and hostile."
- **Decide:** The agent loop weighs the anomaly score against **offender memory** — a repeat offender at medium confidence is treated differently from a first-timer at the same score.
- **Act:** Confirmed abuse gets a response instead of a log line.

## Validation

I stress-tested the loop against **10,000+ simulated API requests** mixing normal traffic with abuse patterns, tuning until the agent's decisions matched what I'd want an analyst to do.

## Launch

Vigil AI launched publicly on **[Product Hunt](https://www.producthunt.com/products/vigil-ai/launches/vigil-ai)** — shipping a security tool to strangers is a different discipline from shipping coursework. Code on [GitHub](https://github.com/NSK-394).

This is the project where my two tracks meet: the security thinking from AppSec work and CTFs, and the agentic-systems engineering from my AI builds, in one codebase.

**Curious about the architecture, or want eyes on your API security?** **[Get in touch →](/contact)**

---

## 7. Case study — `/projects/splitwise-clone`

**Title tag:** Splitwise Clone — Full-Stack Expense Splitting App (React, Node, MongoDB) | Nikhil Sai
**Meta description:** A full-stack Splitwise-style expense splitter with JWT auth and a debt-simplification algorithm, self-deployed with Cloudflare Tunnel and Nginx on a VPS. Live at splitwise.nikhilsai.uk.
**Target searches:** Splitwise clone React Node · debt simplification algorithm · self-hosted full stack project · React Node expense splitter

# Splitwise, rebuilt from scratch — including the hard part

Most expense-splitter clones skip the feature that makes Splitwise clever: debt simplification. I didn't. This is a full-stack expense-splitting app whose core is an algorithm that collapses a messy web of who-owes-whom into the **minimum number of settlement transactions** — and it's live at [splitwise.nikhilsai.uk](https://splitwise.nikhilsai.uk).

## How it works

- **Frontend:** React — groups, expenses, balances, settlement suggestions.
- **Backend:** Node.js/Express with **JWT authentication** and MongoDB.
- **The algorithm:** computes net balances per person, then matches debtors to creditors so a group of six with fifteen IOUs settles in a handful of payments instead.

## The deployment is half the project

No Vercel, no managed hosting. The app is **self-deployed on a VPS behind Cloudflare Tunnel and Nginx Proxy Manager**, with PM2 keeping it alive. Building that pipeline taught me more than the app did — and it became the reusable deployment pattern behind my client systems, including the voice AI agent and Aria.

## Try it

It's live: **[splitwise.nikhilsai.uk](https://splitwise.nikhilsai.uk)** · Code on [GitHub](https://github.com/NSK-394).

**Want to talk full-stack or infra?** **[Get in touch →](/contact)**

---

## 8. About — `/about`

**Title tag:** About Nikhil Sai — Cybersecurity Student at SRMIST & AI Builder in Bengaluru
**Meta description:** Nikhil Sai is a B.Tech CS (Cybersecurity) student at SRMIST — CGPA 9.0 — currently an application security intern at BrainMint, ISC2 CC candidate, CTF competitor, and AI automation builder for real clients.
**Target searches:** Nikhil Sai cybersecurity · Nikhil Sai SRMIST · cybersecurity student Bengaluru · SRMIST computer science student portfolio

# About me

I'm Nikhil Sai — a second-year B.Tech Computer Science (Cybersecurity) student at **SRM Institute of Science and Technology, Kattankulathur** (CGPA 9.0), based in Bengaluru. The short version: I don't wait for the degree to do the work.

## What I'm doing right now

**Cybersecurity Developer Intern at BrainMint Pvt. Ltd.** (May–Oct 2026), doing application security testing on a production school ERP system — hunting XSS vulnerabilities, testing role-bypass flaws, and fixing the CodeQL Advanced pipelines across the backend, frontend, and mobile repos so automated scanning actually runs in CI/CD.

Alongside the internship, I'm studying for the **ISC2 Certified in Cybersecurity (CC)** exam, targeting July 2026.

## The other half

Since 2024 I've worked as a freelance developer and AI automation builder — real clients, recurring revenue, full ownership from first LinkedIn message to deployment and support. That's where the [voice AI agent](/projects/voice-ai-agent), [Aria](/projects/spacetric-aria), and the [billing dashboard](/projects/billing-dashboard) come from. Everything runs on infrastructure I manage myself: Hetzner VPS, Cloudflare Tunnel, Nginx, PM2.

## Security beyond the internship

- **B5CTF 2026** (BSides Bangalore Student CTF) with team CyberSyndicate — solved challenges across pwn, web (SSTI, CVE exploitation), forensics, and crypto.
- **Palo Alto Networks x AICTE Cybersecurity Virtual Internship** — simulated SOC workflows: threat detection, log analysis, incident response.
- **WiCyS SRMIST** member · **DEF CON Chennai** attendee.

## And some range

- **GCI World 2026, University of Tokyo (Matsuo-Iwasawa Lab)** — completed a telecom churn analysis project: a LightGBM model with ROI-optimized targeting.
- **Code Craft Chase 2.0 hackathon** — 3rd place with Team Centinels at SRMIST.
- **AICTE x EduSkills AI Deployment Internship** — 8 weeks of production AI training: Docker, Kubernetes, MLOps, advanced RAG.

## What I'm looking for

Cybersecurity and AI internships where interns get real responsibility — and select automation projects for businesses that want systems, not demos.

**[Get in touch →](/contact)** **[Download resume (PDF)](/resume.pdf)**

---

## 9. Skills & Tools — `/skills`

**Title tag:** Skills & Tools — Application Security, AI/RAG, Full-Stack, Infra | Nikhil Sai
**Meta description:** Nikhil Sai's toolkit: application security testing (CodeQL, XSS, role-bypass), AI and RAG systems (FastAPI, Qdrant, OpenAI, Claude, n8n), full-stack development (React, Node, PostgreSQL, MongoDB), and self-managed VPS infrastructure.
**Target searches:** application security testing CodeQL · FastAPI developer · n8n developer India · RAG developer skills

# Skills & tools

Everything below has shipped in a real project or been used in real security work — this is a list of what I use, not what I've heard of. The project links are the evidence.

## Security
**Application security testing · CodeQL · XSS & role-bypass testing · SOC operations · incident response · Kali Linux**
Used daily at BrainMint on a production ERP; sharpened in CTFs (pwn, web, forensics, crypto) and the Palo Alto SOC program. → [Vigil AI](/projects/vigil-ai)

## AI & automation
**Python · FastAPI · Claude & OpenAI APIs · RAG · Qdrant · LangChain · Vapi · Sarvam TTS · n8n · MCP · Isolation Forest**
The stack behind the [voice AI agent](/projects/voice-ai-agent), [Aria](/projects/spacetric-aria), and [Vigil AI](/projects/vigil-ai) — agents, retrieval, and automation pipelines that run unattended for real clients.

## Full-stack
**JavaScript · React · Node.js/Express · REST APIs · PostgreSQL · MongoDB · SQLite · Google Sheets API · Java · C++**
Production billing software and complete apps — → [billing dashboard](/projects/billing-dashboard), [Splitwise clone](/projects/splitwise-clone).

## Infrastructure & deployment
**VPS administration (Hetzner) · Docker · Nginx Proxy Manager · Cloudflare Tunnel · PM2 · Git · CI/CD**
Every project on this site is self-deployed and self-managed — no managed hosting doing the hard part for me.

## Credentials in progress
**ISC2 Certified in Cybersecurity (CC)** — candidate, exam targeted July 2026.

**[See the projects these built →](/projects)** **[Download resume (PDF)](/resume.pdf)**

---

## 10. Contact — `/contact`

**Title tag:** Contact Nikhil Sai — Hire for Security & AI Internships or Automation Projects
**Meta description:** Contact Nikhil Sai for cybersecurity/AI internship opportunities or to discuss an AI automation project for your business. Email, LinkedIn, GitHub, or WhatsApp — replies within a day.
**Target searches:** contact Nikhil Sai · hire AI developer Bengaluru · freelance automation developer India

# Let's talk

Whether you're hiring or you have a process that should be running itself, I'd like to hear from you. I reply within a day.

## If you're recruiting

I'm open to **cybersecurity and AI internships**. The fastest way to evaluate me: **[download my resume (PDF)](/resume.pdf)**, then skim the [billing dashboard](/projects/billing-dashboard) and [Vigil AI](/projects/vigil-ai) case studies — they show production quality and the security/AI overlap in practice.

## If you're a founder or business owner

I take on **select automation projects**: voice AI agents, RAG chatbots, and workflow automation like the [systems already running for my clients](/projects). Tell me what eats your team's hours; I'll tell you honestly whether it's automatable and what I'd build.

## Reach me

- **Email:** [nikhilsai151416@gmail.com](mailto:nikhilsai151416@gmail.com) — best for anything detailed
- **WhatsApp:** [Message me on WhatsApp](https://wa.me/917013079158) — fastest reply
- **LinkedIn:** [linkedin.com/in/nikhilsai151416](https://www.linkedin.com/in/nikhilsai151416/)
- **GitHub:** [github.com/NSK-394](https://github.com/NSK-394)

**[Download resume (PDF)](/resume.pdf)**

---

## Build notes (not page copy)

1. **Resume:** copy `C:\Users\NIKHIL\Downloads\K_Nikhil_Sai_Resume (1).pdf` into the site as `/resume.pdf`.
2. Spacetric's chat URL is named in the Aria case study but deliberately **not** a hyperlink.
3. The voice AI agent is presented as an **ongoing project** throughout (core loop proven in production testing; multi-tenant/multi-language is the active build), per Nikhil's confirmation.
4. Every case study ends with the contact CTA, per your choice; Home and About also carry the resume CTA for recruiters.
