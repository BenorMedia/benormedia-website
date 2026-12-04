Answers to your discovery report of December 2. Save this message unchanged as docs/discovery-answers-2026-12-03.md. It amends docs/fix-brief-2026-12-02.md and docs/release-brief-webflow-alternatives-2026-12-02.md; where they differ, this wins.

BRANCHES (important)
Production is promoted from branch previews, so each branch has to hold everything already live plus everything that ships before it. If all three branches start from 6cd4e77, promoting one would remove the others' changes from production. Stack them:
- fix/host-and-sources-2026-12-02 from 6cd4e77
- content/webflow-alternatives-2026-12-02 from the last commit of fix/host-and-sources-2026-12-02
- content/support-wording-enterprise-2026-12-10 from the last commit of content/webflow-alternatives-2026-12-02
Open the first PR as you planned and each later one against the branch below it. If anything else reaches production before December 10, rebase the enterprise branch onto that commit before I promote it.

Q1. TASK A: option (a)
I'll set the redirect in Vercel's Domains settings myself. Drop task A from fix/host-and-sources-2026-12-02 and leave vercel.json unchanged. If Vercel won't redirect that domain, I'll come back about option (b) separately.

Q2. TASK C2: keep the link
Yes. The new sentence is:
With [ongoing website support](/ongoing-website-support), a project manager is your single point of contact, and the same designers and developers stay on your site month after month.

Q3. TASK R1: format changes approved, volatile entries below
Approved: reviewEvery 30, breadcrumb path renamed to url, inbound page renamed to from and sentence renamed to where, every string unchanged. Replace the whole volatile list with the block below. These fields are internal and don't render. Item 2's source is the "Updated pricing and simplified plans for May 2026" article, as you guessed.

volatile:
  - claim: "Webflow site plan, seat, and Localize prices, and Premium CMS limits"
    source: https://webflow.com/pricing
    recheck: "open the pricing page with yearly billing and confirm Basic at $15 a month with no CMS, Premium at $25 with 20,000 CMS items in 40 Collections, a Full seat at $39 and a Limited seat at $15 a month, and Localize at $9 or $29 a month"
  - claim: "Dates when Webflow's May 2026 pricing reaches existing sites"
    source: https://help.webflow.com/hc/en-us/articles/51059955082387
    recheck: "open the article and confirm the new prices apply to new purchases from May 13, 2026, to existing sites at their next renewal on or after June 29, and to Freelancer or Agency Workspace sites and legacy pricing from November 16"
  - claim: "Framer plan prices, page and CMS limits, editor and locale prices"
    source: https://www.framer.com/pricing
    recheck: "open the default pricing page with yearly billing, ignoring time-limited offers, and confirm Basic at $10 a month (30 pages, 2 CMS collections, 1,000 items), Pro at $30 (150 pages, 10 collections, 2,500 items, and add-ons up to 700 pages, 40 collections, and 40,000 items), $20 a month for each extra editor, $20 for each translated locale, redirects, staging, and branching on Pro, SSO and SCIM on Enterprise, and a free custom domain on yearly Basic and Pro"
  - claim: "HubSpot Content Hub prices, included seats, and page limits"
    source: https://www.hubspot.com/pricing/content
    recheck: "open the pricing page and confirm the free plan for up to two users, Professional from $450 a month with three core seats and up to 10,000 website pages, and Enterprise from $1,500 a month with five core seats"
  - claim: "Webstudio plan prices and page-view limits"
    source: https://webstudio.is/pricing
    recheck: "open the pricing page and confirm the free plan on a wstd.io subdomain with no custom domain, and Pro at $15 a month on yearly billing with 100,000 page views a month"
  - claim: "Wix Studio CMS items and collaborators per plan"
    source: https://www.wix.com/studio/plans
    recheck: "open the plans page and confirm 1,500 CMS items and three collaborators on Basic, payments from Standard up, 20,000 items and ten collaborators on Plus, and single sign-on on Enterprise; the table sends readers to this page instead of quoting a USD price"
  - claim: "Squarespace plan prices and contributors"
    source: https://www.squarespace.com/pricing
    recheck: "open the pricing page with annual billing and confirm Basic at $19 a month with two contributors, and Core at $29 with unlimited contributors and code injection"
  - claim: "Share of all websites for WordPress, Webflow, and Framer"
    source: https://w3techs.com/technologies/overview/content_management
    recheck: "open the page and confirm WordPress at 38.3%, Webflow at 0.8%, and Framer at 0.2% of all websites"

Q4. TASK R3: your proposal, with traffic potential filled in
Approved, with Ahrefs' traffic potential (US, 2026-12-02) added:
- Row 34, updated in place: Volume 1200, KD 2, Traffic potential 300, Target page /guides/webflow-alternatives, Notes "Ahrefs US, 2026-12-02". Tier, Intent, and Cluster stay.
- Four new rows, each with Tier "3 Citation assets", Intent "Compare", Cluster "Webflow build", Target page /guides/webflow-alternatives, CPC empty, and Notes "Ahrefs US, 2026-12-02":
  - webflow alternative: Volume 300, KD 0, Traffic potential 150
  - webflow competitors: Volume 200, KD 3, Traffic potential 300
  - best webflow alternatives: Volume 200, KD empty, Traffic potential empty
  - alternatives to webflow: Volume 150, KD 1, Traffic potential 0
- Row 35 (framer vs webflow) stays as it is.
- In the same commit, remove "webflow alternatives" from secondaryKeywords in content-pack/content/webflow-vs-custom-code.md, so only the new page targets it. No date change on that page. Leave the copies in content-pack/defaulted/ and docs/ alone.

OTHER POINTS FROM YOUR REPORT
- Dates: use the day you commit for updatedAt in C1 and R1. C2 stays 2026-12-10.
- Task B: also change "(sources: vendor pages, checked 2026-11-17)" in the first volatile string to "checked 2026-11-23", so it matches volatileChecked.
- src/lib/new-pages/visuals.ts, comments at lines 264 and 335: update them so they no longer describe a pod. They're comments, not copy, so word them as you see fit.
- Leave the other leftover matches (BUILD-BRIEF.md, content-pack/defaulted/, content-pack/outlines/, CLAIMS-REGISTER.md, docs/) and the llms.txt line "a dedicated team after launch" as they are.
- check-seo.mjs: yes, add the PAGES entry for /guides/webflow-alternatives.
- plan.json: no change, as you proposed.
- Thumbnail: ship without one. I'll have one designed later.

Go ahead: the three branches in the order above, then the checks and the report each brief asks for. Don't merge, push to main, or deploy.
