import { expect, test, type Page } from "@playwright/test";

import { profile } from "@/constants";

const cover = (page: Page) => page.locator(".loading-intro");
const portrait = (page: Page) => page.locator(".avatar-float");

/** The intro only listens for a click or key once it has started to move. */
const introStarted = (page: Page) =>
  expect(page.locator("html")).toHaveAttribute("data-intro", "play");

/** Every word of the page's text has finished rising in. */
async function expectTextShown(page: Page) {
  await expect
    .poll(() =>
      page
        .locator("main .rise-word")
        .evaluateAll(
          (words) =>
            words.length > 0 &&
            words.every((word) => getComputedStyle(word).opacity === "1"),
        ),
    )
    .toBe(true);
}

const animations = (page: Page) =>
  portrait(page).evaluate((element) => getComputedStyle(element).animationName);

test.describe("loading intro", () => {
  test("plays, then clears to show the page", async ({ page }) => {
    await page.goto("/");
    await expect(cover(page)).toBeVisible();
    await expect(cover(page)).toContainText(profile.role);

    // It lasts 5 seconds, with some room for a slow computer.
    await expect(cover(page)).toBeHidden({ timeout: 10_000 });
    await expectTextShown(page);
  });

  test("lasts about 5 seconds", async ({ page }) => {
    await page.addInitScript(() => {
      const times: Record<string, number> = {};
      Object.assign(window, { introTimes: times });
      new MutationObserver(() => {
        const step = document.documentElement?.dataset.intro ?? "gone";
        times[step] ??= performance.now();
      }).observe(document, {
        attributes: true,
        attributeFilter: ["data-intro"],
        subtree: true,
      });
    });
    await page.goto("/");
    await expect(cover(page)).toBeHidden({ timeout: 10_000 });

    const length = await page.evaluate(() => {
      const { introTimes } = window as unknown as {
        introTimes: Record<string, number>;
      };
      return introTimes.gone - introTimes.play;
    });
    expect(length).toBeGreaterThan(4_800);
    expect(length).toBeLessThan(6_500);
  });

  test("plays again on a reload", async ({ page }) => {
    await page.goto("/");
    await introStarted(page);
    await page.keyboard.press("Escape");
    await expect(cover(page)).toBeHidden();
    await page.reload();
    await expect(cover(page)).toBeVisible();
  });

  test("a click or tap skips it without pressing the button below", async ({
    page,
    hasTouch,
  }) => {
    await page.goto("/");
    await introStarted(page);
    const button = await page
      .getByRole("main")
      .locator('a[href="/portfolio"]')
      .boundingBox();
    const x = button!.x + button!.width / 2;
    const y = button!.y + button!.height / 2;
    await (hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    await expect(cover(page)).toBeHidden({ timeout: 2_500 });
    await expect(page).toHaveURL("/");
    await expectTextShown(page);
  });

  test("a key press skips it", async ({ page }) => {
    await page.goto("/");
    await introStarted(page);
    await page.keyboard.press("Escape");
    await expect(cover(page)).toBeHidden({ timeout: 2_500 });
  });

  test("stays away when coming back from another page", async ({ page }) => {
    await page.goto("/about");
    await page.locator('header a[href="/"]').first().click();
    await expect(page).toHaveURL("/");
    await expect(portrait(page)).toBeVisible();
    await expect(cover(page)).toBeHidden();
  });
});

test.describe("portrait on the landing page", () => {
  test("pops up as the intro clears, then keeps floating", async ({ page }) => {
    await page.goto("/");
    await introStarted(page);
    await page.keyboard.press("Escape");
    await expect.poll(() => animations(page)).toContain("avatar-pop");
    await expect(cover(page)).toBeHidden();
    expect(await animations(page)).toBe("avatar-float, avatar-sway");

    const top = async () => (await portrait(page).boundingBox())!.y;
    const start = await top();
    await expect
      .poll(async () => Math.abs((await top()) - start))
      .toBeGreaterThan(2);
  });
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("there is no intro and nothing moves", async ({ page }) => {
    await page.goto("/");
    await expect(cover(page)).toBeHidden();
    await expectTextShown(page);
    expect(await animations(page)).toBe("none");
  });
});
