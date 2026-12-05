/**
 * Visuals (brief 5.9): a real asset, else a registered diagram, else a
 * preview-only placeholder, else nothing.
 *
 * Assets: `src/assets/new-pages/<slug>/<n>.<webp|png|jpg|svg>`, `n` counted
 * from 1 in `visuals` order.
 *
 * Diagrams: `DIAGRAMS['<slug>:<n>']`, filled in T7. Each entry names the
 * section text its labels came from.
 */
import type { ImageMetadata } from "astro";
import FlowDiagram from "../../components/new-pages/diagrams/FlowDiagram.astro";
import OutlineDiagram from "../../components/new-pages/diagrams/OutlineDiagram.astro";
import SiteMapDiagram from "../../components/new-pages/diagrams/SiteMapDiagram.astro";
import TimelineDiagram from "../../components/new-pages/diagrams/TimelineDiagram.astro";
import BarDiagram from "../../components/new-pages/diagrams/BarDiagram.astro";
import IlAccessFlow from "../../components/new-pages/illustrations/IlAccessFlow.astro";
import IlBuilder from "../../components/new-pages/illustrations/IlBuilder.astro";
import IlHub from "../../components/new-pages/illustrations/IlHub.astro";
import IlJourney from "../../components/new-pages/illustrations/IlJourney.astro";
import IlOrbit from "../../components/new-pages/illustrations/IlOrbit.astro";
import IlRedirectMap from "../../components/new-pages/illustrations/IlRedirectMap.astro";
import IlRings from "../../components/new-pages/illustrations/IlRings.astro";
import IlSiteMap from "../../components/new-pages/illustrations/IlSiteMap.astro";
import IlHero from "../../components/new-pages/illustrations/IlHero.astro";
import IlColumns from "../../components/new-pages/illustrations/IlColumns.astro";

type AstroComponent = (...args: any[]) => any;

export interface DiagramEntry {
  component: AstroComponent;
  props: Record<string, unknown>;
  /** An illustration that draws its own frame (NpVisual adds none). */
  framed?: boolean;
}

const ASSETS = import.meta.glob<{ default: ImageMetadata }>("/src/assets/new-pages/**/*.{webp,png,jpg,svg}", {
  eager: true,
});

export function findAsset(slug: string, n: number): ImageMetadata | undefined {
  for (const ext of ["webp", "png", "jpg", "svg"]) {
    const mod = ASSETS[`/src/assets/new-pages/${slug}/${n}.${ext}`];
    if (mod) return mod.default;
  }
  return undefined;
}

export const DIAGRAMS: Record<string, DiagramEntry> = {
  // Labels: brief ("heading structure", "schema markup", "question-and-answer blocks").
  "b2b-saas-web-design:3": {
    component: OutlineDiagram,
    props: {
      rows: [
        { kind: "heading", label: "Heading structure" },
        { kind: "text" },
        { kind: "answer", label: "Question-and-answer blocks" },
        { kind: "text" },
        { kind: "schema", label: "Schema markup" },
      ],
    },
  },
  // Labels: brief ("the audit, the stakeholder sign-offs, the component library build, and the launch").
  "webflow-enterprise-agency:3": {
    component: TimelineDiagram,
    props: { milestones: ["Audit", "Stakeholder sign-offs", "Component library build", "Launch"] },
  },
  // Labels: the five steps of "How a white label project runs." (bold leads), as in the visual's brief
  // (SEO/GEO brief 2026-11-09, T6).
  "white-label-webflow-development:1": {
    component: FlowDiagram,
    props: {
      numbered: true,
      columns: 3,
      steps: [
        { label: "Brief and scope" },
        { label: "Design handoff" },
        { label: "Build in Webflow" },
        { label: "QA and launch" },
        { label: "Site transfer" },
      ],
    },
  },
  // Labels: brief ("map, design, build, launch and audit"), the guide's four phases (lead 2026-10-25).
  "wordpress-to-webflow-migration:1": {
    component: FlowDiagram,
    props: {
      numbered: true,
      columns: 4,
      steps: [{ label: "Map" }, { label: "Design" }, { label: "Build" }, { label: "Launch and audit" }],
    },
  },
  // Labels: brief groups and pages; page names as in the "Pages a B2B SaaS website needs" table.
  "b2b-saas-website-pages:1": {
    component: SiteMapDiagram,
    props: {
      root: "Home",
      groups: [
        { label: "Learning", items: ["Resources"] },
        { label: "Evaluating", items: ["Product and use-case pages", "Integrations", "Comparison and alternatives"] },
        { label: "Deciding", items: ["Pricing", "Customers and proof", "Security and trust"] },
        { label: "Acting", items: ["Demo or contact"] },
      ],
    },
  },
  // approver must approve it"). The page does not say who merges or publishes ("Permissions set who ... publishes").
  "webflow-enterprise:1": {
    component: FlowDiagram,
    props: {
      columns: 3,
      steps: [
        { label: "Branch a page", note: "Designer or editor" },
        { label: "Submit for review", note: "Designer or editor" },
        { label: "Approve", note: "Approver", gate: true },
        { label: "Merge" },
        { label: "Publish to staging" },
        { label: "Publish to production" },
      ],
    },
  },

  // Illustrations for the commercial left/right sections (lead 2026-10-07,
  // Figma 3702:9167 style). Every label comes from that section's text or
  // the visual's brief; URLs are generic examples.

  // "Start with a map of every URL": the redirect map bullet and brief; chips = the audit, inventory and sitemap bullets.
  "webflow-migration:1": {
    framed: true,
    component: IlRedirectMap,
    props: {
      fromTag: "WordPress",
      toTag: "Webflow",
      rows: [
        { from: "/old-page", to: "/new-page", badge: "301" },
        { from: "/blog/old-post", to: "/blog/new-post", badge: "301" },
        { from: "/category/news", to: "/blog", badge: "301" },
        { from: "/about-us-2", to: "/about", badge: "301" },
      ],
      chips: [
        { icon: "techSeo", label: "Technical audit" },
        { icon: "cms", label: "Content inventory" },
        { icon: "systems", label: "Sitemap architecture" },
      ],
    },
  },
  // "Rebuild in Webflow with a component library": brief (hero, feature, and pricing blocks); tokens = "variables, and design tokens".
  "webflow-migration:2": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "Component library",
      items: [
        { icon: "systems", label: "Hero" },
        { icon: "puzzle", label: "Feature" },
        { icon: "reporting", label: "Pricing" },
      ],
      tokens: ["Variables", "Design tokens"],
    },
  },
  // "Plugins, forms, and integrations": "a built-in Webflow setting, an integration, or custom code"; forms connect to HubSpot.
  "webflow-migration:4": {
    framed: true,
    component: IlHub,
    props: {
      centerLogo: "webflow",
      cards: [
        { tag: "SEO & redirects", tiles: [{ icon: "techSeo" }, { icon: "cms" }] },
        { tag: "Forms", tiles: [{ logo: "hubspot" }, { icon: "doc" }] },
        { tag: "CRM & analytics", tiles: [{ logo: "salesforce" }, { logo: "ga" }, { logo: "pipedrive" }] },
      ],
      chips: [
        { icon: "systems", label: "Built-in setting" },
        { icon: "api", label: "Integration" },
        { icon: "code", label: "Custom code" },
      ],
    },
  },
  // "SEO and AI search readiness": the four bold lead-ins; inner ring = "traditional search and AI-first discovery", structured data, headings.
  "webflow-migration:5": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "techSeo", label: "Technical SEO" },
        { icon: "code", label: "Schema" },
        { icon: "systems", label: "Semantic structure" },
        { icon: "ai", label: "AEO" },
      ],
      inner: [
        { icon: "research", label: "Traditional search" },
        { icon: "cms", label: "Structured data" },
        { icon: "docPencil", label: "Headings" },
        { icon: "analytics", label: "AI-first discovery" },
      ],
    },
  },
  // "Training, handoff, and support after launch": the training bullets; card = ongoing website support (weekly updates, technical SEO monitoring, bug fixes).
  "webflow-migration:6": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "Training & handoff",
      steps: [
        { icon: "ux", label: "Live training" },
        { icon: "graphics", label: "Video tutorials" },
        { icon: "doc", label: "Documentation" },
        { icon: "cms", label: "CMS guide" },
      ],
      cardTag: "Ongoing website support",
      chips: [
        { icon: "calendar", label: "Weekly updates" },
        { icon: "techSeo", label: "Technical SEO monitoring" },
        { icon: "code", label: "Bug fixes" },
      ],
    },
  },
  // "The pages a SaaS buyer expects": the six bold lead-ins.
  "b2b-saas-web-design:1": {
    framed: true,
    component: IlSiteMap,
    props: {
      root: "Home",
      pages: [
        { icon: "devices", label: "Product pages" },
        { icon: "reporting", label: "Pricing" },
        { icon: "api", label: "Integrations" },
        { icon: "person", label: "Customers & proof" },
        { icon: "shield", label: "Security & trust" },
        { icon: "doc", label: "Demo or contact" },
      ],
    },
  },
  // "A component library your marketers can build from": "feature, integration, and use-case pages"; "variables, and design tokens".
  "b2b-saas-web-design:2": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "Component library",
      items: [
        { icon: "puzzle", label: "Feature" },
        { icon: "api", label: "Integration" },
        { icon: "devices", label: "Use case" },
      ],
      tokens: ["Variables", "Design tokens"],
    },
  },
  // "CRM, analytics, and forms wired in during the build": CRM integration and marketing automation, GA4 and conversion tracking, custom API, cross-browser testing.
  "b2b-saas-web-design:4": {
    framed: true,
    component: IlHub,
    props: {
      cards: [
        { tag: "CRM & automation", tiles: [{ logo: "hubspot" }, { logo: "salesforce" }, { logo: "pipedrive" }] },
        { tag: "Analytics", tiles: [{ logo: "ga" }, { icon: "analytics" }] },
        { tag: "Custom API", tiles: [{ icon: "api" }, { icon: "code" }] },
      ],
      chips: [
        { icon: "analytics", label: "GA4 setup" },
        { icon: "funnel", label: "Conversion tracking" },
        { icon: "devices", label: "Cross-browser testing" },
      ],
    },
  },
  // "A team behind the site after launch": the support bullets (weekly updates, CRO audits, technical SEO monitoring, bug fixes, priority SLA, project manager, Slack, no tickets).
  "b2b-saas-web-design:5": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "calendar", label: "Weekly updates" },
        { icon: "funnel", label: "CRO audits" },
        { icon: "techSeo", label: "Technical SEO monitoring" },
        { icon: "code", label: "Bug fixes" },
      ],
      inner: [
        { icon: "person", label: "Project manager" },
        { icon: "api", label: "Slack" },
        { icon: "speed", label: "Priority SLA" },
        { icon: "puzzle", label: "No tickets" },
      ],
    },
  },
  // "Security and access questions answered up front": "Access for the people who edit, review, and publish"; security audits, SSL, stakeholder alignment.
  "webflow-enterprise-agency:1": {
    framed: true,
    component: IlAccessFlow,
    props: {
      tag: "Access controls",
      steps: [
        { icon: "graphics", label: "Edit" },
        { icon: "ux", label: "Review" },
        { icon: "shield", label: "Approve", big: true },
        { icon: "devices", label: "Publish" },
      ],
      cardTag: "Security & compliance",
      chips: [
        { icon: "techSeo", label: "Security audits" },
        { icon: "shield", label: "SSL implementation" },
        { icon: "person", label: "Stakeholder alignment" },
      ],
    },
  },
  // "Global sites in more than one language": one site, its language versions and regional teams; the three bullets as chips.
  "webflow-enterprise-agency:2": {
    framed: true,
    component: IlOrbit,
    props: {
      centerTag: "One site",
      versions: ["Language version A", "Language version B", "Language version C", "Language version D"],
      teamTag: "Regional team",
      chips: [
        { icon: "cms", label: "Multi-language CMS" },
        { icon: "research", label: "Localization workflows" },
        { icon: "reporting", label: "Approval steps" },
      ],
    },
  },
  // "Integrations and analytics wired in during the build": the three bullets.
  "webflow-enterprise-agency:4": {
    framed: true,
    component: IlHub,
    props: {
      cards: [
        { tag: "CRM & automation", tiles: [{ logo: "hubspot" }, { logo: "salesforce" }, { logo: "pipedrive" }] },
        { tag: "GA4 & conversions", tiles: [{ logo: "ga" }, { icon: "funnel" }] },
        { tag: "Custom API", tiles: [{ icon: "api" }, { icon: "code" }] },
      ],
      chips: [
        { icon: "person", label: "CRM integration" },
        { icon: "analytics", label: "Conversion tracking" },
        { icon: "api", label: "Custom API integrations" },
      ],
    },
  },
  // "A dedicated team and response times after launch": the support team (same team, project manager, designers, developers); priority SLA, urgent fixes, check-ins, reviews.
  "webflow-enterprise-agency:5": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "person", label: "Same team" },
        { icon: "reporting", label: "Project manager" },
        { icon: "graphics", label: "Designers" },
        { icon: "code", label: "Developers" },
      ],
      inner: [
        { icon: "speed", label: "Priority SLA" },
        { icon: "techSeo", label: "Urgent fixes" },
        { icon: "calendar", label: "Monthly check-ins" },
        { icon: "analytics", label: "Quarterly reviews" },
      ],
    },
  },

  // /website-redesign (docs/brief-next-pages.md). Labels from the page text.
  // "Start with what your current site already wins": the five groups (stand-in for the five-way triage diagram).
  "website-redesign:1": {
    framed: true,
    component: IlSiteMap,
    props: {
      root: "Current site",
      pages: [
        { icon: "shield", label: "Keep" },
        { icon: "funnel", label: "Improve" },
        { icon: "puzzle", label: "Merge" },
        { icon: "doc", label: "Retire" },
        { icon: "docPencil", label: "Add" },
      ],
    },
  },
  // "Rebuild on a system your marketing team can run": component library, CMS structure, integrations; "variables and design tokens".
  "website-redesign:2": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "Component library",
      items: [
        { icon: "systems", label: "Sections" },
        { icon: "cms", label: "CMS structure" },
        { icon: "api", label: "Integrations" },
      ],
      tokens: ["Variables", "Design tokens"],
    },
  },
  // "Protect your rankings through launch": URL map with 301s (content note: reuse the /webflow-migration URL map); chips = bold lead-ins.
  "website-redesign:3": {
    framed: true,
    component: IlRedirectMap,
    props: {
      fromTag: "Old URL",
      toTag: "New address",
      rows: [
        { from: "/old-page", to: "/new-page", badge: "301" },
        { from: "/blog/old-post", to: "/blog/new-post", badge: "301" },
        { from: "/category/news", to: "/blog", badge: "301" },
        { from: "/about-us-2", to: "/about", badge: "301" },
      ],
      chips: [
        { icon: "techSeo", label: "URL map" },
        { icon: "devices", label: "Testing on staging" },
        { icon: "analytics", label: "Monitoring after launch" },
      ],
    },
  },
  // "Fast, findable and ready for AI search": the content file's tags (outer) and the three metrics plus server rendering (inner).
  "website-redesign:4": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "speed", label: "Core Web Vitals" },
        { icon: "techSeo", label: "Technical SEO" },
        { icon: "code", label: "Structured data" },
        { icon: "ai", label: "AEO" },
      ],
      inner: [
        { icon: "speed", label: "Largest Contentful Paint" },
        { icon: "ux", label: "Interaction to Next Paint" },
        { icon: "devices", label: "Cumulative Layout Shift" },
        { icon: "systems", label: "Content rendered on the server" },
      ],
    },
  },
  // "After launch: measure, fix, keep improving": "rankings, conversions and errors, then ... a short plan"; card = ongoing website support.
  "website-redesign:5": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "After launch",
      steps: [
        { icon: "chartSearch", label: "Rankings" },
        { icon: "funnel", label: "Conversions" },
        { icon: "code", label: "Errors" },
        { icon: "reporting", label: "Plan" },
      ],
      cardTag: "Ongoing website support",
      chips: [
        { icon: "calendar", label: "Weekly updates" },
        { icon: "funnel", label: "Quarterly CRO audits" },
        { icon: "techSeo", label: "Technical SEO monitoring" },
      ],
    },
  },
  // /webflow-seo-agency (docs/brief-next-pages.md). Labels from the page text.
  // "Start with a Webflow SEO audit, not a keyword list": the bold lead-ins (stand-in for the audit checklist).
  "webflow-seo-agency:1": {
    framed: true,
    component: IlSiteMap,
    props: {
      root: "SEO audit",
      pages: [
        { icon: "techSeo", label: "Index & crawl" },
        { icon: "cms", label: "CMS architecture" },
        { icon: "speed", label: "Performance" },
        { icon: "chartSearch", label: "Search baseline" },
        { icon: "ai", label: "AI visibility baseline" },
      ],
    },
  },
  // "The Webflow SEO problems we fix most often": lead-ins of the problems listed.
  "webflow-seo-agency:2": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "Webflow SEO fixes",
      items: [
        { icon: "shield", label: "Staging indexing" },
        { icon: "cms", label: "CMS content" },
        { icon: "systems", label: "Canonicals" },
      ],
      tokens: ["Redirect imports", "Schema gaps"],
    },
  },
  // "AI search on Webflow": the content file's legend as chips; cards = structured data, crawler access, Bing.
  "webflow-seo-agency:3": {
    framed: true,
    component: IlHub,
    props: {
      centerLogo: "webflow",
      cards: [
        { tag: "Structured data", tiles: [{ icon: "code" }, { icon: "cms" }] },
        { tag: "Crawler access", tiles: [{ icon: "ai" }, { icon: "techSeo" }] },
        { tag: "Bing and Copilot", tiles: [{ icon: "chartSearch" }, { icon: "analytics" }] },
      ],
      chips: [
        { icon: "systems", label: "Built-in setting" },
        { icon: "api", label: "Integration" },
        { icon: "code", label: "Custom code" },
      ],
    },
  },
  // "Authority that moves rankings and AI answers": the content file's tags (outer) and the lead-ins (inner).
  "webflow-seo-agency:4": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "doc", label: "Lists" },
        { icon: "puzzle", label: "Partners" },
        { icon: "research", label: "Digital PR" },
        { icon: "person", label: "Reviews" },
      ],
      inner: [
        { icon: "reporting", label: "Roundups" },
        { icon: "api", label: "Integration listings" },
        { icon: "analytics", label: "Your own data" },
        { icon: "ux", label: "Communities" },
      ],
    },
  },
  // "Reporting you can take to a pipeline meeting": the lead-ins; chips = organic traffic, rankings, AI visibility.
  "webflow-seo-agency:5": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "Monthly report",
      steps: [
        { icon: "funnel", label: "Pipeline" },
        { icon: "chartSearch", label: "Search Console" },
        { icon: "ai", label: "AI visibility" },
        { icon: "calendar", label: "Roadmap" },
      ],
      cardTag: "SEO performance",
      chips: [
        { icon: "analytics", label: "Organic traffic" },
        { icon: "reporting", label: "Rankings" },
        { icon: "ai", label: "AI visibility" },
      ],
    },
  },

  // /cybersecurity-web-design (docs/brief-next-pages.md). Labels from the page text.
  // "Technical depth your engineers can find in two clicks": the page types.
  "cybersecurity-web-design:1": {
    framed: true,
    component: IlSiteMap,
    props: {
      root: "Navigation",
      pages: [
        { icon: "devices", label: "Platform pages" },
        { icon: "research", label: "Use-case pages" },
        { icon: "api", label: "Integrations" },
        { icon: "chartSearch", label: "Comparisons" },
        { icon: "doc", label: "Research" },
      ],
    },
  },
  // "A website built to pass your own security review": the bold lead-ins.
  "cybersecurity-web-design:2": {
    framed: true,
    component: IlAccessFlow,
    props: {
      tag: "Role-based publishing",
      steps: [
        { icon: "graphics", label: "Editors" },
        { icon: "ux", label: "Reviewers" },
        { icon: "shield", label: "Publishers", big: true },
      ],
      cardTag: "Attack surface",
      chips: [
        { icon: "code", label: "Fewer third-party scripts" },
        { icon: "doc", label: "Forms that collect less" },
        { icon: "techSeo", label: "Security reviews" },
      ],
    },
  },
  // "Search and AI visibility for security vendors": the content file's tags (outer) and the lead-ins (inner).
  "cybersecurity-web-design:3": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "chartSearch", label: "Comparisons" },
        { icon: "research", label: "Research" },
        { icon: "techSeo", label: "Technical SEO" },
        { icon: "ai", label: "AI visibility" },
      ],
      inner: [
        { icon: "person", label: "Peer recommendations" },
        { icon: "ai", label: "AI answers" },
        { icon: "analytics", label: "Search Console" },
        { icon: "funnel", label: "Pipeline data" },
      ],
    },
  },
  // "Built for the team that runs it after launch": the bold lead-ins; card = ongoing website support.
  "cybersecurity-web-design:4": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "Training & handoff",
      steps: [
        { icon: "systems", label: "Component library" },
        { icon: "cms", label: "CMS" },
        { icon: "ux", label: "Live sessions" },
        { icon: "doc", label: "CMS guide" },
      ],
      cardTag: "Ongoing website support",
      chips: [
        { icon: "calendar", label: "Weekly updates" },
        { icon: "speed", label: "Priority SLA" },
      ],
    },
  },

  // /aeo-agency (docs/brief-next-pages.md). Labels from the page text.
  // "Why AI search now shapes B2B software shortlists": the bold lead-ins and source names (stand-in for the four stat tiles).
  "aeo-agency:1": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "ai", label: "Research starts in chat" },
        { icon: "chartSearch", label: "AI in nearly every purchase" },
        { icon: "person", label: "AI names vendors" },
        { icon: "funnel", label: "Fewer clicks" },
      ],
      inner: [
        { icon: "research", label: "G2" },
        { icon: "reporting", label: "Forrester" },
        { icon: "research", label: "G2" },
        { icon: "analytics", label: "Pew Research" },
      ],
    },
  },
  // "What AEO and GEO actually involve": the base layer and blocks in the content note (stand-in for the layered diagram).
  "aeo-agency:2": {
    framed: true,
    component: IlSiteMap,
    props: {
      root: "SEO foundations",
      pages: [
        { icon: "chartSearch", label: "Prompt tracking" },
        { icon: "docPencil", label: "Answer-shaped pages" },
        { icon: "person", label: "Third-party presence" },
        { icon: "systems", label: "Entity consistency" },
      ],
    },
  },
  // "What the evidence says gets cited": the bold lead-ins.
  "aeo-agency:3": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "What gets cited",
      items: [
        { icon: "reporting", label: "Statistics" },
        { icon: "doc", label: "Quotations" },
        { icon: "research", label: "Lists" },
      ],
      tokens: ["Third-party pages", "Sources"],
    },
  },
  // "How we measure AI search visibility": the content file's tags (outer) and the lead-ins (inner).
  "aeo-agency:4": {
    framed: true,
    component: IlRings,
    props: {
      outer: [
        { icon: "ai", label: "Mention rate" },
        { icon: "doc", label: "Citations" },
        { icon: "analytics", label: "AI referrals" },
        { icon: "techSeo", label: "Search Console" },
      ],
      inner: [
        { icon: "chartSearch", label: "Prompt set" },
        { icon: "funnel", label: "Pipeline" },
        { icon: "research", label: "AI Overviews" },
        { icon: "ai", label: "AI Mode" },
      ],
    },
  },
  // "What you get every month": the bold lead-ins; chips = "what changed, what we shipped and what's next".
  "aeo-agency:5": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "Every month",
      steps: [
        { icon: "reporting", label: "Visibility report" },
        { icon: "code", label: "Shipped work" },
        { icon: "person", label: "Outreach log" },
        { icon: "calendar", label: "Next month's plan" },
      ],
      cardTag: "Growth (SEO/GEO + CRO)",
      chips: [
        { icon: "analytics", label: "What changed" },
        { icon: "devices", label: "What we shipped" },
        { icon: "calendar", label: "What's next" },
      ],
    },
  },
  // "How a headless CMS works": the content note's four boxes; chips = "CRM, analytics, product data" feeding the front end.
  "headless-cms-agency:1": {
    framed: true,
    component: IlJourney,
    props: {
      tag: "Content delivery",
      steps: [
        { icon: "cms", label: "Headless CMS" },
        { icon: "api", label: "Content API" },
        { icon: "code", label: "Next.js or Astro front end" },
        { icon: "speed", label: "CDN" },
      ],
      cardTag: "The front end",
      chips: [
        { icon: "person", label: "CRM" },
        { icon: "analytics", label: "Analytics" },
        { icon: "systems", label: "Product data" },
      ],
    },
  },
  // "When a headless build is worth it": the content note's five labels.
  "headless-cms-agency:2": {
    framed: true,
    component: IlBuilder,
    props: {
      tag: "Headless build",
      items: [
        { icon: "systems", label: "Product data" },
        { icon: "devices", label: "App features" },
        { icon: "code", label: "Engineering workflow" },
      ],
      tokens: ["Platform limits", "Coding agents"],
    },
  },
  // Labels: the content note's eight step names (section 12), the guide's numbered steps.
  "webflow-vs-custom-code:1": {
    component: FlowDiagram,
    props: {
      numbered: true,
      columns: 4,
      steps: [
        { label: "Benchmark" },
        { label: "Export everything" },
        { label: "Map URLs" },
        { label: "Rebuild the SEO basics" },
        { label: "Move the files" },
        { label: "Test on staging" },
        { label: "Launch" },
        { label: "Monitor" },
      ],
    },
  },
  // Labels: the content note of section 5 ("Webflow to Next.js: 988", "Next.js to Webflow: 95", source line).
  "webflow-vs-custom-code:2": {
    component: BarDiagram,
    props: {
      bars: [
        { label: "Webflow to Next.js", value: 988 },
        { label: "Next.js to Webflow", value: 95 },
      ],
      source: "TechnologyChecker, crawl published July 2, 2026",
    },
  },
};

export type ResolvedVisual =
  | { kind: "asset"; asset: ImageMetadata }
  | { kind: "diagram"; diagram: DiagramEntry }
  | { kind: "placeholder" };

/**
 * What renders for a visual, in brief 5.9 order. `undefined` = nothing
 * (production without an asset or a diagram: the section is one column).
 */
export function resolveVisual(
  visual: { slug: string; n: number; key: string } | undefined,
  includeDrafts: boolean,
): ResolvedVisual | undefined {
  if (!visual) return undefined;
  const asset = findAsset(visual.slug, visual.n);
  if (asset) return { kind: "asset", asset };
  const diagram = DIAGRAMS[visual.key];
  if (diagram) return { kind: "diagram", diagram };
  return includeDrafts ? { kind: "placeholder" } : undefined;
}

/**
 * Article header illustrations (blog template, lead 2026-10-07), by page.
 * Labels come from the article's text. A page without one keeps the
 * screenshot collage.
 */
export const HEROES: Record<string, DiagramEntry> = {
  // The guide's steps: old URLs, plugins and SEO fields move to new URLs, CMS Collections and 301 redirects.
  "wordpress-to-webflow-migration": {
    component: IlHero,
    props: {
      from: {
        tag: "WordPress",
        items: [
          { icon: "doc", label: "/old-page" },
          { icon: "puzzle", label: "Plugins" },
          { icon: "techSeo", label: "SEO fields" },
        ],
      },
      to: {
        tag: "Webflow",
        items: [
          { icon: "doc", label: "/new-page" },
          { icon: "cms", label: "CMS Collections" },
          { icon: "api", label: "301 redirects" },
        ],
      },
    },
  },
  // What the buyer is doing (learning, evaluating, deciding) and the pages that answer it.
  "b2b-saas-website-pages": {
    component: IlHero,
    props: {
      from: {
        tag: "Buyer",
        items: [
          { icon: "ux", label: "Learning" },
          { icon: "chartSearch", label: "Evaluating" },
          { icon: "reporting", label: "Deciding" },
        ],
      },
      to: {
        tag: "Website",
        items: [
          { icon: "devices", label: "Product pages" },
          { icon: "person", label: "Customers & proof" },
          { icon: "doc", label: "Demo or contact" },
        ],
      },
    },
  },
  // The Enterprise release path (branch, review, approve, publish to staging and production) and roles.
  "webflow-enterprise": {
    component: IlHero,
    props: {
      from: {
        tag: "Page branch",
        items: [
          { icon: "graphics", label: "Branch a page" },
          { icon: "ux", label: "Submit for review" },
          { icon: "shield", label: "Approve" },
        ],
      },
      to: {
        tag: "Release",
        items: [
          { icon: "devices", label: "Staging" },
          { icon: "speed", label: "Production" },
          { icon: "person", label: "Roles & permissions" },
        ],
      },
    },
  },
  // The section 1 content note: three columns, two labels each.
  "webflow-vs-custom-code": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Stay on Webflow",
          items: [
            { icon: "person", label: "Marketers build pages" },
            { icon: "systems", label: "Webflow runs hosting" },
          ],
        },
        {
          tag: "Add code to Webflow",
          items: [
            { icon: "api", label: "Webflow Cloud apps" },
            { icon: "puzzle", label: "React code components" },
          ],
        },
        {
          tag: "Move to custom code",
          items: [
            { icon: "code", label: "Next.js or Astro" },
            { icon: "cms", label: "Headless CMS" },
          ],
        },
      ],
    },
  },

  // Blog posts (content-drafts/blog/, lead 2026-10-15), keyed by slug.
  // The baseline to record, then the redirect map, launch day and the 90-day plan.
  "website-redesign-seo-checklist": {
    component: IlHero,
    props: {
      from: {
        tag: "Baseline",
        items: [
          { icon: "chartSearch", label: "Search performance" },
          { icon: "funnel", label: "Conversions" },
          { icon: "doc", label: "Every URL" },
        ],
      },
      to: {
        tag: "Launch",
        items: [
          { icon: "api", label: "Redirect map" },
          { icon: "calendar", label: "Launch day" },
          { icon: "reporting", label: "90-day monitoring" },
        ],
      },
    },
  },
  // The example plan's seven phases, grouped by week.
  "how-long-does-a-website-redesign-take": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Weeks 1 to 2",
          items: [
            { icon: "ux", label: "Audit and business goals" },
            { icon: "reporting", label: "Website strategy plan" },
          ],
        },
        {
          tag: "Weeks 3 to 8",
          items: [
            { icon: "docPencil", label: "Wireframes and content" },
            { icon: "graphics", label: "UI design" },
            { icon: "code", label: "Development" },
          ],
        },
        {
          tag: "Weeks 9 to 11",
          items: [
            { icon: "api", label: "Content migration" },
            { icon: "speed", label: "Launch and handoff" },
          ],
        },
      ],
    },
  },
  // "What changes for each Site plan": plan today → plan after, with its main limit.
  "webflow-price-increase": {
    component: IlHero,
    props: {
      from: {
        tag: "Plan today",
        items: [
          { icon: "doc", label: "Basic" },
          { icon: "cms", label: "CMS" },
          { icon: "systems", label: "Business" },
        ],
      },
      to: {
        tag: "Plan after",
        items: [
          { icon: "doc", label: "Basic: 300 pages" },
          { icon: "cms", label: "Premium: 20,000 items" },
          { icon: "speed", label: "Premium: 50 GB" },
        ],
      },
    },
  },
  // What becomes "your code's job instead of the platform's" on a headless build.
  "headless-cms-seo": {
    component: IlHero,
    props: {
      from: {
        tag: "Headless CMS",
        items: [
          { icon: "cms", label: "Content" },
          { icon: "techSeo", label: "SEO fields" },
          { icon: "devices", label: "Previews" },
        ],
      },
      to: {
        tag: "Your code",
        items: [
          { icon: "code", label: "Rendering" },
          { icon: "api", label: "Redirects" },
          { icon: "chartSearch", label: "Sitemaps" },
        ],
      },
    },
  },
  // Where buyers research, and the pages they need before a first call.
  "what-b2b-buyers-need-from-your-website": {
    component: IlHero,
    props: {
      from: {
        tag: "Buyers",
        items: [
          { icon: "ux", label: "Research alone" },
          { icon: "ai", label: "AI chatbots" },
          { icon: "person", label: "Review sites" },
        ],
      },
      to: {
        tag: "Your website",
        items: [
          { icon: "doc", label: "Pricing" },
          { icon: "shield", label: "Security" },
          { icon: "puzzle", label: "Integrations" },
        ],
      },
    },
  },
  // The three tools compared, in the order to set them up.
  "webflow-analytics": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Webflow Analyze",
          items: [
            { icon: "analytics", label: "Clicks" },
            { icon: "devices", label: "Scroll depth" },
          ],
        },
        {
          tag: "GA4",
          items: [
            { icon: "funnel", label: "Leads" },
            { icon: "reporting", label: "Key events" },
          ],
        },
        {
          tag: "Google Tag Manager",
          items: [
            { icon: "puzzle", label: "Several tags" },
            { icon: "code", label: "Third-party tags" },
          ],
        },
      ],
    },
  },
  // "Where each AI source should show up in GA4".
  "ai-traffic-in-ga4": {
    component: IlHero,
    props: {
      from: {
        tag: "AI assistants",
        items: [
          { icon: "ai", label: "ChatGPT" },
          { icon: "ai", label: "Perplexity" },
          { icon: "ai", label: "Claude" },
        ],
      },
      to: {
        tag: "GA4",
        items: [
          { icon: "analytics", label: "AI Assistant channel" },
          { icon: "api", label: "Referral" },
          { icon: "reporting", label: "Custom channel group" },
        ],
      },
    },
  },
  // "robots.txt, sitemap.xml, and llms.txt compared".
  "do-you-need-an-llms-txt-file": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "robots.txt",
          items: [
            { icon: "shield", label: "URLs they may request" },
            { icon: "ai", label: "AI crawlers" },
          ],
        },
        {
          tag: "sitemap.xml",
          items: [
            { icon: "doc", label: "URLs to find" },
            { icon: "chartSearch", label: "Search engines" },
          ],
        },
        {
          tag: "llms.txt",
          items: [
            { icon: "docPencil", label: "Key pages" },
            { icon: "ai", label: "AI agents" },
          ],
        },
      ],
    },
  },
  // Separate crawlers "for training, for search, and for visits a user triggers".
  "ai-crawlers-robots-txt": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Training",
          items: [
            { icon: "ai", label: "GPTBot" },
            { icon: "ai", label: "ClaudeBot" },
          ],
        },
        {
          tag: "Search",
          items: [
            { icon: "chartSearch", label: "OAI-SearchBot" },
            { icon: "chartSearch", label: "Claude-SearchBot" },
          ],
        },
        {
          tag: "User-triggered",
          items: [
            { icon: "person", label: "ChatGPT-User" },
            { icon: "person", label: "Claude-User" },
          ],
        },
      ],
    },
  },
  // Blog wave 2 (lead 2026-10-17).
  // "Mapping WordPress post data to Webflow CMS fields".
  "import-wordpress-to-webflow": {
    component: IlHero,
    props: {
      from: {
        tag: "WordPress",
        items: [
          { icon: "docPencil", label: "Content" },
          { icon: "graphics", label: "Featured image" },
          { icon: "person", label: "Author" },
        ],
      },
      to: {
        tag: "Webflow CMS",
        items: [
          { icon: "doc", label: "Rich text" },
          { icon: "graphics", label: "Image field" },
          { icon: "cms", label: "Reference field" },
        ],
      },
    },
  },
  // "the week before launch, launch day, and the first week after".
  "website-launch-checklist": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Week before",
          items: [
            { icon: "api", label: "Redirect map" },
            { icon: "funnel", label: "Forms" },
          ],
        },
        {
          tag: "Launch day",
          items: [
            { icon: "techSeo", label: "Robots and noindex" },
            { icon: "chartSearch", label: "Sitemap" },
          ],
        },
        {
          tag: "First week",
          items: [
            { icon: "reporting", label: "Search Console" },
            { icon: "analytics", label: "Key events" },
          ],
        },
      ],
    },
  },
  // "What the platform handles and what you still own".
  "is-webflow-good-for-seo": {
    component: IlHero,
    props: {
      from: {
        tag: "Webflow handles",
        items: [
          { icon: "code", label: "HTML output" },
          { icon: "chartSearch", label: "XML sitemap" },
          { icon: "api", label: "301 redirects" },
        ],
      },
      to: {
        tag: "You still own",
        items: [
          { icon: "docPencil", label: "Content" },
          { icon: "ux", label: "Internal links" },
          { icon: "reporting", label: "Monitoring" },
        ],
      },
    },
  },
  // Measurement first, then research, then the ranked fixes.
  "cro-audit": {
    component: IlColumns,
    props: {
      columns: [
        {
          tag: "Measurement",
          items: [
            { icon: "analytics", label: "Key events" },
            { icon: "funnel", label: "Funnel analysis" },
          ],
        },
        {
          tag: "Research",
          items: [
            { icon: "person", label: "Usability tests" },
            { icon: "flask", label: "Session recordings" },
          ],
        },
        {
          tag: "Fixes",
          items: [
            { icon: "reporting", label: "Prioritize fixes" },
            { icon: "calendar", label: "One change at a time" },
          ],
        },
      ],
    },
  },
};
