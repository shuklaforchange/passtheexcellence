#!/usr/bin/env node
/**
 * Notify Bing (and other IndexNow search engines) that pages changed.
 *
 *   node scripts/indexnow.mjs                 # every URL in the live sitemap
 *   node scripts/indexnow.mjs /blogs/x /quiz  # only these paths
 *
 * Run it after a deploy that changes content. Bing's index feeds ChatGPT
 * search and Microsoft Copilot, so this gets new and edited pages in front of
 * those assistants sooner than waiting for a crawl. Yandex, Seznam and Naver
 * receive the same ping via api.indexnow.org.
 *
 * The key below must match the file public/<key>.txt, which proves to the
 * search engine that this site owns the key. It is public by design.
 */

const SITE = "https://www.passtheexcellence.com";
const KEY = "dbc8fbcfe3bd9b73b5b722c7680e58d3";

async function sitemapUrls() {
  const response = await fetch(`${SITE}/sitemap.xml`);
  if (!response.ok) throw new Error(`Could not fetch the sitemap (${response.status})`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

async function main() {
  const paths = process.argv.slice(2);
  const urlList = paths.length
    ? paths.map((path) => new URL(path, SITE).toString())
    : await sitemapUrls();

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE).host,
      key: KEY,
      keyLocation: `${SITE}/${KEY}.txt`,
      urlList,
    }),
  });

  // 200 = accepted, 202 = accepted and the key is being verified.
  console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URL(s)`);
  if (response.status >= 300) {
    console.log(await response.text());
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
