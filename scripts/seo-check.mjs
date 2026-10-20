#!/usr/bin/env node
/**
 * SEO check for every URL in the sitemap.
 *
 *   node scripts/seo-check.mjs [baseUrl] [--outline] [--meta] [--links]
 *
 * baseUrl defaults to http://localhost:3000. Run it against a production build
 * (`npm run build && npm start`), not `next dev`.
 *
 * For each sitemap route it checks:
 * - HTTP 200
 * - exactly one <h1>, no heading before it, no skipped heading levels
 * - <title> 30-60 chars, meta description 120-155 chars, both unique
 * - canonical = own URL, og:url = canonical, og:image and twitter:image set
 * - every JSON-LD block parses and each type has its required fields
 * - FAQPage questions and answers appear verbatim in the visible page
 * - no visible "Loading…" text or "0+" counters in the server HTML
 *
 * Flags print extra reports:
 *   --outline  h1-h4 heading outline per page
 *   --meta     title / description lengths per page
 *   --links    pages with fewer than 3 incoming internal links (orphan check)
 *
 * Exits 1 if any check fails, so it can gate CI.
 */

const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));
const base = (args.find((arg) => !arg.startsWith("--")) ?? "http://localhost:3000").replace(/\/$/, "");

const SITE = "https://www.passtheexcellence.com";
const TITLE_RANGE = [30, 60];
const DESCRIPTION_RANGE = [120, 155];

/**
 * Required properties per schema.org type, following Google's structured
 * data documentation for the rich results each type is eligible for.
 */
const REQUIRED = {
  Organization: ["name", "url"],
  EducationalOrganization: ["name", "url"],
  LocalBusiness: ["name", "address"],
  WebSite: ["name", "url"],
  Course: ["name", "description", "provider"],
  CourseInstance: ["courseMode"],
  BlogPosting: ["headline", "author", "datePublished", "image"],
  Article: ["headline", "author", "datePublished", "image"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  BreadcrumbList: ["itemListElement"],
  ItemList: ["itemListElement"],
  Person: ["name"],
  Quiz: ["name"],
  Offer: ["priceCurrency"],
};

// ---------------------------------------------------------------------------
// HTML helpers (regex-based: the input is our own server output, not the web)

const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

const stripTags = (html) => decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

/** HTML without scripts, styles and templates - what a reader actually sees. */
const visibleHtml = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<template\b[\s\S]*?<\/template>/gi, "");

const metaContent = (html, attr, value) => {
  const tag = html.match(new RegExp(`<meta[^>]*${attr}="${value}"[^>]*>`, "i"))?.[0];
  const content = tag?.match(/content="([^"]*)"/i)?.[1];
  return content === undefined ? undefined : decode(content);
};

const linkHref = (html, rel) => {
  const tag = html.match(new RegExp(`<link[^>]*rel="${rel}"[^>]*>`, "i"))?.[0];
  const href = tag?.match(/href="([^"]*)"/i)?.[1];
  return href === undefined ? undefined : decode(href);
};

const headings = (html) =>
  [...visibleHtml(html).matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: stripTags(match[2]),
  }));

const internalLinks = (html) =>
  [...visibleHtml(html).matchAll(/<a\b[^>]*href="([^"#?]*)[^"]*"/gi)]
    .map((match) => decode(match[1]))
    .filter((href) => href.startsWith("/") || href.startsWith(SITE))
    .map((href) => href.replace(SITE, "") || "/")
    .map((href) => (href.length > 1 ? href.replace(/\/$/, "") : href));

// ---------------------------------------------------------------------------
// JSON-LD validation

function typesOf(node) {
  const type = node?.["@type"];
  return Array.isArray(type) ? type : type ? [type] : [];
}

/** Walks a JSON-LD tree, checking required fields on every typed node. */
function validateNode(node, path, problems) {
  if (Array.isArray(node)) {
    node.forEach((child, index) => validateNode(child, `${path}[${index}]`, problems));
    return;
  }
  if (!node || typeof node !== "object") return;

  // A bare {"@id": ...} reference is valid on its own.
  const isReference = Object.keys(node).length === 1 && node["@id"];
  if (!isReference) {
    for (const type of typesOf(node)) {
      for (const field of REQUIRED[type] ?? []) {
        const value = node[field];
        if (value === undefined || value === null || value === "" || (Array.isArray(value) && !value.length)) {
          problems.push(`${type} at ${path} missing "${field}"`);
        }
      }
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (key !== "@context") validateNode(value, `${path}.${key}`, problems);
  }
}

/** Normalises text for comparing JSON-LD strings with visible copy. */
const normalise = (text) => text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

/** FAQPage questions and answers must match text a visitor can read. */
function checkFaqMatchesPage(data, visibleText, problems) {
  const nodes = Array.isArray(data) ? data : [data];
  for (const node of nodes) {
    if (!typesOf(node).includes("FAQPage")) continue;
    for (const question of node.mainEntity ?? []) {
      const name = normalise(question.name ?? "");
      const answer = normalise(question.acceptedAnswer?.text ?? "");
      if (name && !visibleText.includes(name)) problems.push(`FAQ question not visible on page: "${name.slice(0, 60)}"`);
      if (answer && !visibleText.includes(answer)) problems.push(`FAQ answer not visible on page: "${answer.slice(0, 60)}"`);
    }
  }
}

function checkJsonLd(html) {
  const problems = [];
  const visibleText = normalise(stripTags(visibleHtml(html).replace(/<!-- -->/g, "")));
  const types = [];
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [index, block] of blocks.entries()) {
    let data;
    try {
      data = JSON.parse(block[1]);
    } catch (error) {
      problems.push(`JSON-LD block ${index} does not parse: ${error.message}`);
      continue;
    }
    for (const item of Array.isArray(data) ? data : data["@graph"] ?? [data]) {
      types.push(...typesOf(item));
    }
    validateNode(data, `ld[${index}]`, problems);
    checkFaqMatchesPage(data, visibleText, problems);
  }
  return { problems, types, count: blocks.length };
}

// ---------------------------------------------------------------------------

async function fetchText(url) {
  const response = await fetch(url, { redirect: "manual" });
  return { status: response.status, text: await response.text() };
}

async function main() {
  const sitemap = await fetchText(`${base}/sitemap.xml`);
  if (sitemap.status !== 200) {
    console.error(`Could not fetch ${base}/sitemap.xml (status ${sitemap.status}). Is the server running?`);
    process.exit(2);
  }
  const routes = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1].replace(SITE, "") || "/"
  );

  const pages = [];
  for (const route of routes) {
    const { status, text } = await fetchText(`${base}${route}`);
    pages.push({ route, status, html: text });
  }

  const titles = new Map();
  const descriptions = new Map();
  const incoming = new Map(routes.map((route) => [route, new Set()]));
  let failures = 0;

  for (const page of pages) {
    const { route, html } = page;
    const problems = [];
    const canonicalUrl = `${SITE}${route === "/" ? "" : route}`;

    if (page.status !== 200) problems.push(`status ${page.status}`);

    const outline = headings(html);
    page.outline = outline;
    const h1s = outline.filter((heading) => heading.level === 1);
    if (h1s.length !== 1) problems.push(`${h1s.length} <h1> elements`);
    const firstH1 = outline.findIndex((heading) => heading.level === 1);
    if (firstH1 > 0) {
      problems.push(`headings before <h1>: ${outline.slice(0, firstH1).map((h) => `h${h.level} "${h.text}"`).join(", ")}`);
    }

    // A heading may go at most one level deeper than the one before it.
    for (let index = 1; index < outline.length; index += 1) {
      const previous = outline[index - 1];
      const current = outline[index];
      if (current.level > previous.level + 1) {
        problems.push(`h${current.level} "${current.text}" skips a level after h${previous.level}`);
      }
    }

    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
    const description = metaContent(html, "name", "description") ?? "";
    page.title = title;
    page.description = description;
    if (/&amp;|&#/.test(title)) problems.push(`title contains an HTML entity after decoding: "${title}"`);
    if (title.length < TITLE_RANGE[0] || title.length > TITLE_RANGE[1]) {
      problems.push(`title is ${title.length} chars (want ${TITLE_RANGE.join("-")}): "${title}"`);
    }
    if (description.length < DESCRIPTION_RANGE[0] || description.length > DESCRIPTION_RANGE[1]) {
      problems.push(`description is ${description.length} chars (want ${DESCRIPTION_RANGE.join("-")})`);
    }
    titles.set(title, [...(titles.get(title) ?? []), route]);
    descriptions.set(description, [...(descriptions.get(description) ?? []), route]);

    const canonical = linkHref(html, "canonical");
    const ogUrl = metaContent(html, "property", "og:url");
    if (canonical !== canonicalUrl) problems.push(`canonical is ${canonical ?? "missing"}`);
    if (ogUrl !== canonical) problems.push(`og:url (${ogUrl ?? "missing"}) differs from canonical`);
    if (!metaContent(html, "property", "og:image")) problems.push("og:image missing");
    if (!metaContent(html, "name", "twitter:image")) problems.push("twitter:image missing");

    const jsonLd = checkJsonLd(html);
    page.jsonLdTypes = jsonLd.types;
    problems.push(...jsonLd.problems);

    const visible = visibleHtml(html);
    if (/Loading…|Loading\.\.\./.test(stripTags(visible))) problems.push('visible "Loading…" text');
    if (/>0(?:<!-- -->)?\+</.test(visible)) problems.push('"0+" counter in server HTML');

    for (const target of new Set(internalLinks(html))) {
      if (target !== route && incoming.has(target)) incoming.get(target).add(route);
    }

    page.problems = problems;
  }

  for (const [title, routesWithTitle] of titles) {
    if (routesWithTitle.length > 1) {
      for (const route of routesWithTitle) pages.find((p) => p.route === route).problems.push(`duplicate title "${title}"`);
    }
  }
  for (const [description, routesWithDescription] of descriptions) {
    if (description && routesWithDescription.length > 1) {
      for (const route of routesWithDescription) pages.find((p) => p.route === route).problems.push("duplicate description");
    }
  }

  // ---- Reports
  if (flags.has("--outline")) {
    console.log("\n== Heading outline (h1-h4)");
    for (const page of pages) {
      console.log(`\n${page.route}`);
      for (const heading of page.outline.filter((h) => h.level <= 4)) {
        console.log(`${"  ".repeat(heading.level - 1)}h${heading.level} ${heading.text}`);
      }
    }
  }

  if (flags.has("--meta")) {
    console.log("\n== Title / description lengths");
    console.log("route | title len | desc len | title");
    for (const page of pages) {
      console.log(`${page.route} | ${page.title.length} | ${page.description.length} | ${page.title}`);
    }
  }

  if (flags.has("--links")) {
    console.log("\n== Pages with fewer than 3 incoming internal links");
    for (const [route, sources] of incoming) {
      if (sources.size < 3) console.log(`${route}: ${sources.size} (${[...sources].join(", ") || "none"})`);
    }
  }

  console.log("\n== Checks");
  for (const page of pages) {
    if (page.problems.length) {
      failures += 1;
      console.log(`\n✗ ${page.route}`);
      for (const problem of page.problems) console.log(`   - ${problem}`);
    }
  }
  console.log(`\n${pages.length - failures}/${pages.length} routes pass.`);
  process.exit(failures ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
