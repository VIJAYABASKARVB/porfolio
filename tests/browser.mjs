import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { setTimeout as pause } from "node:timers/promises";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const port = process.env.TEST_PORT || "3719",
  url = "http://127.0.0.1:" + port;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
  { stdio: "inherit" },
);
let browser;
try {
  for (let i = 0; i < 50; i++) {
    if (server.exitCode !== null) throw Error("Test server did not start");
    if (await fetch(url).catch(() => false)) break;
    await pause(200);
  }
  browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
    headless: true,
  });

  const { projects, profile } = JSON.parse(await readFile("content/portfolio.json", "utf8"));
  const page = await browser.newPage({ reducedMotion: "no-preference" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.setDefaultTimeout(10000);
  await page.goto(url);
  assert.ok((await page.locator("h1").innerText()).includes(profile.name));
  const scrollBehavior = () =>
    page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  assert.equal(await scrollBehavior(), "smooth");
  const waitForProjects = () =>
    page.waitForFunction(
      () => Math.abs(document.querySelector("#projects").getBoundingClientRect().top) < 1,
    );
  await page.mouse.wheel(0, 150);
  await page.waitForFunction(() => window.scrollY === 150);
  await page.locator('.hero__cta a[href="#projects"]').click();
  await waitForProjects();
  await page.locator('nav a[href="#projects"][aria-current="location"]').waitFor();
  assert.ok(
    await page.evaluate(
      () =>
        document.querySelector("#projects h2").getBoundingClientRect().top >=
        document.querySelector("header").getBoundingClientRect().bottom,
    ),
  );
  assert.equal(await page.locator("#projects img").count(), 0);
  assert.equal(await page.locator(".project-card").count(), projects.length);
  for (const [index, project] of projects.entries()) {
    const card = page.locator(".project-card").nth(index);
    assert.equal(await card.locator("h3").innerText(), project.title);
    assert.deepEqual(
      await card
        .locator("a")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
      [project.github, project.live].filter(Boolean),
    );
    if (project.details?.length) {
      await card.locator("summary").click();
      await card.locator("details p").first().waitFor();
      await card.locator("summary").click();
    }
  }
  if (profile.resume) {
    const response = await page.request.get(url + profile.resume);
    assert.equal(response.status(), 200);
    assert.equal((await response.body()).subarray(0, 5).toString(), "%PDF-");
  }
  for (const path of ["/admin", "/admin/preview", "/api/editor", "/api/files"]) {
    assert.equal((await page.request.get(url + path)).status(), 404);
  }
  for (const width of [1440, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (width === 390) {
      await page.getByRole("button", { name: "Toggle navigation" }).click();
      await page.getByRole("navigation").getByText("Projects", { exact: true }).click();
      await page.waitForURL((location) => location.hash === "#projects");
      await waitForProjects();
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await scrollBehavior(), "auto");
  assert.ok(await page.locator(".scroll-progress").isHidden());
  await page.locator(".brand").click();
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  assert.deepEqual(errors, []);
  console.log(
    "Passed project content, links, PDF, removed routes, responsive navigation, scrolling and reduced motion.",
  );
} finally {
  await browser?.close();
  server.kill();
}
