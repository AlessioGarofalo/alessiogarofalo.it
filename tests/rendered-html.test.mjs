import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://alessiogarofalo.it/", {
      headers: {
        accept: "text/html",
        host: "alessiogarofalo.it",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the recreated personal site with card trading", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Alessio Garofalo — Creative Entrepreneur<\/title>/i);
  assert.match(html, /Hi, I&#x27;m/);
  assert.match(html, /About Myself/);
  assert.match(html, /My Portfolio/);
  assert.match(html, /Dragon Ball Cards/);
  assert.match(html, /Capsule Capital/);
  assert.match(html, /Cards for sale/);
  assert.match(html, /Trade/);
  assert.match(html, /Official card database/);
  assert.match(html, /instagram\.com\/capsulecapital/);
  assert.match(html, /Freedom/);
  assert.match(html, /muse/);
  assert.match(html, /alessio\.garofalo@icloud\.com/);
  assert.match(html, /https:\/\/alessiogarofalo\.it\/og-v2\.png/);
  assert.doesNotMatch(html, /Scarlet &amp; Violet|Request this order|preview catalog/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/);
});

test("ships the original-site assets and matching social card", async () => {
  const [page, styles, layout, favicon, og] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
    access(new URL("../public/og-v2.png", import.meta.url)),
  ]);

  assert.match(styles, /hero-old\.jpg/);
  assert.match(page, /Dragon Ball Cards/);
  assert.match(layout, /summary_large_image/);
  assert.match(favicon, /#1f75d6/);
  assert.doesNotMatch(page, /requestOrder|cart-drawer|product-grid/);
  assert.doesNotMatch(page + layout, /SkeletonPreview|Starter Project|codex-preview/);
  assert.equal(og, undefined);
});
