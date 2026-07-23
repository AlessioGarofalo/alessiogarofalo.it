import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${pathname.replaceAll("/", "-")}-${process.pid}-${Date.now()}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://alessiogarofalo.it${pathname}`, {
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

test("server-renders a real multi-page personal website", async () => {
  const paths = [
    "/",
    "/experience",
    "/contact",
    "/art-store",
    "/dragon-ball-store",
    "/portfolio/le-cinque-vele",
    "/portfolio/bankube",
    "/portfolio/esercito",
    "/portfolio/amazon",
    "/portfolio/neom",
  ];

  for (const pathname of paths) {
    const response = await render(pathname);
    assert.equal(response.status, 200, `${pathname} should render`);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  }
});

test("home links to internal project pages and restores social profiles", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.match(html, /<title>Alessio Garofalo \| Creative Entrepreneur<\/title>/i);
  assert.match(html, /I turn ambitious/);
  assert.match(html, /href="\/experience"/);
  assert.match(html, /href="\/dragon-ball-store"/);
  assert.match(html, /href="\/art-store"/);
  assert.match(html, /href="\/portfolio\/bankube"/);
  assert.match(html, /Rabbit Hole Technologies/);
  assert.doesNotMatch(html, /Giuseppe Porisini/i);
  assert.doesNotMatch(html, /[—–]/);
  assert.match(html, /instagram\.com\/the_dreams_weaver/);
  assert.match(html, /linkedin\.com\/in\/alessiogarofalo1985/);
  assert.match(html, /facebook\.com\/Alessiogarofalo1985/);
  assert.doesNotMatch(html, /weebly\.com\/(?:bankube|amazon|neom|esercito)/);
});

test("dedicated Dragon Ball store includes catalog and purchase flow", async () => {
  const response = await render("/dragon-ball-store");
  const html = await response.text();

  assert.match(html, /Power up/);
  assert.match(html, /Cards in focus/);
  assert.match(html, /Son Goten/);
  assert.match(html, /Piccolo Ultra Alternate Art/);
  assert.match(html, /PSA Gem Mint 10/);
  assert.match(html, /actual cards/i);
  assert.match(html, /Three steps/);
  assert.match(html, /official card database/i);
  assert.match(html, /instagram\.com\/capsulecapital/);
  assert.doesNotMatch(html, /[—–]/);
});

test("experience includes current leadership, advisory and founder chapters", async () => {
  const response = await render("/experience");
  const html = await response.text();

  assert.match(html, /STRIKFORNATO/);
  assert.match(html, /Mondéjàvu/);
  assert.match(html, /AGCC/);
  assert.match(html, /Robot\.com/);
  assert.match(html, /Rabbit Hole Technologies/);
  assert.doesNotMatch(html, /[—–]/);
});

test("ships local legacy, gallery and card assets", async () => {
  const [styles, layout, legacy, art, card, og] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    access(new URL("../public/images/legacy/neom-hero.jpeg", import.meta.url)),
    access(new URL("../public/images/art/art-35.jpeg", import.meta.url)),
    access(
      new URL(
        "../public/images/cards/for-sale/02-piccolo-sb02-043-psa10.jpeg",
        import.meta.url,
      ),
    ),
    access(new URL("../public/og.png", import.meta.url)),
  ]);

  assert.match(styles, /hero-old\.jpg/);
  assert.match(layout, /summary_large_image/);
  assert.equal(legacy, undefined);
  assert.equal(art, undefined);
  assert.equal(card, undefined);
  assert.equal(og, undefined);
});
