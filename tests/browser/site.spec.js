import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("responsive layouts, assets and section links", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".hero-background")).toHaveJSProperty(
      "complete",
      true,
    );
    expect(
      await page
        .locator(".hero-background")
        .evaluate((img) => img.naturalWidth),
    ).toBeGreaterThan(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    const heading = await page.locator("h1").boundingBox();
    expect(Math.abs(heading.x + heading.width / 2 - width / 2)).toBeLessThan(2);
    const missing = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .filter((link) => !document.getElementById(link.hash.slice(1)))
          .map((link) => link.hash),
      );
    expect(missing).toEqual([]);
    await page.screenshot({
      path: `test-results/layout-${width}.png`,
      fullPage: true,
    });
  }
  expect(errors).toEqual([]);
});

test("all service CTAs preselect and preserve multiple choices", async ({
  page,
}) => {
  await page.goto("/");
  for (let i = 0; i < 5; i++) {
    const trigger = page.locator(`#service-trigger-${i}`);
    if ((await trigger.getAttribute("aria-expanded")) !== "true")
      await trigger.click();
    await page.locator(`#service-panel-${i} a`).click();
    await expect(page.locator(".service-option input").nth(i)).toBeChecked();
  }
  await expect(page.locator(".service-option input:checked")).toHaveCount(5);
  await page.locator(".service-option").first().click();
  await expect(page.locator(".service-option input:checked")).toHaveCount(4);
});

test("portfolio filters, modal keyboard dismissal and project inquiry", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Digital", exact: true }).click();
  await expect(page.locator(".project")).toHaveCount(1);
  await page
    .getByRole("button", {
      name: "Explore STILL STUDIO: Spaces with a point of view.",
    })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(
    page.getByRole("button", {
      name: "Explore STILL STUDIO: Spaces with a point of view.",
    }),
  ).toBeFocused();
  await page
    .getByRole("button", {
      name: "Explore STILL STUDIO: Spaces with a point of view.",
    })
    .click();
  await page
    .getByRole("button", { name: "Create something like this" })
    .click();
  await expect(page.locator(".service-option input").nth(2)).toBeChecked();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mobile navigation and FAQ work with keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.locator("#main-navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeFocused();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .locator("#main-navigation")
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await expect(page.locator("#main-navigation")).not.toBeVisible();
  const questions = page.locator(".faq-list summary");
  await questions.first().click();
  await expect(page.locator(".faq-list details").first()).toHaveAttribute(
    "open",
    "",
  );
  await questions.nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".faq-list details").nth(1)).toHaveAttribute(
    "open",
    "",
  );
  await expect(page.locator(".faq-list details").first()).not.toHaveAttribute(
    "open",
  );
});

async function fillForm(page) {
  await page.locator('input[name="name"]').fill("Test Person");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page
    .locator('textarea[name="message"]')
    .fill("We need a new brand and a landing page for our launch.");
}

test("form validates services and handles delivery success", async ({
  page,
}) => {
  await page.goto("/");
  await fillForm(page);
  await page.getByRole("button", { name: "Send project inquiry" }).click();
  await expect(page.getByRole("alert")).toContainText(
    "Choose at least one service",
  );
  await page.locator(".service-option").nth(4).click();
  await page.route("**/api/inquiry", async (route) => {
    expect(route.request().postDataJSON().services).toEqual(["Branding"]);
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.fulfill({ json: { ok: true } });
  });
  await page.getByRole("button", { name: "Send project inquiry" }).click();
  await expect(
    page.getByRole("button", { name: "Sending your inquiry" }),
  ).toBeDisabled();
  await expect(page.locator(".form-message.success")).toContainText(
    "Your inquiry is on its way",
  );
  await expect(page.locator('input[name="email"]')).toHaveValue("");
});

test("failed delivery preserves the brief and offers email and download", async ({
  page,
}) => {
  await page.goto("/");
  await fillForm(page);
  await page.locator(".service-option").first().click();
  await page.route("**/api/inquiry", (route) =>
    route.fulfill({ status: 503, json: { error: "Unavailable" } }),
  );
  await page.getByRole("button", { name: "Send project inquiry" }).click();
  await expect(page.locator(".form-message.fallback")).toContainText(
    "hasn’t been sent",
  );
  await expect(page.locator('input[name="email"]')).toHaveValue(
    "test@example.com",
  );
  const draft = await page
    .getByRole("link", { name: "Open email draft" })
    .getAttribute("href");
  expect(decodeURIComponent(draft)).toContain("Cinematic AI Ads");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download brief" }).click();
  expect((await download).suggestedFilename()).toBe(
    "cresgrow-project-brief.txt",
  );
});

test("page and project dialog have no serious accessibility violations", async ({
  page,
}) => {
  await page.goto("/");
  const scan = async () => {
    await page.evaluate(() =>
      Promise.all(
        document.getAnimations().map((animation) => animation.finished),
      ),
    );
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  };
  await scan();
  await page.locator(".project-image").first().click();
  await scan();
});

test("AI video loads on demand, plays inline and preselects cinematic ads", async ({
  page,
}) => {
  const videoRequests = [];
  page.on("request", (request) => {
    if (request.url().includes("/videos/video1.mp4"))
      videoRequests.push(request.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("video")).toHaveCount(0);
  expect(videoRequests).toHaveLength(0);
  await page.getByRole("button", { name: "Motion", exact: true }).click();
  await expect(page.locator(".project")).toHaveCount(1);
  await page
    .getByRole("button", {
      name: "Explore CRESGROW: A product story, brought to life.",
    })
    .click();
  const video = page.locator(".project-video");
  await expect(video).toBeVisible();
  await expect(video).toHaveAttribute("playsinline", "");
  await expect(video).toHaveAttribute("controls", "");
  await expect
    .poll(() =>
      video.evaluate(
        (element) => Number.isFinite(element.duration) && element.duration > 43,
      ),
    )
    .toBe(true);
  await video.evaluate(async (element) => {
    element.muted = true;
    await element.play();
  });
  await expect
    .poll(() => video.evaluate((element) => element.currentTime))
    .toBeGreaterThan(0);
  await video.evaluate((element) => element.pause());
  await page
    .getByRole("button", { name: "Create something like this" })
    .click();
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator(".service-option input").first()).toBeChecked();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("dedicated routes serve prerendered HTML and update metadata", async ({
  page,
  request,
}) => {
  const routes = [
    ["/services", "Our Services | Cresgrow", "Your vision."],
    [
      "/services/cinematic-ai-ads",
      "Cinematic AI Advertising | Cresgrow",
      "Cinematic AI Ads",
    ],
    ["/services/ugc-ads", "UGC Advertising | Cresgrow", "UGC Ads"],
    [
      "/services/branding",
      "Branding & Brand Identity | Cresgrow",
      "Branding",
    ],
    [
      "/services/web-design",
      "Website Design & Development with SEO | Cresgrow",
      "Web & Landing Page Design with SEO",
    ],
    ["/services/graphic-design", "Graphic Design | Cresgrow", "Graphic Design"],
    ["/about", "About Us | Cresgrow", "Not just a studio."],
    [
      "/work",
      "Our Work & Creative Explorations | Cresgrow",
      "A glimpse of",
    ],
    ["/process", "Our Process | Cresgrow", "Great work."],
    [
      "/faq",
      "Frequently Asked Questions | Cresgrow",
      "Good questions.",
    ],
    ["/contact", "Start a Project | Cresgrow", "Something great"],
  ];

  for (const [route, title, heading] of routes) {
    const response = await request.get(route);
    expect(response.ok(), `${route} static response`).toBe(true);
    const html = await response.text();
    expect(html, `${route} pre-rendered canonical`).toContain(
      `rel="canonical" href="https://www.cresgrow.com${route}"`,
    );
    expect(html, `${route} pre-rendered JSON-LD`).toContain(
      "application/ld+json",
    );
    expect(html, `${route} pre-rendered H1`).toMatch(/<h1[\s>]/);

    await page.goto(route);
    await expect(page, `${route} title`).toHaveTitle(title);
    await expect(page.locator("h1"), `${route} single H1`).toHaveCount(1);
    await expect(page.locator("h1"), `${route} heading`).toContainText(heading);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://www.cresgrow.com${route}`,
    );
    expect(
      await page.locator('head script[type="application/ld+json"]').count(),
      `${route} JSON-LD after hydration`,
    ).toBeGreaterThan(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${route} no horizontal overflow`,
    ).toBe(true);
  }

  const notFound = await request.get("/404.html");
  expect(await notFound.text()).toContain('content="noindex, follow"');

  await page.goto("/contact?service=Cinematic%20AI%20Ads");
  await expect(page.locator(".service-option input:checked")).toHaveCount(1);
  await expect(page.locator(".service-option input").first()).toBeChecked();
});
