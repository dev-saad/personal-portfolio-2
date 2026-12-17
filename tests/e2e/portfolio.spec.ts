import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const VIEWPORTS = [
  { name: "wide", width: 1920, height: 1080 },
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const SCREENSHOT_DIR = path.join(process.cwd(), ".tmp-verify");

test.beforeAll(() => {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
});

test.describe("Portfolio QA & Visual Verification", () => {
  for (const vp of VIEWPORTS) {
    test(`renders home cleanly without errors or overflow at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedResponses: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("response", (res) => {
        const url = res.url();
        if (url.startsWith("http://127.0.0.1:3000") && res.status() >= 400) {
          failedResponses.push(`${res.status()} ${url}`);
        }
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(700);

      // Scroll through page to trigger all lazy images and reveals
      const scrollHeight = await page.evaluate(
        () => document.documentElement.scrollHeight
      );
      for (let y = 0; y <= scrollHeight; y += 600) {
        await page.evaluate((pos) => window.scrollTo(0, pos), y);
        await page.waitForTimeout(120);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(350);

      // Overflow assertion
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);

      // Display typography assertion
      if (vp.width >= 1024) {
        const h1Size = await page.evaluate(() =>
          parseFloat(getComputedStyle(document.querySelector("h1")!).fontSize)
        );
        expect(h1Size).toBeGreaterThanOrEqual(52);
      }

      // Images loaded assertion
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll("img"))
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages).toEqual([]);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
      expect(failedResponses).toEqual([]);

      if (vp.name === "desktop" || vp.name === "mobile") {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `home-${vp.name}-light.png`),
          fullPage: true,
        });
      }
    });
  }

  test("captures section & dark-mode screenshots at 1440x900", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(800);

    // Hero
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-hero-light.png"),
      fullPage: false,
    });

    await page
      .getByRole("button", { name: /Interactive character portrait/i })
      .click();
    await page.waitForTimeout(450);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-hero-happy-light.png"),
      fullPage: false,
    });
    await page.evaluate(() => window.setReaction?.("idle"));
    await page.waitForTimeout(300);

    // About + CrewPass
    await page.locator("#about-section").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-about-light.png"),
      fullPage: false,
    });

    // Selected Work
    await page.locator("#selected-work").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-work-light.png"),
      fullPage: false,
    });

    // Process
    await page.locator("#process").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-process.png"),
      fullPage: false,
    });

    // Testimonials & Footer
    await page.locator("#testimonials").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-testimonials.png"),
      fullPage: false,
    });

    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-footer.png"),
      fullPage: false,
    });

    // Toggle to Dark Mode and persist across reload
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.getByRole("button", { name: /switch to dark mode/i }).click();
    await page.waitForTimeout(500);
    expect(
      await page.evaluate(() =>
        document.documentElement.classList.contains("dark")
      )
    ).toBe(true);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-hero-dark.png"),
      fullPage: false,
    });

    await page.reload({ waitUntil: "networkidle" });
    expect(
      await page.evaluate(() =>
        document.documentElement.classList.contains("dark")
      )
    ).toBe(true);

    // Interactive HeroCharacter click-to-cycle and window.setReaction
    const portraitBtn = page.getByRole("button", {
      name: /Interactive character portrait/i,
    });
    await expect(portraitBtn).toHaveAttribute(
      "aria-label",
      /Idle/i
    );
    await portraitBtn.click();
    await expect(portraitBtn).toHaveAttribute("aria-label", /Happy/i);
    await page.evaluate(() => window.setReaction?.("thinking"));
    await expect(portraitBtn).toHaveAttribute("aria-label", /Thinking/i);
  });

  test("mobile drawer, /work filters, case study navigation, and contact validation work", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));

    // Mobile drawer
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /open navigation menu/i }).click();
    await expect(page.getByRole("dialog", { name: /mobile navigation/i })).toBeVisible();
    await page.getByRole("dialog", { name: /mobile navigation/i }).getByRole("link", { name: /Work/i }).click();
    await expect(page).toHaveURL(/\/work$/);

    // Desktop /work filter & view toggle
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole("button", { name: "Enterprise & Brand" }).click();
    await expect(page.getByText("2 projects")).toBeVisible();

    await page.getByRole("button", { name: "Index list view" }).click();
    await expect(page.getByRole("link", { name: /Mahindra Accelo/i })).toBeVisible();

    // Case Study route & Next Project navigation
    await page.goto("/work/bansl-ecommerce", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    await expect(page.getByRole("heading", { name: "Bansl E-commerce" })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "case-study-desktop.png"),
      fullPage: false,
    });

    await page.getByRole("link", { name: /Good Lawyer/i }).click();
    await expect(page).toHaveURL(/\/work\/good-lawyer$/);

    // Contact form validation
    await page.goto("/contact", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /send inquiry/i }).click();
    await expect(page.getByText(/Please enter your full name/i)).toBeVisible();
    await expect(page.getByText(/Email address is required/i)).toBeVisible();
    await expect(page.getByText(/Message must be at least 30 characters/i)).toBeVisible();

    // Keyboard skip link
    await page.goto("/", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    const skipFocused = await page.evaluate(
      () => document.activeElement?.getAttribute("href") === "#main-content"
    );
    expect(skipFocused).toBe(true);

    // Reduced motion parity
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toBeVisible();

    expect(errors).toEqual([]);
  });
});
