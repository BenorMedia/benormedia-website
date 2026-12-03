# Discovery report: fix brief and webflow-alternatives release (2026-12-02)

Claude Code ran section 3 (discovery) of both briefs on December 2, 2026, and changed nothing in the repo except saving the two briefs:

- `docs/fix-brief-2026-12-02.md`
- `docs/release-brief-webflow-alternatives-2026-12-02.md`

No branches, commits, or pushes yet. Both briefs hit a STOP rule, so four answers are needed before work starts (section 1).

Note on dates: work resumes on December 3 or later. Both briefs say to use the actual run day for `updatedAt` / `LASTMOD` (C1, R1), so those dates will move to the day of the commit unless told otherwise.

## 1. Decisions needed

### Q1. Task A: a `redirects` entry in vercel.json won't reach the deployed routing

- The build is `output: 'static'` with `@astrojs/vercel` 11.0.11. The adapter writes `.vercel/output/config.json` itself (Build Output API v3).
- In `node_modules/@astrojs/vercel/dist/index.js`, the adapter opens `vercel.json` only to warn about a `trailingSlash` conflict. Its routes come from `getTransformedRoutes({ trailingSlash, rewrites: [], redirects: getRedirects(routes, _config), ... })`, which reads Astro's own redirects, not vercel.json.
- The current `.vercel/output/config.json` (local build of November 25) has: the trailing-slash 308, the `_astro` cache header, `handle: filesystem`, the `_render` routes (`_server-islands`, `_image`, `/api/contact`, `/api/geo`), and the 404 catch-all. There are no host rules.
- Astro's own `redirects` config can't match on host, so it can't do this either.
- Not verified end to end: the Vercel CLI is blocked, so no `vercel build` was run. The conclusion rests on the adapter code and Vercel's Build Output API docs.

Options (the brief says to stop and not build an alternative without Sergio's OK):

- **(a) Recommended, no code:** in Vercel, open Project → Settings → Domains and set `benormedia.vercel.app` to redirect to `www.benormedia.com` (308). Claude Code isn't allowed to touch Vercel settings, so Sergio does this. Path and query are kept by Vercel's domain redirect. The three curl checks in section 8 of the fix brief still apply.
- **(b)** A post-build script that adds a host-conditioned route to `.vercel/output/config.json`. This is a new build step and needs explicit approval.

If (a) is chosen, task A drops out of branch 1, and `vercel.json` stays unchanged.

### Q2. Task C2: the paragraph has a link that the new copy doesn't mention

Source, `content-pack/content/webflow-enterprise-agency.md:169`:

```markdown
[Ongoing website support](/ongoing-website-support) gives larger teams a dedicated pod, with a team lead, an integrated project manager, designers, and developers.
```

The brief's replacement is `With ongoing website support, a project manager is your single point of contact, and the same designers and developers stay on your site month after month.` and says nothing about the link. Proposal: keep the link on "ongoing website support" (`With [ongoing website support](/ongoing-website-support), a project manager ...`). The words stay exactly as given.

### Q3. Task R1: the content pack can't hold `volatile` as plain strings

`pnpm run pages:check` (content-pack/scripts/check-content.mjs) run on the attached file as-is returns 15 failures:

- `reviewEvery must be a whole number of days (7 or more)` (file has `30 days`)
- 3 × `every breadcrumb item needs name and url` (file uses `path`)
- 8 × `volatile item N needs claim, source and recheck` (file has plain strings)
- 3 × `inbound item N needs from and anchor` (file uses `page` / `sentence`)

The first, second, and fourth are keys and formats, which the brief allows changing. `volatile` is not: the released guides use this shape (from `webflow-vs-wordpress.md`):

```yaml
volatile:
  - claim: "Webflow site plan prices, CMS limits, and Localize add-on prices"
    source: https://webflow.com/pricing
    recheck: open the pricing page and confirm the Basic and Premium prices on yearly billing, ...
```

The `claim` can be the text before "(source: ...)", and the `source` can be matched to a URL already in `sources`. The `recheck` line would be new copy, which the rules forbid Claude Code from writing. Needed: eight `recheck` lines, or the full eight `volatile` items in the pack format. Current items:

1. Webflow site plan, seat, and Localize prices, and Premium CMS limits (source: Webflow pricing page)
2. Dates when Webflow's May 2026 pricing reaches existing sites (source: Webflow Help Center)
3. Framer plan prices, page and CMS limits, editor and locale prices (source: Framer pricing page)
4. HubSpot Content Hub prices, included seats, and page limits (source: HubSpot pricing page)
5. Webstudio plan prices and page-view limits (source: Webstudio pricing page)
6. Wix Studio CMS items and collaborators per plan (source: Wix Studio plans page)
7. Squarespace plan prices and contributors (source: Squarespace pricing page)
8. Share of all websites for WordPress, Webflow, and Framer (source: W3Techs)

Note: item 2's source could be either Webflow Help Center article in `sources`. The likely one is "Updated pricing and simplified plans for May 2026" (`https://help.webflow.com/hc/en-us/articles/51059955082387`). Please confirm.

### Q4. Task R3: "webflow alternatives" already has a row in the keyword map

`content-pack/data/keyword-map.csv:34`:

```
3 Citation assets,webflow alternatives,US,900,3,100,,Compare,Webflow build,Comparison series,
```

Header: `Tier,Keyword,Country,Volume,KD,Traffic potential,CPC (USD),Intent,Cluster,Target page,Notes`.

The target is "Comparison series", which isn't a page, so this may not trip the "already targets another page" STOP. But adding a second row would duplicate the keyword. There's also no source column. Proposal:

- Update row 34 in place: Volume 1200, KD 2, Target page `/guides/webflow-alternatives`, Notes `Ahrefs US, 2026-12-02`. Tier, Traffic potential, Intent, and Cluster stay as they are.
- Add four rows for the other keywords, with Tier `3 Citation assets`, Intent `Compare`, Cluster `Webflow build`, and the source in Notes. Traffic potential and CPC stay empty, because the brief doesn't give them. `best webflow alternatives` gets an empty KD ("none listed").
- `framer vs webflow` (row 35, target "Comparison series") is left alone.

## 2. Fix brief: discovery answers

### 2.1 Git state

- `origin/main` is stale: `2c75c32`, October 12, 2026 (merge of PR #45). `origin/dev` is `a1e17d7` (October 21).
- Production is live on `6cd4e77` (Vercel Production deployment, November 25). That commit is the head of `content/question-faqs-2026-11-25` (PR #122, open).
- Sergio publishes by promoting a branch preview, so both new branches will come from `6cd4e77`, not from `origin/main`. Branching from stale `main` would drop everything shipped since October 12.
- Working tree: one untracked file that predates this work (`docs/handoffs/2026-10-12_orchestrator_service-step-link.md`), plus the two saved briefs.

### 2.2 Task A

- `vercel.json`:

  ```json
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "trailingSlash": false
  }
  ```

- Astro: `output: 'static'`, `trailingSlash: 'never'`, `adapter: vercel({ imageService: true })`.
- `vercel.app` references outside `docs/`: none. That includes `sanity.config.ts`, `sanity.cli.ts`, `astro.config.mjs`, `src/`, `public/`, and `scripts/`. In `docs/` there are only old preview URLs (review sheets, handoffs, build report) and the CORS decision in `DECISIONS.md:60`.
- Routing: see Q1.

### 2.3 Task B

- Source: `content-drafts/blog/blog-4.2-cro-audit.md`. It's a repo file, not Sanity. Blog posts render from `content-drafts/blog/*.md` through `src/pages/blog/[slug].astro`.
- Items 7 to 9, as written:

  ```yaml
  - label: "Microsoft Learn: Clarity frequently asked questions"
    url: https://learn.microsoft.com/en-us/clarity/faq
    accessed: 2026-11-17
  - label: "Contentsquare: Hotjar is now part of Contentsquare"
    url: https://contentsquare.com/hotjar/
    accessed: 2026-11-17
  - label: "PostHog: Pricing"
    url: https://posthog.com/pricing
    accessed: 2026-11-17
  ```

- `volatileChecked: 2026-11-17`.
- Not in the brief: the first `volatile` string ends with "(sources: vendor pages, checked 2026-11-17)". It's internal, not rendered. It will be left as is unless told otherwise.
- The rendered "Accessed ..." text comes from `src/components/new-pages/NpSources.astro`, so changing `accessed` is enough.

### 2.4 Tasks C1 and C2: sources and match counts

All four pages are repo files in `content-pack/content/`, not Sanity. The visual labels are in `src/lib/new-pages/visuals.ts`. Each FAQ answer is a single front matter `a:` field that renders both the visible FAQ and the FAQPage JSON-LD.

| Page | Quoted string | Where | Count |
| --- | --- | --- | --- |
| b2b-saas-web-design | `A dedicated pod and integration in your Slack, with no tickets required.` | .md line 165 | 1 |
| b2b-saas-web-design | `Dedicated pod` (label) | visuals.ts:276 (`b2b-saas-web-design:5`) | 1 |
| b2b-saas-web-design | FAQ answer `Yes. Ongoing website support covers ... 6-hour critical bug fixes.` | .md line 50 | 1 |
| b2b-saas-web-design | `Bug fixes and maintenance, with a priority SLA available for mission-critical sites.` (stays) | .md | 1 |
| cybersecurity-web-design | `Weekly updates and SLA-backed response times through ongoing website support.` | .md line 194; matches on the words, since the source has the link markup `[ongoing website support](/ongoing-website-support)` | 1 |
| cybersecurity-web-design | `SLA-backed response times` (label) | visuals.ts:601 (`cybersecurity-web-design:4`) | 1, plus 1 in the list item = 2, as the brief expects |
| website-redesign | `with SLA-backed response times,` | .md line 216 | 1 |
| webflow-enterprise-agency | paragraph `Ongoing website support gives larger teams a dedicated pod, ...` | .md line 169, matches on the words; the source has a link (see Q2) | 1 |
| webflow-enterprise-agency | `SLA-backed response times, from a 48-hour standard response ... mission-critical sites.` | .md line 171 | 1 |
| webflow-enterprise-agency | `Team lead`, `48-hour response`, `6-hour critical fixes` (labels) | visuals.ts:341, 347, 348 | 1 each |
| webflow-enterprise-agency | FAQ answer `Ongoing support includes SLA-backed response times, ... in your contract.` | .md line 47 | 1 |
| webflow-enterprise-agency | H2 `A dedicated team and response times after launch` (stays) | .md line 167, written without a full stop in the source | 1 |

Current dates:

| Page | `updatedAt` |
| --- | --- |
| b2b-saas-web-design | 2026-10-10 |
| cybersecurity-web-design | 2026-10-12 |
| website-redesign | 2026-11-17 |
| webflow-enterprise-agency | 2026-11-23 |

These pages have no `dateModified` field. JSON-LD derives it from the dates, and the sitemap `lastmod` comes from `updatedAt` automatically.

### 2.5 Other matches for `dedicated pod`, `48-hour`, `6-hour`, `SLA-backed` (left alone)

- `content-pack/content/webflow-enterprise-agency.md:59`: `inbound` note "where: next to the SLA-backed response times item, one sentence with one link" (internal).
- `content-pack/content/ongoing-website-support.md:77`: editor note about dropping "Your dedicated pod" (internal).
- `content-pack/BUILD-BRIEF.md:542`: visual spec for `webflow-enterprise-agency:5` ("The support pod: team lead, project manager, designers, and developers").
- `content-pack/defaulted/` (old copies): `b2b-saas-web-design.md:50, 165`; `webflow-enterprise-agency.md:46, 58, 162, 164`; `website-redesign.md:214`; `cybersecurity-web-design.md:194`.
- `content-pack/outlines/`: `webflow-enterprise-agency.outline.md:89, 91, 153, 269, 353`; `b2b-saas-web-design.outline.md:86, 157, 281`.
- `content-pack/CLAIMS-REGISTER.md:73`.
- Code comments in `src/lib/new-pages/visuals.ts:264` and `:335` mention "dedicated pod" and "the pod". These are not visible, but they will be stale after C1 and C2.
- `public/llms.txt:12` (enterprise page line) says "a dedicated team after launch". This is not one of the four phrases, but it's related.
- `docs/`: `cybersecurity-web-design.md:117`, `content/cybersecurity-web-design.md:117`, `website-redesign.md:122`, `content/website-redesign.md:122`, `review-website-redesign.md:41`, `review-cybersecurity-web-design.md:41`, `content-refresh-blockers-2026-11-17.md:139`, `content-refresh-brief-2026-11-16.md:257, 1405`, `content-refresh-brief-update-2026-11-17.md:107`, `release-brief-2026-11-23.md:106`, `DECISIONS.md:442`.

## 3. Webflow-alternatives release: discovery answers

### 3.1 Git state

Same as 2.1. The branch `content/webflow-alternatives-2026-12-02` will come from `6cd4e77`.

### 3.2 Pack format vs `content-pack/content/webflow-vs-wordpress.md`

| Field | Attached file | Pack (webflow-vs-wordpress) | Change |
| --- | --- | --- | --- |
| `breadcrumb` | `name` + `path` | `name` + `url` | rename `path` → `url` |
| `reviewEvery` | `30 days` | `30` | `30` (the checker requires a whole number) |
| `inbound` | `page`, `anchor`, `sentence` | `from`, `anchor`, `where` | rename keys; the strings stay identical |
| `volatile` | plain strings | `claim`, `source`, `recheck` | blocked, see Q3 |
| `related`, `sources`, `takeaways`, `faq`, `faqHeading`, `editorNotes`, `schema`, `secondaryKeywords` | — | same | none |

Also:

- The pack's own pages link internally with `page:<slug>` (for example `[Webflow vs WordPress](page:webflow-vs-wordpress)`). The attached file uses plain paths. The checker only warns ("use page:slug so the link disappears until the page is released"). All six targets are live, so the links stay as given.
- The checker also warns about paragraph length, serial-comma heuristics, and each third-party price (`[price] ... needs its source, an "as of" date and a volatile entry`). None of these are failures. Words: 2,650, within the 1,800 to 3,000 range. H2s: 7, all questions. Markers: 0.
- The reference guide itself currently fails `--release` only on `volatile facts were last checked 23 days ago`. It was already released, so that's expected.

### 3.3 Existing mentions of webflow-alternatives

- `content-pack/data/plan.json:233-243`: a planned entry (`slug`, `url` `/guides/webflow-alternatives`, `pageType` comparison, wave 3, `pillar` `/custom-websites-migrations`, label "Webflow alternatives"). Four other entries use it as `pillar` (lines 164, 252, 263, 274). Released guides (`webflow-vs-wordpress`, `webflow-vs-custom-code`) keep their plan entries, so no plan.json change is needed; `page:` links resolve once the page file exists and is released.
- `content-pack/data/keyword-map.csv:34`: see Q4.
- `content-pack/data/all-researched-terms.csv:112, 181`.
- `content-pack/RULES.md:213`: cluster table (`webflow-alternatives` → `framer-vs-webflow`, `webflow-vs-squarespace`, `webflow-vs-wix`, `webflow-vs-wordpress`).
- `content-pack/content/webflow-vs-custom-code.md:14`: "webflow alternatives" in its `secondaryKeywords` (and the same in `content-pack/defaulted/` and `docs/content/guide-webflow-vs-custom-code.md:15`). This is a keyword overlap with the new page, not a link. It's left alone and flagged in case it should come out.
- `docs/brief-headless-guide.md:83, 92, 311`.

### 3.4 LASTMOD, llms.txt, /guides

- **LASTMOD:** automatic. In `astro.config.mjs`, released content-pack pages take `lastmod` from front matter `updatedAt` (`NEW_PAGES.lastmod`), so nobody edits the `LASTMOD` map.
- **llms.txt:** `public/llms.txt` is static and edited by hand. The brief's line goes under `## Guides`, directly after line 26 ("Webflow vs WordPress for B2B Marketing Sites").
- **/guides index:** automatic. `src/pages/guides/index.astro` lists every `pagesOf("article")` page, newest first.
- **check-seo.mjs:** CLAUDE.md requires each new page in its `PAGES` map. Claude Code will add `'/guides/webflow-alternatives': { expected: ['Article', 'FAQPage', 'BreadcrumbList'], keyword: 'webflow alternatives' }`. This is tooling, not copy.
- **Thumbnail:** the new slug has no entry in `src/lib/new-pages/thumbs.ts`. The guide hero and card handle a missing thumbnail and render without the illustration until one is made.

### 3.5 R2 locations

| Edit | Source file | "Where" sentence | Count |
| --- | --- | --- | --- |
| 1 | `content-pack/content/webflow-vs-wordpress.md`, H2 at line 219, paragraph at 221 | `If the site works more like an application, look at a headless or custom build instead of either.` | 1 |
| 2 | `content-pack/content/webflow-vs-custom-code.md`, H2 at line 186, paragraph at 204 | `If WordPress is the other option on your list, read Webflow vs WordPress first.`, written as `read [Webflow vs WordPress](page:webflow-vs-wordpress) first.` | 1 |
| 3 | `content-drafts/blog/blog-3.6-webflow-export-code.md`, H2 at line 169 | `If nobody will own that work, keeping the Webflow website on Webflow hosting is usually cheaper.` | 1 |

None of the three pages is in an open test. Their `updatedAt` values (2026-11-09, unchanged, and 2026-10-22) stay as they are.

## 4. Plan once the four answers are in

- **Branch 1, `fix/host-and-sources-2026-12-02`** from `6cd4e77`: task A if option (b), skipped if (a); task B; task C1 as three commits, one per page.
- **Branch 2, `content/support-wording-enterprise-2026-12-10`** from `6cd4e77`: task C2, dated 2026-12-10.
- **Branch 3, `content/webflow-alternatives-2026-12-02`** from `6cd4e77`: R1, R2, R3.
- Then the checks in each brief's section 7 or 8, a push of each feature branch, and PRs into `dev`. No merge, no push to main, no deploy.

## Sources (task A)

- Vercel, Build Output Configuration: https://vercel.com/docs/build-output-api/configuration
- Vercel, vercel.json: https://vercel.com/docs/project-configuration/vercel-json
