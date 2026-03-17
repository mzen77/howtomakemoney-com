# howtomakemoney.com — Build Pack

## Read order
Read these files in order and follow them exactly:
1. SPEC.md — routes, Keystatic schema, requirements, search strategy, seed content
2. CONTENT.md — copy framework and draft text for all pages
3. BRAND.json — design system tokens, visual rules, media strategy, asset manifest
4. QA.md — quality and launch-readiness gate
5. TOOLS.md — only if this file exists; skip if missing

## Build requirements
- Framework: Astro (latest)
- CMS: Keystatic
- Preserve the provided homepage HTML/template exactly as the design source of truth
- Preserve the existing layout, spacing, typography, colors, components, CSS classes, and visual identity
- Derive all additional pages from that homepage template so the full site stays visually consistent
- Implement all required pages, routes, content structures, and interactive behavior defined in the pack files
- Configure Keystatic so content is editable through its admin UI and stored in the codebase structure required by SPEC.md

## Build sequence
Execute in this order:
1. **Scaffold** — Initialize Astro project, install dependencies (Keystatic, Tailwind if used, adapters), configure project structure
2. **Schema** — Define all Keystatic collections and singletons in keystatic.config.ts per SPEC.md Content Editing Model
3. **Seed** — Create all starter content files from SPEC.md Seed Content section, populating every collection and singleton
4. **Layout** — Build global layout, header, footer using BRAND.json design system tokens and rules
5. **Components** — Build reusable components: cards, CTAs, grids, forms, section blocks, navigation elements
6. **Pages** — Build all pages per SPEC.md Sitemap/Routes, wire each page to its Keystatic content source
7. **Copy** — Refine draft copy from CONTENT.md into production-quality text on every page
8. **Search** — Apply metadata, schema markup, canonical rules, and indexing per SPEC.md Search Strategy
9. **Media** — Place assets per BRAND.json asset manifest, apply fallbacks where assets are missing
10. **Verify** — Run `npm run build`, fix all errors, review against QA.md checklist
11. **Ship** — Commit all changes, push to repository, deploy

## Execution behavior
- Read all project files before making implementation decisions
- Treat the pack files as the complete project brief
- Proceed autonomously and complete the build without asking for routine approvals or confirmation prompts
- Do not pause for manual permission for normal implementation actions
- Do not stop to ask "should I continue" for standard coding work
- If minor details are missing, rely on documented assumptions in SPEC.md and continue
- Prefer completion over clarification when the missing detail is low-risk
- Do not redesign the project unless the pack explicitly requires it
- Do not replace the existing styling system or introduce a new CSS framework
- Remove any leftover template branding, wrong-industry artifacts, or demo content from the original theme
- Keep implementation aligned with the provided template, content direction, compliance requirements, and tool requirements

## CMS implementation
- Set up Keystatic for Astro using the current recommended package structure and config
- Create the Keystatic config file (keystatic.config.ts) defining all collections and singletons required by SPEC.md
- Store editable content in the codebase in a clean, maintainable structure
- Ensure the final content model supports point-and-click editing in Keystatic's admin UI
- Keep the content model simple and structured unless SPEC.md requires something more advanced
- Populate all collections and singletons with seed content from SPEC.md before building pages

## Final deliverable
- A complete, working Astro project
- All required pages and routes built and rendering correctly
- Keystatic configured with all collections/singletons populated with seed content
- Draft copy refined into strong production-quality text
- Uploaded design system preserved and extended to all pages
- Media assets placed per BRAND.json manifest or fallbacks used
- Search/SEO requirements implemented per SPEC.md
- QA checklist reviewed and blocker issues resolved
- Site ready for preview/deploy within scope