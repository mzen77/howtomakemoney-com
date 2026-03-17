# aura-build-prompt.txt
Build a production-ready Astro + Keystatic website for **howtomakemoney.com** using the attached pack files as the single source of truth.

Critical build instructions:
- Preserve the uploaded homepage HTML as the visual source of truth: airy layout, strong hero, problem/solution framing, fit-criteria cards, featured guides grid, category cards, dark footer CTA, clean editorial feel, Plus Jakarta Sans, soft canvas background, cyan accent, rounded cards, minimal visual clutter.
- Use **Astro latest** with **Keystatic** for content editing.
- Follow file ownership rules strictly:
  - `SPEC.md` is canonical for routes, schema, requirements, seed content, SEO rules, legal requirements.
  - `CONTENT.md` owns all messaging, copy, tone, CTAs, and wording guidance.
  - `BRAND.json` owns tokens, design rules, assets, and media guidance.
  - `QA.md` owns verification and launch checks.
  - `CLAUDE.md` owns execution order and implementation workflow.
- Do not invent testimonials, logos, team bios, press mentions, reviews, awards, addresses, or performance claims.
- Build the quiz as a real, useful interactive tool with transparent scoring and recommendation logic, but keep it client-side and content-backed.
- Use Keystatic collections/singletons exactly as defined in `SPEC.md`.
- Seed the site with the provided content from `SPEC.md` so the first build renders fully populated pages.
- Keep JavaScript minimal outside the assessment flow and any necessary UI interactions.
- Ensure all key pages are editable via Keystatic where specified.
- Include legal pages, methodology page, and assessment results explanation.
- Respect search strategy, structured data, and indexing rules from `SPEC.md`.
- Use truthful editorial phrasing throughout. No earnings guarantees.

Primary outcome:
- A clean, conversion-aware content site that helps users discover suitable money-making methods, browse deep guides, take the assessment, and optionally join the email list for an action plan.

Deliverable:
- A working Astro + Keystatic site ready for local preview and deployment, with all routes, templates, schemas, seeded content, and assessment logic implemented within scope.

---

# CLAUDE.md
# Build Instructions — howtomakemoney.com

## File Read Order
1. `CLAUDE.md`
2. `SPEC.md`
3. `CONTENT.md`
4. `BRAND.json`
5. `QA.md`
6. `TOOLS.md` (if present)
7. `ideas.json`
8. `pack-manifest.json`

## Framework and CMS Assumptions
- Framework: Astro latest
- CMS: Keystatic latest
- Styling: implement using a maintainable token-driven approach aligned to `BRAND.json`
- Content source of truth: Keystatic content defined in `SPEC.md`
- Homepage visual direction: preserve uploaded homepage HTML structure and feel

## Execution Behavior Rules
- Treat `SPEC.md` as canonical for structure, routes, data model, and feature scope
- Treat `CONTENT.md` as canonical for all user-facing copy
- Treat `BRAND.json` as canonical for design tokens and component styling rules
- Do not fabricate proof elements
- Do not add routes not defined in `SPEC.md`
- Do not add CMS fields not defined in `SPEC.md` unless required for implementation plumbing and not editor-facing
- Prefer static generation where possible
- Keep client-side logic limited to the assessment experience and small UI interactions
- If something is unspecified, choose the simplest implementation that satisfies the spec and preserves editability

## Build Execution Sequence
### Phase 1 — Initialize
- Create Astro project structure
- Add Keystatic integration
- Set up global layout, fonts, metadata defaults, sitemap, and robots handling

### Phase 2 — Design Tokens
- Implement tokens from `BRAND.json`
- Create shared layout/container primitives
- Create reusable UI components for cards, buttons, inputs, badges, section headers, and editorial content blocks

### Phase 3 — Content Model
- Implement `keystatic.config.ts` directly from `SPEC.md`
- Create all singletons and collections
- Add initial seeded entries from `SPEC.md`

### Phase 4 — Routing Skeleton
- Create all routes from `SPEC.md`
- Wire static and dynamic pages
- Ensure no undefined routes remain in navigation or footer

### Phase 5 — Homepage
- Recreate the uploaded homepage structure and interaction style
- Populate homepage from Keystatic singletons/relationships where defined
- Preserve the hero, problem/solution, fit criteria, featured guides, categories, and footer CTA sequence

### Phase 6 — Content Templates
- Build guide index and guide detail templates
- Build category index and category detail templates
- Build methodology, about, privacy, terms, and contact pages
- Build assessment landing and results flow

### Phase 7 — Assessment Logic
- Implement client-side assessment form and scoring logic
- Map answers to method/category data per `SPEC.md`
- Show transparent “why this matches” reasoning
- Support sharable but non-auth accountless results state if feasible via query/local storage only

### Phase 8 — SEO and Metadata
- Apply page-level metadata
- Add schema markup as defined in `SPEC.md`
- Implement canonical, noindex, and internal linking rules

### Phase 9 — Forms and Conversion
- Implement newsletter/action-plan signup form UI
- Implement contact form UI and submission handling
- Add consent language and success/error states

### Phase 10 — QA Fix Pass
- Run checks from `QA.md`
- Resolve blockers and majors
- Remove placeholders that violate the placeholder policy

### Phase 11 — Final Handoff
- Ensure project runs locally
- Ensure editor can manage content through Keystatic
- Confirm seeded content renders across all templates
- Prepare clean preview-ready build

## Final Deliverable Definition
A preview-ready Astro + Keystatic website for howtomakemoney.com with:
- all specified routes
- working content models
- seeded content
- assessment tool flow
- legal pages
- SEO foundations
- brand-consistent UI
- no fabricated trust content

---

# SPEC.md
# Spec — howtomakemoney.com

# Project Summary
howtomakemoney.com is a content-led website built around a guided assessment that helps users identify money-making methods suited to their real constraints and goals. The site combines long-form editorial guides, category exploration, transparent evaluation criteria, and optional email capture for follow-up action plans.

# Business Model
Explicitly provided business model: **Content / Affiliate**.

# Primary Conversion Goal
Primary conversion: complete the assessment and submit an email address to receive a tailored action plan.

Secondary conversions:
- browse into a relevant long-form guide
- join the general email list from sitewide CTAs

# Target Audience
Adults who want practical ways to earn additional or replacement income but feel overwhelmed by generic advice, especially career transitioners, time-constrained adults, and people whose local circumstances materially affect what income paths are realistic.

# Core Site Purpose
Help visitors narrow down viable money-making methods, understand why those methods fit, and take a concrete next step through detailed guides and optional email follow-up.

# Sitemap / Routes
- `/` — homepage; overview, problem/solution framing, featured guides, categories, CTA to assessment
- `/assessment` — assessment landing and interactive questionnaire
- `/assessment/results` — results experience driven by client-side state/query persistence with explanation of fit
- `/guides` — guide index page
- `/guides/[slug]` — long-form guide detail page
- `/categories` — category index page
- `/categories/[slug]` — category detail page listing related guides and methods
- `/methodology` — explains how methods are evaluated and matched
- `/about` — site purpose and editorial approach
- `/contact` — contact form and contact guidance
- `/privacy-policy` — privacy page
- `/terms` — terms page

# Content Editing Model (Keystatic Schema)
## Singletons
### `siteSettings`
- `siteName` — text, required
- `siteUrl` — text, required
- `defaultTitle` — text, required
- `defaultDescription` — textarea, required
- `primaryCtaLabel` — text, required
- `secondaryCtaLabel` — text, required
- `newsletterHeading` — text, required
- `newsletterDescription` — textarea, required
- `newsletterConsentLabel` — text, required
- `contactEmail` — text, required
- `footerNav` — array of objects `{ label: text, href: text }`, required

### `homepage`
- `heroEyebrow` — text, optional
- `heroTitle` — text, required
- `heroDescription` — textarea, required
- `heroPrimaryCta` — text, required
- `heroSecondaryCta` — text, required
- `problemHeading` — text, required
- `problemBody` — textarea, required
- `solutionHeading` — text, required
- `solutionBody` — textarea, required
- `criteriaHeading` — text, required
- `criteriaItems` — array of objects `{ title: text, description: textarea, icon: select }`, min 4
- `roadmapHeading` — text, required
- `roadmapSteps` — array of objects `{ stepLabel: text, title: text, description: textarea }`, min 3
- `featuredGuideHeading` — text, required
- `featuredGuideSlugs` — array of relationship references to `guides`, min 3
- `categoryHeading` — text, required
- `featuredCategorySlugs` — array of relationship references to `categories`, min 2

### `methodologyPage`
- `title` — text, required
- `intro` — textarea, required
- `criteria` — array of objects `{ name: text, description: textarea, weightNote: text }`, min 5
- `matchingExplanation` — markdown, required
- `disclaimer` — markdown, required

### `aboutPage`
- `title` — text, required
- `body` — markdown, required

### `contactPage`
- `title` — text, required
- `intro` — textarea, required
- `formSuccessMessage` — text, required
- `formErrorMessage` — text, required

### `privacyPolicy`
- `title` — text, required
- `body` — markdown, required

### `termsPage`
- `title` — text, required
- `body` — markdown, required

## Collections
### `categories`
- `title` — text, required
- `slug` — slug, required, unique
- `description` — textarea, required
- `shortLabel` — text, required
- `icon` — select, required
- `introBody` — markdown, required
- `featured` — checkbox, required
- `sortOrder` — number, required
- `seoTitle` — text, required
- `seoDescription` — textarea, required

### `methods`
- `title` — text, required
- `slug` — slug, required, unique
- `summary` — textarea, required
- `category` — relationship to `categories`, required
- `format` — select: `online`, `offline`, `hybrid`, required
- `timeToFirstIncome` — select: `same_week`, `within_month`, `one_to_three_months`, `longer_term`, required
- `startupCost` — select: `none`, `under_100`, `100_to_500`, `500_plus`, required
- `skillLevel` — select: `beginner`, `intermediate`, `advanced`, required
- `locationFlexibility` — select: `anywhere`, `urban_biased`, `local_market_needed`, required
- `physicalDemand` — select: `low`, `moderate`, `high`, required
- `riskLevel` — select: `low`, `medium`, `high`, required
- `incomeType` — select: `side_income`, `part_time`, `full_time_path`, required
- `bestFor` — array of text, min 2
- `notIdealFor` — array of text, min 2
- `whyItWorks` — markdown, required
- `gettingStarted` — markdown, required
- `affiliateNote` — text, optional
- `relatedGuide` — relationship to `guides`, required
- `featured` — checkbox, required

### `guides`
- `title` — text, required
- `slug` — slug, required, unique
- `excerpt` — textarea, required
- `category` — relationship to `categories`, required
- `heroKicker` — text, optional
- `publishDate` — date, required
- `readTime` — number, required
- `featured` — checkbox, required
- `assessmentRelevant` — checkbox, required
- `coverImage` — image, optional
- `seoTitle` — text, required
- `seoDescription` — textarea, required
- `body` — markdown, required
- `relatedMethods` — array of relationship references to `methods`, min 1
- `keyTakeaways` — array of text, min 3

### `newsletterOffers`
- `title` — text, required
- `slug` — slug, required, unique
- `description` — textarea, required
- `deliveryType` — select: `email_series`, `pdf`, required
- `priceLabel` — text, required
- `audienceNote` — textarea, required
- `active` — checkbox, required

## Editable vs code/config
Editable in Keystatic:
- all page copy and editorial content
- homepage featured guide/category selections
- methodology content
- all categories, methods, guides, newsletter offers
- sitewide CTA labels and footer nav

Stored in code/config:
- assessment scoring rules and answer weights
- static navigation behavior
- form integration keys
- schema generation helpers
- local storage handling for results persistence

## Content structure notes
- Each `method` must belong to one `category` and one `relatedGuide`
- Each guide can reference multiple methods
- Homepage featured guides/categories are manually curated
- Results page uses `methods` collection as the recommendation source of truth
- If fewer than 3 method matches qualify, show best-fit ranked methods anyway with a note that users can retake the assessment
- Empty category pages must still render intro copy even if no guides are assigned
- Methods are not required to have standalone public detail routes in this version; they surface within assessment results and guide relationships

# Core Requirements
1. Build a homepage that matches the uploaded homepage structure and tone: hero, problem/solution explanation, fit criteria cards, roadmap steps, featured guides, category exploration, and email CTA footer.
2. Implement a multi-step client-side assessment on `/assessment` covering at minimum: available hours, starting capital, existing skills confidence, preferred work format, location context, physical activity tolerance, risk tolerance, and income goal.
3. Persist assessment responses locally so users can revisit results without re-entering answers on the same device.
4. Implement `/assessment/results` to rank methods from the `methods` collection using transparent rule-based matching, then display the top 3 to 5 methods.
5. Each result card must explain “why this matches” using readable summaries derived from answer-to-method attribute alignment.
6. Results page must link users into the most relevant `guides/[slug]` content tied to each recommended method.
7. Include a clear disclaimer near results that recommendations are informational, not guarantees of earnings or suitability.
8. Build a guide index page with filtering by category and format using lightweight client-side controls or URL params without requiring a backend.
9. Build guide detail pages optimized for long-form reading with table-of-contents support generated from markdown headings.
10. Render related methods and related guides blocks on guide pages where content relationships exist.
11. Build category index and category detail pages that help users browse by broad path type rather than by hype-driven claims.
12. Build a methodology page that clearly explains evaluation criteria, matching logic at a human-readable level, and editorial boundaries.
13. Implement an email capture form in the footer CTA and optionally on assessment/results pages with consent language supplied from content.
14. Provide a contact page with a working form UI, validation, and configurable submission endpoint.
15. Ensure all forms have success/error states and graceful no-JS fallback messaging where practical.
16. Use Astro’s static-first rendering for all editorial pages; only hydrate the assessment and lightweight UI filters that need interactivity.
17. Implement canonical metadata, Open Graph basics, sitemap output, and robots directives aligned to the search strategy below.
18. Add JSON-LD schema only where truthful and supported by visible content.
19. Ensure the design system preserves the uploaded homepage’s soft editorial aesthetic, spacing, and cyan-accent hierarchy.
20. Keep the implementation free of fake social proof, fake data, fake counts, or unverified earning statements.

# Search Strategy
**Dominant search intent**  
Users are looking for practical, trustworthy guidance on ways to make money and want help narrowing options based on their circumstances rather than reading generic listicles.

**SEO defaults**  
Every indexable page needs a unique title and meta description, semantic heading structure, descriptive internal anchor text, alt text for meaningful images, clean URLs, fast loading, and minimal JS.

**Page-type keyword targeting**
- Homepage `/` — target broad intent around “how to make money” and “best ways to make money” with strong framing toward personalized fit and realistic guidance.
- Assessment `/assessment` — target “find the best side hustle for me”, “which income stream fits me”, “money making quiz”, and similar assessment-intent queries.
- Results `/assessment/results` — not intended as a primary landing page; optimize for usability and conversion from assessment completion rather than search acquisition.
- Guides index `/guides` — target “money making guides”, “ways to make money guides”, and browsing intent across methods.
- Guide detail `/guides/[slug]` — target long-tail intent for specific situations and constraints, such as small town income options, low-cost earning methods, online vs offline earning, and choosing a side hustle.
- Categories index `/categories` — target broad exploration queries around online, offline, local, flexible, and skills-based earning categories.
- Category detail `/categories/[slug]` — target comparative and thematic intent for each path family.
- Methodology `/methodology` — target trust and evaluation queries such as “how do you evaluate side hustles” and support E-E-A-T style transparency without overstating authority.
- About / Contact / legal pages — support trust, entity clarity, and site completeness rather than primary ranking.

**Structured data / schema rules**
- Use `WebSite` schema for the site.
- Use `Organization` only for basic site identity; do not fabricate founding dates, employee counts, ratings, or office details.
- Use `CollectionPage` for guide index and category index.
- Use `Article` for guide detail pages with truthful author/publisher fields only if those entities are actually present on-page; otherwise keep schema minimal.
- Use `BreadcrumbList` on guide and category detail pages.
- Do not use `FAQPage` unless FAQs are visibly rendered on the page.
- Do not mark up reviews, ratings, or prices unless those elements genuinely exist and are maintained.

**AI search / citation optimization**
- Open guides with direct answer-first summaries.
- Use H2s and H3s that mirror real user questions and decision points.
- Include explicit definitions, constraint-based recommendations, and plain-language tradeoff summaries.
- Keep methodology and results explanations quotable, specific, and transparent.
- Attribute earnings ranges or market observations only when supported by named third-party references added editorially.

**Programmatic SEO rules**  
Not applicable for this project.

**Indexing / canonical rules**
- Index homepage, assessment landing, guide index, guide details, category index, category details, methodology, about, contact, privacy policy, and terms.
- Noindex `/assessment/results` by default because content is personalized, state-dependent, and likely thin/unshareable without context.
- Filter states on `/guides` should canonicalize to the base index unless a dedicated server-rendered filtered landing page exists, which is out of scope.
- Avoid generating tag archives or pagination URLs in this version.

**Internal linking strategy**
- Homepage links to assessment, featured guides, and category pages.
- Guide pages link to related methods and relevant category pages.
- Category pages link to relevant guides and the assessment.
- Methodology page links to the assessment and relevant guide examples.
- Assessment results link to the most relevant guides for each recommended method.
- Footer links to methodology and core trust/legal pages.

**Performance requirements**
- Target strong Core Web Vitals with static rendering for editorial pages.
- Optimize images and avoid decorative heavy media.
- Lazy-load non-critical assets.
- Minimize third-party scripts and hydrate only the assessment and lightweight filters.
- Use system performance-friendly transitions and avoid complex animation libraries.

# Legal / Compliance Requirements
- Include privacy policy and terms pages.
- Include contact page.
- Include clear editorial/affiliate disclosure language where affiliate recommendations appear or may appear.
- Include no-income-guarantee wording on assessment and guide templates where relevant.
- Make consent language visible for email signup forms.
- Do not present recommendations as financial, legal, or career advice.

# Dependencies / Services
- Astro
- Keystatic
- Form handling service compatible with static sites, such as Formspree or Netlify Forms
- Basic analytics if implemented, limited to privacy-consistent site usage tracking
- Local storage for assessment persistence

# Seed Content
## Singleton: `siteSettings`
- `siteName`: howtomakemoney.com
- `siteUrl`: https://howtomakemoney.com
- `defaultTitle`: Honest, Tailored Income Guidance
- `defaultDescription`: Discover realistic ways to make money based on your time, budget, skills, and location. Take the assessment, explore detailed guides, and build an action plan that fits your life.
- `primaryCtaLabel`: Start the Assessment
- `secondaryCtaLabel`: Browse Guides
- `newsletterHeading`: Get your custom action plan.
- `newsletterDescription`: Join the email list for a tailored action plan, practical follow-ups, and carefully selected resources related to the income paths you explore.
- `newsletterConsentLabel`: I agree to receive emails about money-making guides, action plans, and related resources. I understand I can unsubscribe at any time.
- `contactEmail`: hello@howtomakemoney.com
- `footerNav`:
  - `{ label: "About Us", href: "/about" }`
  - `{ label: "Guides", href: "/guides" }`
  - `{ label: "Methodology", href: "/methodology" }`
  - `{ label: "Privacy Policy", href: "/privacy-policy" }`
  - `{ label: "Terms", href: "/terms" }`

## Singleton: `homepage`
- `heroEyebrow`: Personalized pathway finder
- `heroTitle`: Realistic income. Tailored to you.
- `heroDescription`: Discover the best ways to make money based on your time, skills, starting budget, and real-world constraints. Take a guided assessment, see your best-fit options, and move forward with a clearer plan.
- `heroPrimaryCta`: Start the Assessment
- `heroSecondaryCta`: Browse Guides
- `problemHeading`: The Problem
- `problemBody`: Generic money-making advice rarely works because it ignores your reality. The right path depends on how much time you have, what you can spend, what you're good at, and whether your local situation creates limits or opportunities.
- `solutionHeading`: The Solution
- `solutionBody`: We match you with paths that fit your actual life. Instead of pushing the same list to everyone, the site highlights methods that align with your inputs and explains why they were recommended.
- `criteriaHeading`: We find the right fit based on...
- `criteriaItems`:
  - `{ title: "Time Available", description: "Whether you have a few spare hours, consistent evenings, or room to build something larger.", icon: "clock" }`
  - `{ title: "Starting Capital", description: "From no-cost options to methods that need some upfront investment.", icon: "wallet" }`
  - `{ title: "Existing Skills", description: "Your experience level affects which paths are realistic now versus later.", icon: "star" }`
  - `{ title: "Location & Logistics", description: "Some methods work anywhere; others depend on local demand, transport, or community access.", icon: "map" }`
- `roadmapHeading`: A personalized roadmap.
- `roadmapSteps`:
  - `{ stepLabel: "Step 1", title: "Answer a few practical questions", description: "Tell us about your available time, budget, preferences, and constraints." }`
  - `{ stepLabel: "Step 2", title: "See your best-fit methods", description: "Get a shortlist of realistic options ranked by fit, not hype." }`
  - `{ stepLabel: "Step 3", title: "Follow a guide and next-step plan", description: "Use the linked guide to understand tradeoffs, setup steps, and what to do first." }`
- `featuredGuideHeading`: Featured Guides & Insights
- `featuredGuideSlugs`:
  - `best-ways-to-make-money-in-a-small-town`
  - `low-cost-ways-to-start-earning-with-10-hours-a-week`
  - `online-vs-offline-income-what-fits-you-best`
  - `how-to-choose-a-side-hustle-youll-actually-stick-with`
- `categoryHeading`: Explore Core Categories
- `featuredCategorySlugs`:
  - `digital-remote-methods`
  - `offline-local-methods`

## Singleton: `methodologyPage`
- `title`: How We Evaluate Methods
- `intro`: Every income method on this site is assessed against practical constraints, not hype. We look at startup cost, time to first income, skill barrier, location dependence, physical demand, risk level, and whether a method is better suited to side income or a longer-term transition.
- `criteria`:
  - `{ name: "Time to first income", description: "How quickly someone might realistically earn their first dollars after getting started.", weightNote: "Weighted heavily for users who need near-term income." }`
  - `{ name: "Startup cost", description: "Whether the method can be started with no budget, a small budget, or meaningful upfront investment.", weightNote: "Weighted heavily for users with limited cash." }`
  - `{ name: "Skill barrier", description: "How much existing experience or training is usually needed to get traction.", weightNote: "Lower-barrier methods surface more often for beginners." }`
  - `{ name: "Location fit", description: "Whether the method works from anywhere or relies on local population, transport, or market conditions.", weightNote: "Important for rural or small-town users." }`
  - `{ name: "Risk and stability", description: "How uncertain the income path is and how much variability users should expect.", weightNote: "Weighted more for risk-averse users." }`
- `matchingExplanation`: The assessment does not try to predict your income. It compares your answers to the attributes assigned to each method in our editorial database and ranks options that appear most compatible.

A strong match usually means several things line up at once: the method fits your available time, your starting budget, your preferred way of working, and the level of uncertainty you're willing to tolerate.

If your life changes, your best-fit options can change too. That is why the assessment is meant to be retaken as your schedule, savings, skills, or goals evolve.
- `disclaimer`: This site provides educational information only. Recommendations are not financial, legal, tax, career, or investment advice, and they are not guarantees of earnings or suitability. Any affiliate relationships should be disclosed where relevant.

## Singleton: `aboutPage`
- `title`: About howtomakemoney.com
- `body`: howtomakemoney.com is a content-first site built to help people sort through money-making options more realistically.

Too much advice in this space treats every reader the same. This site takes a different approach: it organizes methods around real constraints like time, budget, skill level, local access, and risk tolerance.

The goal is simple: help readers narrow down options, understand tradeoffs, and take a sensible next step.

The site includes long-form guides, category pages, and an assessment designed to point readers toward methods that may fit their circumstances better than generic lists.

Nothing on this site should be treated as a promise of earnings. Income outcomes vary based on effort, market conditions, experience, location, and many other factors.

## Singleton: `contactPage`
- `title`: Contact
- `intro`: Have a question, correction, partnership inquiry, or suggestion for a guide we should publish? Use the form below and include as much detail as possible.
- `formSuccessMessage`: Thanks — your message has been sent.
- `formErrorMessage`: Sorry, something went wrong. Please try again or email us directly.

## Singleton: `privacyPolicy`
- `title`: Privacy Policy
- `body`: ## Overview

This site may collect information you voluntarily submit through forms, such as your email address or contact message details.

## Email signups

If you join an email list or request an action plan, your email address may be used to send the requested content and related follow-up emails. You can unsubscribe at any time using the link in those emails.

## Analytics

This site may use basic analytics to understand page visits and improve content. Analytics should not be used to fabricate audience size or claims.

## Cookies and local storage

The assessment may store your answers locally on your device so you can revisit your results more easily. This local storage is used for site functionality.

## Third-party services

Forms, email delivery, analytics, and other technical functions may be handled by third-party services. Those services process data according to their own policies.

## Your choices

If you want to ask about submitted information or request deletion where applicable, contact the site using the contact page or listed email address.

## Updates

This policy may be updated over time as the site changes.

## Singleton: `termsPage`
- `title`: Terms of Use
- `body`: ## Use of the site

By using this site, you agree to use the content for informational and educational purposes only.

## No guarantees

The site does not guarantee earnings, business results, employment outcomes, or suitability of any method discussed.

## Not professional advice

Nothing on this site is financial, legal, tax, investment, or career advice.

## Intellectual property

Site content, design, and original editorial material may not be republished in full without permission.

## Third-party links

The site may link to third-party products, platforms, or services. Those third parties are responsible for their own claims, policies, and performance.

## Limitation of liability

Use of the site is at your own risk. The site is not liable for decisions you make based on informational content provided here.

## Changes

These terms may be updated as the site evolves.

## Collection: `categories`
- `digital-remote-methods`
  - `title`: Digital & Remote Methods
  - `slug`: digital-remote-methods
  - `description`: Flexible online and remote-friendly earning paths that can often be started from home.
  - `shortLabel`: Digital & Remote
  - `icon`: laptop
  - `introBody`: Methods in this category tend to offer location flexibility, but they vary widely in skill requirements, competition, and time to first income.
  - `featured`: true
  - `sortOrder`: 1
  - `seoTitle`: Digital and Remote Methods to Make Money
  - `seoDescription`: Explore remote-friendly ways to make money, from freelancing and digital services to flexible online income paths.
- `offline-local-methods`
  - `title`: Offline & Local Methods
  - `slug`: offline-local-methods
  - `description`: Earning paths that depend more on local demand, physical presence, transport, or community access.
  - `shortLabel`: Offline & Local
  - `icon`: shop
  - `introBody`: Offline and local methods can be faster to start for some people, especially where community demand is clear and competition is manageable.
  - `featured`: true
  - `sortOrder`: 2
  - `seoTitle`: Offline and Local Ways to Make Money
  - `seoDescription`: Browse practical offline and local ways to make money based on your area, availability, and starting resources.
- `flexible-side-income`
  - `title`: Flexible Side Income
  - `slug`: flexible-side-income
  - `description`: Methods suited to evenings, weekends, irregular schedules, or lower weekly time commitments.
  - `shortLabel`: Flexible Side Income
  - `icon`: clock
  - `introBody`: These methods are often attractive to people balancing a job, caregiving, or other commitments, but consistency still matters.
  - `featured`: false
  - `sortOrder`: 3
  - `seoTitle`: Flexible Side Income Ideas
  - `seoDescription`: Find flexible side income ideas that can fit around a busy schedule and realistic time constraints.

## Collection: `methods`
- `local-service-arbitrage`
  - `title`: Local Service Arbitrage
  - `slug`: local-service-arbitrage
  - `summary`: Find local demand for a simple service, sell the job, and outsource fulfillment while managing customer communication and quality.
  - `category`: offline-local-methods
  - `format`: hybrid
  - `timeToFirstIncome`: within_month
  - `startupCost`: under_100
  - `skillLevel`: beginner
  - `locationFlexibility`: local_market_needed
  - `physicalDemand`: low
  - `riskLevel`: medium
  - `incomeType`: part_time
  - `bestFor`:
    - People comfortable talking to customers
    - Small towns with visible service gaps
  - `notIdealFor`:
    - People who dislike coordination work
    - Anyone seeking fully passive income quickly
  - `whyItWorks`: This method can work because local customers often care more about reliability and responsiveness than branding. If demand exists and fulfillment can be sourced dependably, the operator’s value is coordination and trust.
  - `gettingStarted`: Start by identifying a narrow service people already buy, such as lawn care, junk removal, or simple cleaning. Validate local demand before building a full offer. Focus first on clear communication, quoting, and reliable fulfillment.
  - `affiliateNote`: Optional future affiliate opportunities may include CRM, scheduling, or local business software tools.
  - `relatedGuide`: best-ways-to-make-money-in-a-small-town
  - `featured`: true
- `freelance-specialized-service`
  - `title`: Freelance Specialized Service
  - `slug`: freelance-specialized-service
  - `summary`: Offer a marketable service such as copywriting, design, bookkeeping, editing, or technical implementation to clients directly.
  - `category`: digital-remote-methods
  - `format`: online
  - `timeToFirstIncome`: within_month
  - `startupCost`: none
  - `skillLevel`: intermediate
  - `locationFlexibility`: anywhere
  - `physicalDemand`: low
  - `riskLevel`: medium
  - `incomeType`: part_time
  - `bestFor`:
    - People with usable professional skills
    - Career transitioners seeking client-based income
  - `notIdealFor`:
    - People unwilling to do outreach
    - Beginners with no saleable skill yet
  - `whyItWorks`: Freelancing can produce income relatively quickly when someone already has a skill that solves a real business problem. The main challenge is positioning and client acquisition, not platform sign-up alone.
  - `gettingStarted`: Choose one clear service, define the outcome it creates, assemble 2 to 3 simple proof samples of work quality, and begin direct outreach or profile-based lead generation.
  - `affiliateNote`: Optional future affiliate opportunities may include invoicing, portfolio, or proposal tools.
  - `relatedGuide`: how-to-choose-a-side-hustle-youll-actually-stick-with
  - `featured`: true
- `reselling-flips`
  - `title`: Reselling and Local Flips
  - `slug`: reselling-flips
  - `summary`: Buy underpriced goods locally or online and resell them for a margin through marketplaces or local buyers.
  - `category`: offline-local-methods
  - `format`: hybrid
  - `timeToFirstIncome`: same_week
  - `startupCost`: under_100
  - `skillLevel`: beginner
  - `locationFlexibility`: urban_biased
  - `physicalDemand`: moderate
  - `riskLevel`: medium
  - `incomeType`: side_income
  - `bestFor`:
    - People who enjoy deal spotting
    - Users wanting a low-cost testable method
  - `notIdealFor`:
    - Anyone without storage space
    - People who dislike variable margins
  - `whyItWorks`: Reselling can produce quick feedback because inventory can often be sourced and listed fast. Success depends on disciplined buying, understanding local demand, and avoiding emotional purchases.
  - `gettingStarted`: Pick one product niche, study sold listings, set a strict buying limit, and prioritize fast-turning items over speculative inventory.
  - `affiliateNote`: Optional future affiliate opportunities may include shipping, listing, or sourcing tools.
  - `relatedGuide`: low-cost-ways-to-start-earning-with-10-hours-a-week
  - `featured`: true
- `content-site-building`
  - `title`: Content Site Building
  - `slug`: content-site-building
  - `summary`: Build a niche content site around a focused topic and monetize through affiliate offers, ads, or digital products over time.
  - `category`: digital-remote-methods
  - `format`: online
  - `timeToFirstIncome`: longer_term
  - `startupCost`: 100_to_500
  - `skillLevel`: intermediate
  - `locationFlexibility`: anywhere
  - `physicalDemand`: low
  - `riskLevel`: medium
  - `incomeType`: full_time_path
  - `bestFor`:
    - People willing to publish consistently
    - Users comfortable with delayed payoff
  - `notIdealFor`:
    - Anyone needing immediate income
    -