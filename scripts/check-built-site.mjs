import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const root = fileUrl(dist);

function fileUrl(url) {
  return url.pathname;
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

const files = walk(root);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const failures = [];
const titles = new Set();
const descriptions = new Set();

const banned = [
  "lorem ipsum",
  "todo",
  "solve with software",
  "runtime86",
  "implex",
  "toolwright",
  "legacyrescue",
  "peopleperhour",
  "it jobs watch",
];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const lower = html.toLowerCase();
  const rel = file.replace(root, "");
  for (const word of banned) {
    if (lower.includes(word)) failures.push(`${rel} contains banned text: ${word}`);
  }
  if (!/<title>[^<]+<\/title>/.test(html)) failures.push(`${rel} missing title`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  if (titles.has(title)) failures.push(`Duplicate title: ${title}`);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  if (description.length < 40) failures.push(`${rel} description too short`);
  if (descriptions.has(description)) failures.push(`Duplicate description on ${rel}`);
  descriptions.add(description);
  for (const needle of [
    'rel="canonical"',
    'property="og:title"',
    'property="og:description"',
    'property="og:url"',
    'property="og:image"',
    'name="twitter:card"',
    'application/ld+json',
    "<h1",
  ]) {
    if (!html.includes(needle)) failures.push(`${rel} missing ${needle}`);
  }
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) failures.push(`${rel} has ${h1s.length} h1 elements`);
  const jsonMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!jsonMatch) {
    failures.push(`${rel} has no JSON-LD block`);
    continue;
  }
  try {
    const data = JSON.parse(jsonMatch[1]);
    if (data["@context"] !== "https://schema.org") failures.push(`${rel} JSON-LD context`);
    const graph = data["@graph"] ?? [];
    const types = graph.flatMap((node) => (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]));
    if (!types.includes("ProfessionalService") && !types.includes("LocalBusiness")) {
      failures.push(`${rel} missing business schema`);
    }
    const business = graph.find((node) => {
      const type = node["@type"];
      return Array.isArray(type) ? type.includes("ProfessionalService") : type === "ProfessionalService";
    });
    if (!business?.contactPoint) failures.push(`${rel} missing ContactPoint`);
    if (html.includes('id="faq-heading"') && !types.includes("FAQPage")) {
      failures.push(`${rel} has FAQs without FAQPage`);
    }
    const normalised = rel.replace(/^\/+/, "");
    const directoryIndex = /^(systems|services|locations)\/index\.html$/.test(normalised);
    const detailPage = /^(systems|services|locations)\/.+\/index\.html$/.test(normalised);
    if (detailPage && !directoryIndex && !types.includes("Service")) {
      failures.push(`${rel} missing Service schema`);
    }
    if (normalised.startsWith("book/")) {
      if (!graph.some((node) => node["@type"] === "ReserveAction")) failures.push("book page missing ReserveAction");
    }
  } catch (error) {
    failures.push(`${rel} JSON-LD parse error: ${error.message}`);
  }
}

const sitemap = readFileSync(join(root, "sitemap-index.xml"), "utf8");
const sitemapFiles = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
let urlCount = 0;
for (const loc of sitemapFiles) {
  const name = loc.split("/").pop();
  const xml = readFileSync(join(root, name), "utf8");
  urlCount += [...xml.matchAll(/<loc>/g)].length;
  if (xml.includes("/thank-you") || xml.includes("/404")) failures.push("sitemap lists a noindex page");
}

const indexable = htmlFiles.filter((file) => !readFileSync(file, "utf8").includes('content="noindex'));
if (urlCount !== indexable.length) {
  failures.push(`sitemap has ${urlCount} urls, indexable html has ${indexable.length}`);
}

if (!readFileSync(join(root, "robots.txt"), "utf8").includes("sitemap-index.xml")) {
  failures.push("robots.txt missing sitemap");
}
if (!readFileSync(join(root, "_headers"), "utf8").includes("Content-Security-Policy")) {
  failures.push("missing security headers");
}

console.log(`HTML pages: ${htmlFiles.length}`);
console.log(`Sitemap URLs: ${urlCount}`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Checks passed");
