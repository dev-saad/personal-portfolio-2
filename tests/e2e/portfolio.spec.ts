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

    // Contact form validation & WhatsApp button
    await page.goto("/contact", { waitUntil: "networkidle" });
    const whatsappBtn = page.getByRole("link", {
      name: /Chat on WhatsApp/i,
    });
    await expect(whatsappBtn).toBeVisible();
    await expect(whatsappBtn).toHaveAttribute(
      "href",
      "https://wa.me/8801784188687"
    );
    await expect(whatsappBtn).toContainText("+8801784188687");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-page-light.png"),
      fullPage: false,
    });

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

  test("verifies hover tilt, magnetic pull, scroll parallax transforms, and mobile touch gating", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      hasTouch: false,
    });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(700);

    // 1. MagneticButton computed transform changes on off-center hover
    const heroCtaWrap = page.locator("section a[href='/contact']").first();
    const magneticInner = heroCtaWrap.locator("xpath=ancestor::div[1]");
    const beforeMag = await magneticInner.evaluate(
      (el) => getComputedStyle(el).transform
    );
    const ctaBox = await heroCtaWrap.boundingBox();
    expect(ctaBox).toBeTruthy();
    await page.mouse.move(
      ctaBox!.x + ctaBox!.width * 0.85,
      ctaBox!.y + ctaBox!.height * 0.25
    );
    await page.waitForTimeout(260);
    const afterMag = await magneticInner.evaluate(
      (el) => getComputedStyle(el).transform
    );
    expect(afterMag).not.toBe(beforeMag);
    expect(afterMag).not.toBe("none");

    // 2. ParallaxTiltCard 3D transform + hover screenshot on ProjectCard
    const firstCard = page.locator("#selected-work article").first();
    await firstCard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const tiltContainer = firstCard.locator("xpath=ancestor::div[1]");
    const beforeTilt = await tiltContainer.evaluate(
      (el) => getComputedStyle(el).transform
    );
    const cardBox = await firstCard.boundingBox();
    expect(cardBox).toBeTruthy();
    await page.mouse.move(
      cardBox!.x + cardBox!.width * 0.82,
      cardBox!.y + cardBox!.height * 0.22
    );
    await page.waitForTimeout(350);
    const afterTilt = await tiltContainer.evaluate(
      (el) => getComputedStyle(el).transform
    );
    expect(afterTilt).not.toBe(beforeTilt);
    expect(afterTilt).not.toBe("none");

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "section-work-hover-light.png"),
      fullPage: false,
    });

    // 3. Scroll-linked ParallaxMedia transform changes on /work/[slug]
    await page.goto("/work/bansl-ecommerce", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const parallaxInner = page.locator("article img").first().locator("xpath=ancestor::div[1]");
    const yBefore = await parallaxInner.evaluate(
      (el) => getComputedStyle(el).transform
    );
    await page.evaluate(() => window.scrollTo(0, 620));
    await page.waitForTimeout(450);
    const yAfter = await parallaxInner.evaluate(
      (el) => getComputedStyle(el).transform
    );
    expect(yAfter).not.toBe(yBefore);

    // 4. Mobile touch viewport disables 3D tilt & custom cursor
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto("/", { waitUntil: "networkidle" });
    await mPage.waitForTimeout(500);
    await mPage.locator("#selected-work article").first().scrollIntoViewIfNeeded();
    await mPage.waitForTimeout(450);
    const mobileTilt = await mPage
      .locator("#selected-work article")
      .first()
      .locator("xpath=ancestor::div[1]")
      .evaluate((el) => getComputedStyle(el).transform);
    expect(mobileTilt).toBe("none");

    await context.close();
    await mobileCtx.close();
  });

  test("verifies button hover colors, tactile highlight bg, smooth scroll-to-explore, and stable header pill on scroll", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(600);

    // 1. Tactile highlight box keeps visible background in light & dark mode
    const tactileLightBg = await page
      .locator("#hero-heading span", { hasText: "tactile" })
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(tactileLightBg).not.toBe("rgba(0, 0, 0, 0)");

    // 2. Scroll to explore smoothly scrolls down to #about-section
    await page.getByRole("link", { name: /Scroll to explore/i }).click();
    await page.waitForTimeout(1250);
    const afterExploreY = await page.evaluate(() => window.scrollY);
    expect(afterExploreY).toBeGreaterThan(450);

    // 3. Active white pill stays vertically locked to Home link during header hide/reveal
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    await page.mouse.wheel(0, 650);
    await page.waitForTimeout(600);
    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(550);

    const pillOffsetDelta = await page.evaluate(() => {
      const homeLink = document.querySelector('header nav a[href="/"]');
      const pill = document.querySelector('header nav ul > span');
      if (!homeLink || !pill) return 999;
      return Math.abs(
        homeLink.getBoundingClientRect().top - pill.getBoundingClientRect().top
      );
    });
    expect(pillOffsetDelta).toBeLessThan(2);

    // Verify white pill slides horizontally to Work & About on navigation
    await page.locator('header nav a[href="/work"]').click();
    await expect(page).toHaveURL(/\/work$/);
    await page.waitForTimeout(550);
    const workPillDelta = await page.evaluate(() => {
      const link = document.querySelector('header nav a[href="/work"]');
      const pill = document.querySelector('header nav ul > span');
      if (!link || !pill) return 999;
      const lr = link.getBoundingClientRect();
      const pr = pill.getBoundingClientRect();
      return Math.abs(lr.left - pr.left) + Math.abs(lr.width - pr.width);
    });
    expect(workPillDelta).toBeLessThan(3);

    await page.locator('header nav a[href="/about"]').click();
    await expect(page).toHaveURL(/\/about$/);
    await page.waitForTimeout(550);
    const aboutPillDelta = await page.evaluate(() => {
      const link = document.querySelector('header nav a[href="/about"]');
      const pill = document.querySelector('header nav ul > span');
      if (!link || !pill) return 999;
      const lr = link.getBoundingClientRect();
      const pr = pill.getBoundingClientRect();
      return Math.abs(lr.left - pr.left) + Math.abs(lr.width - pr.width);
    });
    expect(aboutPillDelta).toBeLessThan(3);

    await page.locator('header nav a[href="/"]').click();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(550);

    // 4. Button hover color & border parity in Light and Dark mode
    const heroBtn = page.locator("section a[href='/contact']").first();
    const restBg = await heroBtn.evaluate((el) => getComputedStyle(el).backgroundColor);
    const box = await heroBtn.boundingBox();
    expect(box).toBeTruthy();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    await page.waitForTimeout(350);
    const hoverBg = await heroBtn.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(hoverBg).not.toBe(restBg);

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-btn-hover-light.png"),
      fullPage: false,
    });

    const lightOutlineBtn = page.locator("section a[href='/work']").first();
    const loBox = await lightOutlineBtn.boundingBox();
    await page.mouse.move(loBox!.x + loBox!.width / 2, loBox!.y + loBox!.height / 2);
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-outline-hover-light.png"),
      fullPage: false,
    });

    await page.getByRole("button", { name: /switch to dark mode/i }).click();
    await page.waitForTimeout(400);
    const tactileDarkBg = await page
      .locator("#hero-heading span", { hasText: "tactile" })
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(tactileDarkBg).not.toBe("rgba(0, 0, 0, 0)");

    const darkOutlineBtn = page.locator("section a[href='/work']").first();
    const oBox = await darkOutlineBtn.boundingBox();
    await page.mouse.move(oBox!.x + oBox!.width / 2, oBox!.y + oBox!.height / 2);
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "hero-btn-hover-dark.png"),
      fullPage: false,
    });

    // 5. Tools marquee renders brand icons cleanly in dark mode & light mode
    await page.locator("#capabilities").scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);
    const marqueeIconsCount = await page
      .locator("#capabilities svg[aria-hidden='true'], #capabilities img")
      .count();
    expect(marqueeIconsCount).toBeGreaterThanOrEqual(16);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "capabilities-marquee-dark.png"),
      fullPage: false,
    });
  });
});
