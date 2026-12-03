# Release brief: /guides/webflow-alternatives (2026-12-02)

Prepared by Claude for Sergio on December 2, 2026. Sergio signed off the page that day. Every quoted string is final copy: Claude Code places it and writes nothing itself.

## 1. What ships

| Task | What | Commit |
| --- | --- | --- |
| R1 | New guide /guides/webflow-alternatives, from the attached `webflow-alternatives.md`, released (`draft: false`) | `content(guides): add and release webflow-alternatives` |
| R2 | Three links-only inbound edits | `content(links): link three guides to webflow-alternatives` |
| R3 | Keyword map rows for the cluster | `chore(data): map webflow alternatives keywords` |

Done outside the repo on December 2, 2026:

- **Demand.** "webflow alternatives" has 1,200 US searches a month at KD 2, and the five targeted keywords add up to about 2,050 (Ahrefs). Search Console shows no impressions for them yet (September 1 to December 1).
- **SERP.** Ahrefs' latest US crawl (November 16) has no agency guide in the top 10: experte.com, Reddit, Webstudio, TeleportHQ, Framer, Siter.io, Ceros, and YouTube.
- **Markers.** #PWA-1 and #PWA-2 at their defaults. #PWA-3 answered by Sergio: the headless section now says why we moved our own site off Webflow.
- **Surfer.** Content Editor 17150767: SEO 48, AI Search 53. Not chased: the gap is small-business builder and ecommerce vocabulary.
- **AI detector.** Surfer's free detector: 0% AI on the full prose (2,417 words) and 0% on the changed section.
- **Facts.** Prices and limits checked on November 30, 2026 (`volatileChecked: 2026-11-30`).
- **Live site.** The URL returns 404 and isn't in sitemap-0.xml (87 URLs). All six body-link targets return 200.

## 2. Ground rules

1. **Copy is exact.** Don't reword, shorten, or add to anything, including front matter strings and schema text. House style: US English, no em dashes, serial comma, sentence-case headings.
2. **Only what's listed changes.** Everything else stays word for word.
3. **Open tests: don't edit these pages** (title, H1, meta description, H2s, body, or dates). R1 to R3 touch none of them. The new page links to two of them, /custom-websites-migrations and /blog/headless-cms-comparison; that's fine, because those pages don't change.
   - Test A, until December 9: /webflow-migration, /webflow-enterprise-agency, /guides/webflow-enterprise, /guides/wordpress-to-webflow-migration, /blog/import-wordpress-to-webflow.
   - Tests G, H, I, and J, through December 23: /blog/how-to-rank-in-chatgpt, /blog/webflow-mcp, /blog/optimize-for-ai-overviews, /growth, /custom-websites-migrations, /blog/aeo-specialist, /blog/cybersecurity-content-marketing, /blog/headless-cms-comparison, /blog/webflow-security-php2shell, /blog/webflow-editor, /blog/astro-cms, /blog/track-brand-mentions-in-chatgpt, /blog/webflow-salesforce-integration, /blog/webflow-price-increase, /blog/website-launch-checklist, /blog/saas-pricing-page, /blog/consent-mode-v2-webflow, /blog/do-you-need-an-llms-txt-file.
4. **Currency amounts** are allowed on this page because it has `thirdPartyPrices: true`, sources, and `volatileChecked` (the release checker rule from November 9). No BenorMedia prices anywhere.
5. **STOP and ask** if:
   - anything here lives in Sanity
   - a quoted "Where" text isn't found exactly once in the place described
   - a change needs copy that isn't in this brief
   - the content pack can't hold a field of the page file

## 3. Discovery (change nothing)

Post these findings before the first commit:

1. Git state: main's head commit, and a clean working tree.
2. **Pack format.** Compare the attached file's front matter with `content-pack/content/webflow-vs-wordpress.md`, a released guide. List every field whose key or format differs, for example `breadcrumb` (`path` or `url`), `inbound` (`page`, `anchor`, `sentence`, or `from`, `anchor`, `where`), `related`, `sources`, `volatile`, `takeaways`, `faq`, `reviewEvery`, and `editorNotes`.
3. Every place `webflow-alternatives` already appears in the repo: `plan.json`, `keyword-map.csv`, planned-page links, or anywhere else.
4. How a new guide gets its `LASTMOD`, and whether llms.txt and the /guides index pick it up automatically or are edited by hand.
5. For each R2 edit: the source file, and whether the "Where" sentence is found exactly once.

## 4. R1. Add and release the page

- Save the attached file unchanged as `content-pack/content/webflow-alternatives.md`. If discovery item 2 found format differences, change only keys and nesting to match `webflow-vs-wordpress.md`. Every string stays identical; list each change in the report.
- **Dates.** `publishedAt` and `updatedAt` are 2026-12-02. If you run this on a later day, set both to that day. Set `LASTMOD` for /guides/webflow-alternatives to the same date. Leave `volatileChecked` and every source's `accessed` date at 2026-11-30.
- **plan.json.** If it lists a planned webflow-alternatives guide, do what the pack does when a planned page ships (for example, remove the planned entry so links to it render as links), and say what you did.
- **llms.txt.** If it's generated, confirm the new line appears. If it's edited by hand, add this line under `## Guides`, directly after the "Webflow vs WordPress for B2B Marketing Sites" line:

```markdown
- [Webflow Alternatives for B2B Marketing Sites](https://www.benormedia.com/guides/webflow-alternatives): Webflow alternatives for B2B SaaS marketing sites compared on price, CMS limits, editing, and code ownership, plus when staying on Webflow makes sense.
```

- **/guides index.** If it lists guides automatically, confirm the new one appears. If it's curated by hand, STOP and report: this brief has no copy for it.

## 5. R2. Inbound links (links-only)

Don't change `updatedAt`, `dateModified`, or `LASTMOD` on these pages. The "Where" quotes come from the rendered pages on December 2, 2026, so match on the words, and leave existing links in those sentences as they are.

1. **/guides/webflow-vs-wordpress.** Under the H2 "When should a B2B SaaS team choose Webflow, and when WordPress?", in the paragraph that starts "Choose Webflow when marketing owns the website", add after the sentence `If the site works more like an application, look at a headless or custom build instead of either.`:

```markdown
If WordPress isn't the only option on your list, see how [other Webflow alternatives](/guides/webflow-alternatives) compare.
```

2. **/guides/webflow-vs-custom-code.** Under the H2 "Should you move from Webflow to custom code?", one paragraph is a single sentence: `If WordPress is the other option on your list, read Webflow vs WordPress first.` Add after it, in the same paragraph:

```markdown
Custom code is one way out; our guide to [Webflow alternatives](/guides/webflow-alternatives) also covers Framer, HubSpot, and Webstudio.
```

3. **/blog/webflow-export-code.** Under the H2 "Should you export at all, or take a middle path?", in the paragraph that starts "Export makes sense when", add after the sentence `If nobody will own that work, keeping the Webflow website on Webflow hosting is usually cheaper.`:

```markdown
If you're still choosing where to go, our [Webflow alternatives guide](/guides/webflow-alternatives) compares the main platforms.
```

## 6. R3. Keyword map

In `keyword-map.csv`, add these five rows in the file's format, each with target /guides/webflow-alternatives and source "Ahrefs US, 2026-12-02":

| Keyword | Searches a month | KD |
| --- | --- | --- |
| webflow alternatives | 1,200 | 2 |
| webflow alternative | 300 | 0 |
| webflow competitors | 200 | 3 |
| best webflow alternatives | 200 | none listed |
| alternatives to webflow | 150 | 1 |

If any of them already targets another page, STOP and report. Don't map "framer vs webflow" (700, KD 12) to this page: it's reserved for a later page.

## 7. Checks before you report

1. `pages:check` passes for the new file, the build passes, and `node scripts/check-seo.mjs dist` passes.
2. /guides/webflow-alternatives renders:
   - one H1, the file's `h1`
   - the title `Webflow Alternatives for B2B Marketing Sites | BenorMedia` and the file's meta description
   - a self canonical (https://www.benormedia.com/guides/webflow-alternatives) and `index, follow`
   - Article, FAQPage, and BreadcrumbList JSON-LD, with 6 questions in the FAQPage, the same as the visible FAQ
   - the byline "Sergio Gancedo, Managing Director", the takeaways, both tables as tables, and the Sources list
   - no `editorNotes` text, and no `[FACT NEEDED`, `[VERIFY`, or `[PERSON` anywhere in the HTML
3. The built sitemap-0.xml lists the URL (88 URLs if nothing else changed), with `LASTMOD` equal to `updatedAt`.
4. The six body links resolve: /guides/webflow-vs-wordpress, /blog/headless-cms-comparison, /guides/webflow-vs-custom-code, /blog/webflow-export-code, /custom-websites-migrations, and /headless-cms-agency. All 16 source URLs use https.
5. The three R2 links render as links, not plain text, and those three pages' dates are unchanged.
6. llms.txt and /guides list the guide.
7. `rg -n "—"` on the changed files finds nothing.

## 8. Report

Post the following, and don't merge, push to main, or deploy:

- the branch and its commits
- the discovery answers
- any front matter format changes (R1)
- the results of the checks
- anything you couldn't place exactly

## 9. After the deploy

1. **Search Console.** Request indexing for https://www.benormedia.com/guides/webflow-alternatives, and resubmit https://www.benormedia.com/sitemap-index.xml. Claude can do both in the built-in browser, as on November 23.
2. **Live check, cache-busted.** The page returns 200 and passes the checks in section 7, it's in sitemap-0.xml, and the three inbound links are live.
3. **SEO playbook.** Suggested new test: impressions and position for the five keywords. Baseline zero (September 1 to December 1), first reading in the weekly run of December 14, 28-day check in early January.

## 10. Status

- 2026-12-02: brief written. Sergio signed off the page and answered the markers. Surfer and the detector run (section 1). Not shipped yet.
- 2026-12-03: Claude Code's discovery answered in `claude/discovery-answers-2026-12-03.md`. Pack format changes approved, the eight `volatile` entries written in the pack format, keyword map row 34 updated in place plus four new rows, "webflow alternatives" removed from webflow-vs-custom-code's `secondaryKeywords`, and the branch stacked on fix/host-and-sources-2026-12-02. Ships without a thumbnail for now.
