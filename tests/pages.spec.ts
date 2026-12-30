import { expect, test } from "@playwright/test";

import { navLinks, profile, projects, socialLinks } from "@/constants";

// The intro and the text animation have their own tests in intro.spec.ts.
test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of ["/", "/about", "/portfolio", "/contact"]) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(new RegExp(profile.name));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(sideways).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

for (const path of ["/", "/about", "/portfolio", "/contact"]) {
  test(`${path} shows the hand cursor on boxes and images`, async ({ page }) => {
    await page.goto(path);
    const plain = await page
      .locator("header, main")
      .locator(".border.bg-card, img, [role=img]")
      .evaluateAll((boxes) =>
        boxes
          .filter((box) => getComputedStyle(box).cursor !== "pointer")
          .map((box) => box.outerHTML.slice(0, 120)),
      );
    expect(plain).toEqual([]);
  });
}

test("the landing page buttons sit side by side", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  const contact = await main.locator('a[href="/contact"]').boundingBox();
  const portfolio = await main.locator('a[href="/portfolio"]').boundingBox();
  expect(contact!.y).toBe(portfolio!.y);
  expect(contact!.x + contact!.width).toBeLessThan(portfolio!.x);
});

test("the navbar leads to every page and section", async ({ page }) => {
  await page.goto("/about");
  const navbar = page.getByRole("navigation", { name: "Primary" });
  for (const link of navLinks) {
    await navbar.getByRole("link", { name: link.label, exact: true }).click();
    await expect(page).toHaveURL(link.href);
    const section = link.href.split("#")[1];
    if (section) await expect(page.locator(`#${section}`)).toBeInViewport();
  }
});

test("projects with a live site open it in a new tab", async ({ page }) => {
  await page.goto("/portfolio");
  for (const project of projects) {
    if (!project.liveUrl) continue;
    const link = page.getByRole("link", { name: `Visit ${project.title}` });
    await expect(link).toHaveAttribute("href", project.liveUrl);
    await expect(link).toHaveAttribute("target", "_blank");
  }
});

test("the contact page has the right links", async ({ page }) => {
  await page.goto("/contact");
  const main = page.getByRole("main");
  await expect(main.locator(`a[href="mailto:${profile.email}"]`)).toBeVisible();
  for (const link of socialLinks) {
    await expect(main.locator(`a[href="${link.href}"]`)).toBeVisible();
  }
});

test("the theme choice is remembered", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/\bdark\b/);
  await page.getByRole("button", { name: "Switch between light and dark" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
});
