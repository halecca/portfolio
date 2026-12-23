# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Angular 22.3.4 (latest stable at build time). Rendering mode delegated to the agent: static site generation with prerender (`@angular/build:application` + outputMode static), chosen because every page is public, identical for every visitor, and a prerendered HTML file gives recruiters a page that renders before JS, ranks in search, and costs nothing to host on any static host.

## Users

Hiring managers, tech leads, and recruiters at Spanish and European product companies who receive a CV or LinkedIn link and want to see what Alexander actually built before a call. They arrive from a link, on a phone as often as a desktop, with two to three minutes to decide whether to reply.

Second audience: other developers who reach the site through a shared link and want the technical detail of the Touristely architecture.

## Product Purpose

A personal portfolio for Alexander Echavarria Calle, full stack developer in Madrid. It exists to replace a list of technologies with evidence: a real, running travel search product he built and maintains, described down to how it works. Success is a recruiter or tech lead who understands within one screen what he does and opens Touristely or writes to him.

## Positioning

Most portfolios show a stack list and screenshots. This one shows the engineering behind a live product: a NestJS API that scrapes eighteen travel sites through isolated Playwright browser pools, a scored fallback chain that decides which source answers first, and a single search that returns flights, stays, trains, buses, cars and activities together. The mechanism, not the tool names, is the claim.

## Operating Context

The site is read on a phone in a queue, or on a laptop during a hiring review. It links outward to the live product, the LinkedIn profile, and email. No login, no account, no data entry beyond the mailto link. Content lives in the repository and is edited by Alexander.

## Capabilities and Constraints

Verified facts available for the page:

- Name: Alexander Echavarria Calle. Location: Madrid, Spain.
- Current role: MindDen, client CFP Juan XXIII. LinkedIn headline: "Full Stack Software Developer | AI-Driven Development | +6 Años".
- LinkedIn: https://es.linkedin.com/in/alexanderechavarriacalle (376 followers at the time of writing).
- Email: alex.haec.4711@gmail.com.
- Product: Touristely, https://touristely.com. Repo `/Users/alex/projects/tly-project/`.
- Touristely stack: Angular 22 frontend with SSR, PrimeNG, NestJS backend, PostgreSQL with TypeORM, Redis and BullMQ queues, Strapi CMS, Docker Compose deployment, Sentry, Zod, Vitest.
- Touristely scraping: `playwright-core` over CDP to Browserless, eighteen collectors plus HTTP-only sources (Ryanair, Kiwi GraphQL, Xotelo, Trainline, DiscoverCars, Civitatis, Musement, Tiqets, ComparaBUS, Alsa and others), two isolated browser pools so offer cron jobs never starve interactive searches, per-context proxy rotation and fingerprinting, and a scoring model that orders collectors by success rate, speed, and yield.
- Repository scale: 747 commits on the main branch between 2025-08-07 and 2025-12-21.

Constraints and deliberate decisions:

- Single language: Spanish.
- No portrait photograph. Identity is typographic.
- Only verifiable content. No invented metrics, testimonials, clients, or projects. Where a number is not verified it is not shown.
- Contact is a mailto link; there is no form and no backend.

Undecided: the public domain the site will live on. Structured data and canonical URLs therefore use a placeholder constant in one file.

## Brand Commitments

- Name presented in full: Alexander Echavarria Calle.
- No logo, no monogram, no avatar was requested. The site presents the name as text.
- The owner chose a minimalist, elegant, and striking direction without naming a reference product.

## Evidence on Hand

- `/Users/alex/projects/tly-project/README.md`: Touristely feature list, collector architecture summary, stack, deployment.
- `/Users/alex/projects/tly-project/apps/backend/COLLECTORS.md`: the two scraping pipelines, the fallback chain per travel component, HTTP-first sources, pool isolation.
- `/Users/alex/projects/tly-project/apps/frontend/package.json` and `apps/backend/package.json`: exact dependency lists.
- https://touristely.com: live product, public.
- https://es.linkedin.com/in/alexanderechavarriacalle: public profile. Only the headline, location, and current company are visible to a logged-out visitor; the full experience and education history are not available and must not be reconstructed from memory.

Absences future work must not fabricate: employment dates, education, certifications, client names beyond the one on LinkedIn, performance numbers, user counts, testimonials, and any project other than Touristely.

## Product Principles

1. Show the mechanism, not the stack list. A claim about engineering is backed by how the system actually works.
2. Every statement is checkable against the repository or the live product. Nothing is inferred.
3. One screen answers "who is this and what did he build" before any scrolling.
4. The visitor is on a phone with limited attention; the page earns its length or gets cut.
5. The work is the focal point. The interface recedes.

## Accessibility & Inclusion

Target WCAG 2.2 AA: contrast on every text and control, full keyboard operation with a visible focus ring, reduced-motion support, and no information carried by colour alone.
