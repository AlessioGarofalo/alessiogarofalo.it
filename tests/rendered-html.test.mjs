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

test("server-renders the finished TCG storefront", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Alessio Garofalo — TCG Store, Art &amp; Ideas<\/title>/i);
  assert.match(html, /CARDS\./);
  assert.match(html, /FIND YOUR/);
  assert.match(html, /Scarlet &amp; Violet 151/);
  assert.match(html, /Freedom.*is the muse/is);
  assert.match(html, /alessio\.garofalo@icloud\.com/);
  assert.match(html, /https:\/\/alessiogarofalo\.it\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/);
});

test("ships the finished brand assets without starter files", async () => {
  const [page, layout, favicon, og] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  assert.match(page, /ALESSIO SELECTS/);
  assert.match(page, /requestOrder/);
  assert.match(layout, /summary_large_image/);
  assert.match(favicon, /#d8ff35/);
  assert.doesNotMatch(page + layout, /SkeletonPreview|Starter Project|codex-preview/);
  assert.equal(og, undefined);
});
