# QA — howtomakemoney.com

# QA Philosophy

- Quality over completeness theater.
- Truthfulness is mandatory across all pages, components, metadata, and structured data.
- Prefer omission over fabricated detail.
- If a claim, proof point, or identity element cannot be verified, remove it.
- Critical issues must block launch, even if the site is otherwise functional or visually polished.
- QA should verify implementation against SPEC.md, CONTENT.md, and BRAND.json without duplicating their owned details.

# Severity Levels

- **Blocker** — Must be fixed before the site is launch-ready or publicly accessible.
- **Major** — Serious issue that should be fixed before launch unless intentionally deferred with explicit approval.
- **Minor** — Non-critical polish issue or improvement that does not undermine trust, legality, or core usability.

# Truthfulness / No-Fake-Content Checks

- **[Blocker]** No fake testimonials, reader quotes, or success stories.
- **[Blocker]** No fabricated earnings claims, traffic numbers, subscriber counts, ratings, or usage stats.
- **[Blocker]** No fake “featured in,” media mentions, awards, badges, or certifications.
- **[Blocker]** No fake partner, merchant, or customer logos.
- **[Blocker]** No invented case studies, experiments, or income reports presented as real.
- **[Blocker]** No fake founder/team bios, profile photos, credentials, or author expertise claims.
- **[Blocker]** No fake addresses, phone numbers, business registrations, or support channels.
- **[Blocker]** No fake screenshots of dashboards, payouts, analytics, or platform interfaces presented as evidence.
- **[Blocker]** No misleading “best,” “guaranteed,” “proven,” or “risk-free” claims unless defensible and contextualized.
- **[Major]** Affiliate recommendations must reflect actual editorial positioning, not disguised ad copy.
- **[Major]** Comparisons and rankings must not imply testing or firsthand use if that did not occur.
- **[Major]** Any income-related content must avoid implying guaranteed results and should include reasonable context/disclaimer language.
- **[Major]** “Updated” dates should be real and tied to actual content review, not auto-refreshed deceptively.

# Placeholder Policy Checks

- **[Blocker]** No placeholder copy, sample proof, fake review cards, fake author details, or demo metrics in public launch builds.
- **[Blocker]** Preview-only placeholders must not be reachable on production routes.
- **[Major]** Internal placeholders must be clearly identifiable during development and not styled to resemble final proof.
- **[Major]** Temporary images, icons, and article thumbnails must be replaced or intentionally removed before launch.
- **[Major]** Empty sections created by templates should be removed rather than padded with thin filler.
- **[Minor]** Draft labels or editorial notes should not appear on public pages unless intentionally part of workflow.

# Legal / Compliance Checks

- **[Blocker]** Privacy Policy page exists and is linked in the footer.
- **[Blocker]** Terms of Service page exists and is linked in the footer.
- **[Blocker]** Contact page exists and presents a real, intentional contact method.
- **[Blocker]** Affiliate disclosure is present where affiliate links exist and is easy to find/read.
- **[Blocker]** FTC-style disclosure language is not hidden, vague, or misleading.
- **[Major]** Cookie consent is implemented if analytics/ad tech/cookies used require consent in target jurisdictions.
- **[Major]** Email capture forms include appropriate consent language if subscribers are added to marketing lists.
- **[Major]** Earnings/income disclaimer exists where content could reasonably influence financial expectations.
- **[Major]** Health, legal, tax, or financial-adjacent advice boundaries are clearly stated if content approaches regulated topics.
- **[Minor]** Footer legal links are consistently visible across templates.

# Contact / Identity Checks

- **[Blocker]** Contact email is real, monitored, and uses an intentional domain or clearly chosen mailbox.
- **[Blocker]** No fake business address or phone number appears anywhere.
- **[Major]** Contact method matches the business model; for a content affiliate site, email/contact form is sufficient if intentional.
- **[Major]** Contact form, if used, includes required fields and sensible success/error states.
- **[Minor]** About/author identity is consistent across article pages, bio blocks, and metadata.

# Content Quality Checks

- **[Blocker]** No placeholder text, bracket text, editor notes, or unfinished markers leak into public pages.
- **[Major]** No AI filler, repetitive fluff, or generic advice that weakens credibility.
- **[Major]** No contradictions between article claims, disclosures, author positioning, and metadata.
- **[Major]** Content should read as intentional, useful, and credible for readers seeking ways to make money.
- **[Major]** Articles must distinguish between opinion, research, and firsthand experience.
- **[Minor]** Grammar, spelling, punctuation, and formatting are clean.
- **[Minor]** Intro/outro sections should not feel templated or mechanically repeated across many pages.

# Design / Visual Consistency Checks

- **[Major]** Implementation aligns with BRAND.json tokens and visual rules.
- **[Major]** No broken layout, overlapping elements, text overflow, or collapsed spacing.
- **[Major]** No duplicated sections, leftover starter content, or template-brand references.
- **[Major]** Icons, illustrations, thumbnails, and UI accents feel visually coherent.
- **[Major]** Visual hierarchy supports skimmable editorial reading patterns.
- **[Minor]** Hover, focus, and active states are visually consistent.
- **[Minor]** Long-form content spacing, lists, callouts, and tables remain readable on mobile and desktop.

# Functional Checks

- **[Blocker]** Primary navigation links resolve correctly.
- **[Blocker]** All article, category, and legal page routes render without errors.
- **[Blocker]** Affiliate links are intentional, not broken, and open/track as expected.
- **[Major]** Buttons and CTAs point to valid destinations and match their labels.
- **[Major]** Forms render correctly with required fields, validation, and success/error states.
- **[Major]** Search, filtering, pagination, or related-content modules work if included in SPEC.md.
- **[Major]** No missing images, broken icons, or failed embeds in core content paths.
- **[Major]** Mobile navigation and reading experience are usable.
- **[Minor]** Loading, empty, error, and success states exist for app-like or dynamic modules if present.

# SEO / Technical Checks

- **[Blocker]** Page titles and meta descriptions exist for core indexable pages per SPEC.md search strategy.
- **[Major]** Heading structure is clean and not abused for styling.
- **[Major]** Canonicals are correct and do not conflict across article/category pages.
- **[Major]** robots.txt and sitemap.xml exist and reflect intended indexing behavior.
- **[Major]** Structured data, if used, is valid and truthful.
- **[Major]** Noindex is correctly applied to draft, utility, or non-public pages.
- **[Major]** No thin programmatic SEO pages or doorway-style pages are exposed.
- **[Major]** Images include meaningful alt text where appropriate.
- **[Minor]** Performance basics are covered: optimized images, reasonable asset loading, no obvious layout shift.
- **[Minor]** Open Graph and social metadata are present for key shareable pages unless intentionally deferred.

# Keystatic / Content Editing Checks

- **[Blocker]** Editable content defined in SPEC.md is actually wired into Keystatic.
- **[Major]** Collections and singletons match SPEC.md and are named coherently.
- **[Major]** No obviously editable article content is hardcoded in templates.
- **[Major]** Seed content is populated enough to avoid empty states on public launch.
- **[Major]** Editing common fields does not break rendering, slugs, cards, or metadata output.
- **[Minor]** Content model is clean enough for non-developer editing without confusion.
- **[Minor]** Validation/help text in Keystatic reduces accidental malformed content.

# Brand / Media Consistency Checks

- **[Major]** Logos, favicon, colors, typography, and media usage align with BRAND.json.
- **[Major]** Image treatments and icon styles are consistent across articles and landing pages.
- **[Major]** Favicon and logo asset paths are valid in production.
- **[Major]** OG image exists or is intentionally deferred and not broken.
- **[Minor]** No off-brand stock imagery, mismatched screenshots, or inconsistent thumbnail treatments.

# Launch Readiness Checks

- **[Blocker]** Privacy Policy, Terms of Service, and Contact page are present and reachable.
- **[Blocker]** Affiliate disclosures and any needed earning disclaimers are present before public launch.
- **[Blocker]** No deceptive placeholders, fake proof, or template/demo residue remains.
- **[Blocker]** Site is publicly presentable and does not expose draft/editorial internals.
- **[Major]** Default framework/theme branding has been removed.
- **[Major]** Favicon, logo, and social share assets are handled intentionally.
- **[Major]** At least one complete core user path works: land on content → evaluate recommendation → click affiliate CTA or subscribe/contact.
- **[Major]** Seed content is sufficient to make the site feel real, not skeletal.
- **[Minor]** 404 and fallback states are styled and helpful.

# Business-Model-Specific QA

- **[Blocker]** Affiliate disclosures appear on pages containing affiliate links or recommendations.
- **[Major]** “Best X” and comparison content must not imply nonexistent testing, rankings methodology, or firsthand use.
- **[Major]** Recommendations should include enough context to be useful, not just conversion-focused CTA blocks.
- **[Major]** Outbound affiliate links should be distinguishable from internal editorial links where appropriate.
- **[Major]** Email capture or lead magnets, if present, must clearly state what users will receive and how often.

# Ship Criteria

The site is ready enough to ship when:

- All **Blockers** are resolved.
- Legal essentials are present and linked.
- No fabricated proof, identity, or claims remain.
- Content is credible, intentional, and free of placeholder residue.
- Core navigation, article consumption, and affiliate/user-action paths work.
- Visual presentation is polished and consistent with BRAND.json.
- Editable content is properly wired per SPEC.md.
- SEO essentials are in place for intended indexable pages.
- The site feels trustworthy, coherent, and publicly presentable.

# Assumptions

- Business model is content affiliate, centered on editorial content and monetized outbound recommendations.
- The site may publish income-related or opportunity-related content that requires careful claim boundaries.
- Keystatic is part of the content editing workflow referenced by SPEC.md.
- Legal/compliance expectations include standard affiliate disclosure and privacy/terms requirements.
- Public launch should avoid any unverified trust signals, especially around earnings or proof.