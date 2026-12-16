import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { HOME_TITLE, LEGAL_NAME, ONE_LINE_DESCRIPTION, PRIMARY_CTA } from "../src/lib/brand.ts";
import { copyToText } from "../src/lib/content/copy.ts";
import { isConfirmed, isIsoDate, isPending, pending } from "../src/lib/content/field.ts";
import { SEO, type SeoRoute } from "../src/content/seo.ts";
import { SITE } from "../src/content/site.ts";
import { LENDER_COUNT, STATS, STATS_AS_OF, STATS_FOOTNOTE, formatAsOfDate, formatStat, statPart } from "../src/content/stats.ts";
import { LENDER_NAME_COUNT } from "../src/content/lenders.ts";
import type { Cta, Field } from "../src/content/types/common.ts";
import { HOME_BANDS, type HomeBand } from "../src/content/home.ts";
import { INDIA_SERVICES, SERVICES, US_SERVICE, getService } from "../src/content/services/index.ts";
import { FAQ_SETS } from "../src/content/faqs/index.ts";
import { INDUSTRIES } from "../src/content/industries.ts";
import { TEAM } from "../src/content/team.ts";
import type { Copy } from "../src/content/types/common.ts";

const today = new Date().toISOString().slice(0, 10);

/** Pending ID of a field, or "confirmed". */
const state = <T>(field: Field<T>): string => (isPending(field) ? field.id : "confirmed");

describe("copyToText", () => {
  it("joins text and uses the brief's placeholder for pending parts", () => {
    assert.equal(copyToText("plain"), "plain");
    assert.equal(copyToText(["from ", pending("B4", "[25+]"), " lenders"]), "from [25+] lenders");
    assert.equal(copyToText(["call ", pending("D6")]), "call [pending D6]");
  });
});

describe("site settings (site.ts)", () => {
  it("reuses the approved identity from brand.ts (GEN-01, GEN-11, GEN-18)", () => {
    assert.equal(SITE.identity.legalName, LEGAL_NAME);
    assert.equal(SITE.identity.description, ONE_LINE_DESCRIPTION);
    assert.equal(SITE.identity.primaryCta, PRIMARY_CTA);
  });

  it("keeps the tagline pending under A10", () => {
    assert.equal(state(SITE.tagline), "A10");
  });

  it("links each unconfirmed value to the right pending-data.md item", () => {
    for (const [key, field] of Object.entries(SITE.contact)) {
      if (isPending(field)) assert.equal(field.id, "D6", `contact.${key}`);
    }
    for (const [key, field] of Object.entries(SITE.legal)) {
      if (isPending(field)) assert.equal(field.id, "D4", `legal.${key}`);
    }
    if (isPending(SITE.social)) assert.equal(SITE.social.id, "D7");
    if (isPending(SITE.citiesServed)) assert.equal(SITE.citiesServed.id, "A8");
  });

  it("checks the format of legal identifiers once they are confirmed", () => {
    // LLPIN: AAA-1234. GSTIN: 15 characters (2-digit state code + PAN + entity + Z + check).
    if (isConfirmed(SITE.legal.llpin)) assert.match(SITE.legal.llpin.value, /^[A-Z]{3}-\d{4}$/);
    if (isConfirmed(SITE.legal.gstin)) {
      assert.match(SITE.legal.gstin.value, /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/);
    }
    if (isConfirmed(SITE.contact.email)) assert.match(SITE.contact.email.value, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });
});

describe("SEO (seo.ts, SEO-02, SEO-03)", () => {
  const routes = Object.keys(SEO) as SeoRoute[];

  it("covers exactly the eight routes in the brief's SEO table", () => {
    assert.deepEqual(routes.sort(), [
      "/",
      "/capital-advisory",
      "/cfo-services",
      "/compliance",
      "/fundraising",
      "/ipo-readiness",
      "/tools/business-loan-eligibility",
      "/us-tax-outsourcing",
    ]);
  });

  it("uses HOME_TITLE from brand.ts for the home page", () => {
    assert.equal(SEO["/"].title, HOME_TITLE);
  });

  it("keeps titles under 60 and descriptions under 155 characters", () => {
    for (const route of routes) {
      const title = copyToText(SEO[route].title);
      const description = copyToText(SEO[route].description);
      assert.ok(title.length < 60, `${route} title is ${title.length} characters`);
      assert.ok(description.length < 155, `${route} description is ${description.length} characters`);
    }
  });

  it("ends every title with the brand suffix and lists keywords", () => {
    for (const route of routes) {
      assert.ok(copyToText(SEO[route].title).endsWith(" | Finient"), route);
      assert.ok((SEO[route].keywords ?? []).length > 0, route);
    }
  });
});

describe("statistics (stats.ts, PRF-01, GEN-20)", () => {
  it("defines Addendum 2's six figures and the brief's three still-pending numbers, once each", () => {
    assert.deepEqual(STATS.map((s) => s.id), [
      "years-arranging-loans", "loans-disbursed", "loans-arranged", "lending-partners", "on-time-filing-rate",
      "finance-professionals", "businesses-served", "filings-last-fy", "us-returns-last-season",
    ]);
  });

  it("states a source of truth and where each number appears", () => {
    for (const stat of STATS) {
      assert.ok(stat.sourceOfTruth.trim().length > 0, stat.id);
      assert.ok(stat.usedOn.length > 0, stat.id);
    }
  });

  it("confirms only the client's figures (Addendum 2; key facts, 9 Dec 2026), written exactly; everything else stays pending", () => {
    const shown = Object.fromEntries(STATS.map((s) => [s.id, isConfirmed(s.figure) ? formatStat(s.figure.value) : s.figure.id]));
    assert.deepEqual(shown, {
      "years-arranging-loans": "14+",
      "loans-disbursed": "₹750 Cr+",
      "loans-arranged": "500+",
      "lending-partners": "30+",
      "on-time-filing-rate": "100%",
      "finance-professionals": "25+",
      "businesses-served": "B2",
      "filings-last-fy": "B5",
      "us-returns-last-season": "B7",
    });
  });

  it("records a source for every confirmed number, rounded and in range", () => {
    for (const stat of STATS) {
      if (!isConfirmed(stat.figure)) continue;
      const { value, suffix, sourceRef } = stat.figure.value;
      assert.ok(sourceRef.trim().length > 0, `${stat.id}: source record`);
      assert.ok(Number.isInteger(value) && value >= 0, `${stat.id}: value`);
      if (suffix === "%") assert.ok(value <= 100, `${stat.id}: percent`);
    }
  });

  it("shows the as-of date only once confirmed (B16); never an unconfirmed date", () => {
    assert.deepEqual(pendingIdsIn(STATS_FOOTNOTE), []);
    if (isPending(STATS_AS_OF)) {
      assert.equal(STATS_AS_OF.id, "B16");
      assert.equal(copyToText(STATS_FOOTNOTE), "Loan figures cover loans arranged by our partners since 2012.");
    } else {
      assert.ok(isIsoDate(STATS_AS_OF.value) && STATS_AS_OF.value <= today, `as-of ${STATS_AS_OF.value}`);
      assert.match(copyToText(STATS_FOOTNOTE), /^Figures as of .+\. Loan figures cover loans arranged by our partners since 2012\.$/);
    }
  });

  it("writes a confirmed as-of date the way Addendum 2 does", () => {
    assert.equal(formatAsOfDate("2026-10-31"), "31 October 2026");
    assert.equal(formatAsOfDate("2027-03-01"), "1 March 2027");
  });

  it("uses one lender count everywhere: hero, homepage FAQ and SEO descriptions read stats.ts", () => {
    assert.equal(LENDER_COUNT, statPart("lending-partners"));
    assert.equal(LENDER_COUNT, "30+");
    // "30+" must stay true of the Lending Partners page.
    assert.ok(LENDER_NAME_COUNT >= 30, `${LENDER_NAME_COUNT} lenders listed`);
    const hero = HOME_BANDS.find((b) => b.type === "hero");
    assert.ok(hero && hero.type === "hero" && Array.isArray(hero.subhead) && hero.subhead.includes(LENDER_COUNT));
    const q1 = FAQ_SETS.home.items.find((q) => q.id === "about-what-we-do");
    assert.ok(q1 && Array.isArray(q1.answer) && q1.answer.includes(LENDER_COUNT));
    for (const route of ["/", "/capital-advisory"] as const) {
      const d = SEO[route].description;
      assert.ok(Array.isArray(d) && d.includes(LENDER_COUNT), route);
    }
  });
});

describe("services (services/, GEN-02, HOME-07, NAV-02/03)", () => {
  it("has exactly the six approved services, in the brief's order", () => {
    assert.deepEqual(
      SERVICES.map((s) => s.slug),
      ["cfo-services", "capital-advisory", "compliance", "ipo-readiness", "fundraising", "us-tax-outsourcing"],
    );
  });

  it("routes each service to /<slug> and has SEO for it", () => {
    for (const s of SERVICES) {
      assert.equal(s.href, `/${s.slug}`);
      assert.ok(s.href in SEO, `${s.slug}: no SEO entry`);
      assert.equal(getService(s.slug), s);
    }
  });

  it("puts five services in the India mega-menu and US Taxation on its own", () => {
    assert.equal(INDIA_SERVICES.length, 5);
    assert.equal(US_SERVICE.slug, "us-tax-outsourcing");
    assert.ok(!INDIA_SERVICES.includes(US_SERVICE));
  });

  it("has non-empty card and hero copy, with at most one primary button per hero", () => {
    for (const s of SERVICES) {
      assert.ok(s.card.title && s.card.oneLine && s.hero.h1, s.slug);
      assert.ok(s.card.ticks.every((t) => t.trim().length > 0), s.slug);
      assert.ok(copyToText(s.hero.subhead).length > 0, s.slug);
      assert.ok(s.hero.ctas.filter((c) => c.kind === "primary").length <= 1, s.slug);
    }
  });

  it("uses Addendum 2's confirmed Capital Advisory sub-head", () => {
    const capitalSub = copyToText(getService("capital-advisory").hero.subhead);
    assert.match(capitalSub, /^Since 2012 we have arranged more than ₹750 crore across 500\+ business and home loans/);
  });

  it("links related tools only to internal tool pages", () => {
    for (const s of SERVICES) {
      if (s.relatedTool) assert.match(s.relatedTool, /^\/(tools\/[a-z-]+|sample-mis)$/, s.slug);
    }
  });
});

describe("homepage (home.ts, HOME-01…18)", () => {
  const band = <T extends HomeBand["type"]>(type: T) => {
    const found = HOME_BANDS.find((b) => b.type === type);
    assert.ok(found, `missing band ${type}`);
    return found as Extract<HomeBand, { type: T }>;
  };

  it("has the 14 bands in the brief's order", () => {
    assert.deepEqual(
      HOME_BANDS.map((b) => b.type),
      ["hero", "trustStrip", "painCards", "services", "whyOneFirm", "howWeStart", "monthlyInbox",
        "results", "testimonials", "tools", "industries", "people", "faq", "closing"],
    );
  });

  it("uses the brief's hero copy, with the client's confirmed lender count", () => {
    const hero = band("hero");
    assert.equal(hero.h1, "From books to bank to board. One finance partner for your business.");
    assert.ok(copyToText(hero.subhead).includes("from 30+ banks and NBFCs"));
    assert.equal(hero.ctas[0].kind, "primary");
  });

  it("labels the Sample MIS card as demonstration data and uses only Addendum 2 figures", () => {
    const card = band("hero").sampleMisCard;
    assert.equal(card.company, "Demo Manufacturing Co.");
    assert.match(card.demoNotice, /Demonstration data/);
    assert.match(card.demoNotice, /Fictional company, illustrative numbers/);
    assert.deepEqual(card.tiles.map((t) => t.value), ["₹48.22 Cr", "34.1%", "₹617 lakh", "₹533 lakh", "90%", "₹59 lakh"]);
    assert.equal(card.customerShares.reduce((sum, c) => sum + c.share, 0), 100);
    assert.match(card.tallyCheck, /within ₹2,140 on ₹48\.22 Cr of sales/);
  });

  it("shows Addendum 2's six counters with their exact labels, each figure once, and no unconfirmed date", () => {
    const strip = band("trustStrip");
    assert.deepEqual(strip.counters.map((c) => c.label), [
      "years arranging business and home loans",
      "in loans disbursed",
      "loans arranged",
      "banks and NBFCs we work with",
      "filings on time",
      "finance professionals",
    ]);
    const shown = strip.counters.map((c) =>
      c.figure.kind === "confirmed" ? `${c.figure.value.prefix ?? ""}${c.figure.value.value}${c.figure.value.suffix}` : c.figure.briefText,
    );
    assert.deepEqual(shown, ["14+", "₹750 Cr+", "500+", "30+", "100%", "25+"]);
    assert.equal(new Set(strip.counters.map((c) => c.label)).size, strip.counters.length, "no counter repeated");
    assert.deepEqual(pendingIdsIn(strip.footnote), []);
  });

  it("has six pain cards, a five-row comparison, four steps, six inbox items and six tool tiles", () => {
    assert.equal(band("painCards").cards.length, 6);
    assert.equal(band("whyOneFirm").comparison.rows.length, 5);
    assert.equal(band("howWeStart").steps.length, 4);
    assert.equal(band("monthlyInbox").items.length, 6);
    const tiles = band("tools").tiles;
    assert.equal(tiles.length, 6);
    assert.equal(new Set(tiles.map((t) => t.href)).size, 6);
    for (const t of tiles) assert.match(t.href, /^\/tools\/[a-z-]+$/);
  });

  it("ends the pain-card, why-one-firm and how-we-start bands with the primary button (HOME-01)", () => {
    for (const b of [band("painCards"), band("whyOneFirm"), band("howWeStart")]) assert.equal(b.cta.kind, "primary");
  });

  it("keeps results hidden and testimonials as empty placeholder slots (Addendum 2 §6)", () => {
    assert.equal(band("results").hideWhenEmpty, true);
    const slots = band("testimonials").slots;
    assert.deepEqual(slots.map((s) => s.service), ["CFO Services", "CFO Services", "Capital Advisory"]);
    for (const slot of slots) assert.deepEqual(Object.keys(slot), ["service"], "slots hold no quote or name");
  });
});

describe("calls to action", () => {
  const allCtas: Cta[] = [
    ...SERVICES.flatMap((s) => [...s.hero.ctas]),
    ...HOME_BANDS.flatMap((b) => ("ctas" in b ? [...b.ctas] : "cta" in b ? [b.cta] : [])),
  ];

  it("gives every labelled button text and every link an internal path", () => {
    for (const cta of allCtas) {
      if (cta.kind !== "primary") assert.ok(cta.label.trim().length > 0);
      if (cta.kind === "secondary") assert.match(cta.href, /^\/[a-z0-9/#-]*$/);
    }
  });
});

/** Pending IDs used inside a piece of Copy. */
const pendingIdsIn = (copy: Copy): string[] =>
  typeof copy === "string" ? [] : copy.flatMap((part) => (typeof part === "string" ? [] : [part.id]));

describe("industries (industries.ts, IND-01, HOME-15)", () => {
  it("lists the eight industries in the brief's order, with the homepage chip labels", () => {
    assert.deepEqual(INDUSTRIES.map((i) => i.chipLabel), [
      "Manufacturing",
      "Logistics and EXIM",
      "Trading and distribution",
      "Education and non-profits",
      "Life sciences",
      "Real estate and infrastructure",
      "Technology and startups",
      "Professional services",
    ]);
  });

  it("has unique URL-safe slugs and every table column filled", () => {
    assert.equal(new Set(INDUSTRIES.map((i) => i.slug)).size, 8);
    for (const i of INDUSTRIES) {
      assert.match(i.slug, /^[a-z]+(-[a-z]+)*$/);
      assert.ok(i.sector && i.watch && i.typicalWork, i.slug);
    }
  });

  it("is referenced by the homepage industries band", () => {
    assert.ok(HOME_BANDS.some((b) => b.type === "industries"));
  });
});

describe("team (team.ts, TEAM-01…04, HOME-16)", () => {
  const everyone = [...TEAM.partners, ...TEAM.associates];

  it("has Addendum 2's two partners and three associates, in order", () => {
    assert.deepEqual(TEAM.partners.map((p) => p.id), ["bhavik-doshi", "kashyap-joshi"]);
    assert.deepEqual(TEAM.associates.map((p) => p.id), ["sagar-kapadia", "ankita-gandhi", "niket-gandhi"]);
    for (const p of TEAM.partners) assert.equal(p.group, "partner");
    for (const p of TEAM.associates) assert.equal(p.group, "associate");
  });

  it("keeps associate profiles hidden until the ICAI position is confirmed (LEG-12, C7)", () => {
    assert.equal(TEAM.associateProfiles, "hidden");
  });

  it("invents no photos or LinkedIn links; the partners' one-liners are confirmed", () => {
    for (const p of everyone) {
      assert.equal(isPending(p.photo), true, `${p.id} photo`);
      assert.equal(isPending(p.linkedIn), true, `${p.id} LinkedIn`);
    }
    assert.deepEqual(TEAM.partners.map((p) => (p.homeLine.kind === "confirmed" ? p.homeLine.value : "")), [
      "Runs the numbers behind promoter-led businesses.",
      "Knows which lender says yes, and why.",
    ]);
  });

  it("links each person's unconfirmed details to their own pending-data.md item", () => {
    const own: Record<string, string> = {
      "bhavik-doshi": "C2",
      "kashyap-joshi": "C1",
      "sagar-kapadia": "C4",
      "ankita-gandhi": "C3",
      "niket-gandhi": "C9",
    };
    for (const p of everyone) {
      const ids = new Set([
        ...pendingIdsIn(p.name),
        ...pendingIdsIn(p.role),
        ...pendingIdsIn(p.bio),
        ...(isPending(p.photo) ? [p.photo.id] : []),
      ]);
      assert.deepEqual([...ids], [own[p.id]], p.id);
    }
  });

  it("never puts the word Partner on an associate's card (Addendum 2 dev note)", () => {
    for (const a of TEAM.associates) assert.ok(!/partner/i.test(copyToText(a.role)), a.id);
  });

  it("states the wider team size from the client's key facts (C5, 9 Dec 2026)", () => {
    assert.deepEqual(pendingIdsIn(TEAM.widerTeamLine), []);
    assert.equal(copyToText(TEAM.widerTeamLine), "25+ people across accounting, compliance, credit and US tax.");
  });

  it("gives each partner the client's designation and short profile; Partner, never Director (9 Dec 2026)", () => {
    assert.deepEqual(TEAM.partners.map((p) => copyToText(p.role)), [
      "Partner · Virtual CFO, Due Diligence and Transactions",
      "Partner · Capital Advisory and Lending",
    ]);
    assert.ok(TEAM.partners[0].shortProfile?.startsWith("Chartered Accountant (2012) with 14+ years"));
    assert.ok(TEAM.partners[1].shortProfile?.startsWith("Kashyap has arranged business and home loans since 2012"));
    for (const p of everyone) assert.ok(!/director/i.test(copyToText(p.role)), p.id);
    for (const a of TEAM.associates) assert.equal(a.shortProfile, undefined, a.id);
  });
});

describe("homepage FAQ (faqs/home.ts, HOME-17)", () => {
  const faq = FAQ_SETS.home;

  it("has Addendum 3's six homepage questions, in order", () => {
    assert.deepEqual(faq.items.map((q) => q.question), [
      "What does Finient do?",
      "Are you a CA firm? Do you do audits?",
      "Where are you based? Do you work outside Mumbai?",
      "How do we get started?",
      "What does a virtual CFO do that my accountant doesn't?",
      "What does it cost?",
    ]);
    assert.equal(new Set(faq.items.map((q) => q.id)).size, 6);
  });

  it("never mentions loan fees or commissions (Addendum 2 §5)", () => {
    const text = faq.items.map((q) => `${q.question} ${copyToText(q.answer)} ${(q.list ?? []).map(copyToText).join(" ")}`).join(" ");
    assert.ok(!/commission|success fee|lender pays|arranging a loan/i.test(text));
    assert.ok(faq.items.every((q) => q.hiddenUntil === undefined), "nothing hidden: the loan-fee question is deleted");
  });

  it("states the confirmed CFO pricing (Addendum 2 §5, Addendum 3 Q10)", () => {
    const cost = copyToText(faq.items.find((q) => q.id === "cfo-cost")!.answer);
    assert.match(cost, /CFO retainers start at ₹50,000 a month/);
    assert.match(cost, /₹1,00,000 a month for ₹25–100 crore, plus GST/);
  });

  it("states the confirmed lender count, and no unconfirmed cities or onboarding numbers", () => {
    const byId = Object.fromEntries(faq.items.map((q) => [q.id, q]));
    assert.ok(copyToText(byId["about-what-we-do"].answer).includes("through 30+ banks and NBFCs"));
    for (const q of faq.items) {
      assert.deepEqual(pendingIdsIn(q.answer), [], q.id);
      assert.deepEqual((q.list ?? []).flatMap(pendingIdsIn), [], q.id);
    }
    assert.ok(!/Thane|Pune/.test(copyToText(byId["about-location"].answer)), "A8 cities wait for the client");
  });

  it("keeps every homepage band free of pending placeholders (public cleanup, 2026-12-16)", () => {
    assert.ok(!/"kind":"pending"/.test(JSON.stringify(HOME_BANDS)));
  });

  it("is the set the homepage FAQ band points to", () => {
    const band = HOME_BANDS.find((b) => b.type === "faq");
    assert.ok(band && band.type === "faq");
    assert.equal(FAQ_SETS[band.faqSet], faq);
  });
});

describe("navigation (navigation.ts, brief p.4, NAV-01…09)", async () => {
  const { HEADER_NAV, FOOTER_COLUMNS, LEGAL_LINKS, LIVE_PHASE, isLive } = await import("../src/content/navigation.ts");
  const { TOOLS, SAMPLE_MIS_LINK } = await import("../src/content/tools.ts");
  const menu = (id: string) => {
    const item = HEADER_NAV.find((i) => i.kind === "menu" && i.id === id);
    assert.ok(item && item.kind === "menu", `menu ${id}`);
    return item;
  };

  it("orders the desktop header as the brief does", () => {
    // The brief's "US Taxation", renamed by the client (9 Dec 2026); the URL is unchanged.
    assert.deepEqual(HEADER_NAV.map((i) => i.label), ["Services", "US Tax Preparation", "Tools", "Insights", "About"]);
  });

  it("puts the five India services and Industries in the Services mega-menu, with one line each for services", () => {
    const services = menu("services");
    assert.equal(services.layout, "mega");
    assert.deepEqual(services.items.map((l) => l.href), [...INDIA_SERVICES.map((s) => s.href), "/industries"]);
    for (const link of services.items.slice(0, 5)) assert.ok(link.description, link.label);
    assert.ok(!services.items.some((l) => l.href === US_SERVICE.href), "US Tax Preparation must not be in the India menu");
  });

  it("makes US Tax Preparation its own top-level link (NAV-02)", () => {
    const us = HEADER_NAV[1];
    assert.equal(us.kind, "link");
    assert.equal(us.kind === "link" && us.href, "/us-tax-outsourcing");
  });

  it("starts the Tools menu with Sample MIS (NAV-09) and lists the brief's About items", () => {
    assert.equal(menu("tools").items[0], SAMPLE_MIS_LINK);
    assert.deepEqual(menu("about").items.map((l) => l.label), ["About", "Team", "Results", "Careers"]);
  });

  it("links only live (Phase 1) pages; Phase 2 items stay out of the navigation", () => {
    assert.equal(LIVE_PHASE, 1);
    const all = [
      ...HEADER_NAV.flatMap((i) => (i.kind === "link" ? [i] : [...i.items, ...(i.overview ? [i.overview] : [])])),
      ...FOOTER_COLUMNS.flatMap((c) => c.links),
      ...LEGAL_LINKS,
    ];
    const hidden = new Set(all.filter((l) => !isLive(l)).map((l) => l.href));
    assert.deepEqual([...hidden].sort(), ["/insights", "/results"]);
    for (const link of all) assert.match(link.href, /^\/[a-z0-9/-]*$/, `${link.label}: internal path, no "#"`);
  });

  it("has the footer's Services, Tools and Company columns and the brief's launch legal pages", () => {
    assert.deepEqual(FOOTER_COLUMNS.map((c) => c.title), ["Services", "Tools", "Company"]);
    assert.equal(FOOTER_COLUMNS[0].links.length, SERVICES.length + 1);
    assert.deepEqual(LEGAL_LINKS.map((l) => l.label), [
      "Privacy Notice",
      "Terms of Use",
      "Disclaimer",
      "Lending Partners",
      "Grievance Redressal",
    ]);
  });

  it("shares one tool list between the homepage and the menus", () => {
    const tools = HOME_BANDS.find((b) => b.type === "tools");
    assert.ok(tools && tools.type === "tools");
    assert.equal(tools.tiles, TOOLS);
  });
});

describe("footer legal block (legal.ts, brief p.42, LEG-01, LEG-02)", async () => {
  const { FOOTER_LEGAL } = await import("../src/content/legal.ts");

  it("shows Addendum 2's LLP line exactly, with GSTIN still to follow (D4)", () => {
    assert.equal(
      copyToText(FOOTER_LEGAL.identityLine),
      "Finient Growth Advisory LLP · LLPIN ADD-8940 · Registered office: 1701, Marathon Millennium, L.B.S. Road, Mulund, Mumbai 400080 · GSTIN [to follow]",
    );
  });

  it("uses the brief's three legal paragraphs word for word, pending legal review (D8)", () => {
    assert.deepEqual(FOOTER_LEGAL.paragraphs, [
      "Finient Growth Advisory LLP is not a firm of Chartered Accountants and does not provide audit, attestation or certification services. Content on this website is general information, not tax, legal or financial advice for your situation.",
      "Loans: Finient acts as a loan facilitator for the lenders listed on our Lending Partners page. Sanction, interest rate and terms are decided solely by the lender. We never collect EMIs or loan repayments. Calculator results are estimates, not offers of credit.",
      "US tax services are provided to US tax professionals, who review, sign and file the returns.",
    ]);
    assert.equal(FOOTER_LEGAL.legalReview.id, "D8");
  });
});
