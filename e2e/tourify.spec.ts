import { test, expect } from "@playwright/test";

const TOURIST_EMAIL = process.env.E2E_TOURIST_EMAIL || "elena.demo@tourify.local";
const GUIDE_EMAIL = process.env.E2E_GUIDE_EMAIL || "sofia.demo@tourify.local";
const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL || "admin@tourify.com";
const DEMO_PASSWORD = process.env.E2E_DEMO_PASSWORD || "";
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD || "";

async function loginAs(page: import("@playwright/test").Page, email: string, password: string) {
  await page.context().clearCookies();
  await page.goto("/login");
  await page.fill("#email", email);
  await page.fill("#password", password);
  await page.click('button[type="submit"]');
}

test.describe("Tourify End-to-End Journeys", () => {
  test("1. Public homepage -> Explore -> Tour details", async ({ page }) => {
    const consoleErrors: string[] = [];
    const failedResponses: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();

    await page.goto("/explore");
    await expect(page).toHaveURL(/\/explore/);
    const firstTourLink = page.locator('a[href^="/tours/"]').first();
    await expect(firstTourLink).toBeVisible();
    await firstTourLink.click();

    await expect(page).toHaveURL(/\/tours\//);
    await expect(page.locator("h1")).toBeVisible();
    expect(failedResponses).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test("2. Trip planner -> grounded editable itinerary", async ({ page }) => {
    await page.goto("/planner");
    await expect(page.getByRole("heading", { name: /Grounded Trip Planner/i })).toBeVisible();

    await page.fill("#planner-dest", "Kyoto");
    await page.fill("#planner-days", "2");
    await page.fill("#planner-budget", "500");
    await page.click('button[type="submit"]');

    await expect(page.getByText(/2-Day Kyoto Itinerary/i)).toBeVisible();
    const dayThemeInput = page.locator('input[aria-label="Day 1 theme"]');
    await expect(dayThemeInput).toBeVisible();
    await dayThemeInput.fill("Custom Morning Architecture Walk");
    await expect(dayThemeInput).toHaveValue("Custom Morning Architecture Walk");
  });

  test("3. Traveler auth -> dashboard & wishlist", async ({ page }) => {
    test.skip(!DEMO_PASSWORD, "E2E_DEMO_PASSWORD not set");
    await loginAs(page, TOURIST_EMAIL, DEMO_PASSWORD);
    await page.waitForURL(/\/dashboard\/tourist/);

    await page.goto("/dashboard/tourist/wishlist");
    await expect(page).toHaveURL(/\/dashboard\/tourist\/wishlist/);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("4. Guide auth -> availability management", async ({ page }) => {
    test.skip(!DEMO_PASSWORD, "E2E_DEMO_PASSWORD not set");
    await loginAs(page, GUIDE_EMAIL, DEMO_PASSWORD);
    await page.waitForURL(/\/dashboard\/guide/);

    await page.goto("/dashboard/guide/availability");
    await expect(page.getByRole("heading", { name: /Availability Calendar/i })).toBeVisible();
    await page.fill("#availability-date", "2027-08-15");
    await page.click('button:has-text("Save Schedule")');
    await expect(page.getByText(/2027/)).toBeVisible();
  });

  test("5. Admin auth -> moderation & audit logs", async ({ page }) => {
    test.skip(!ADMIN_PASSWORD, "E2E_ADMIN_PASSWORD not set");
    await loginAs(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.waitForURL(/\/dashboard\/admin/);

    await page.goto("/dashboard/admin/audit-logs");
    await expect(page.getByRole("heading", { name: /Audit Logs/i })).toBeVisible();
  });

  test("6. Full booking journey: Traveler request -> Guide accept -> Stripe checkout initiation -> Admin view", async ({ page }) => {
    test.skip(!DEMO_PASSWORD || !ADMIN_PASSWORD, "E2E passwords not set");

    // 1. Traveler logs in, explores, and opens a tour
    await loginAs(page, TOURIST_EMAIL, DEMO_PASSWORD);
    await page.waitForURL(/\/dashboard\/tourist/);

    await page.goto("/explore?searchTerm=Lisbon");
    const tourCardLink = page.locator('a[href^="/tours/"]').first();
    await expect(tourCardLink).toBeVisible();
    await tourCardLink.click();
    await expect(page).toHaveURL(/\/tours\//);

    // 2. Pick a future date in the next month so it's never in the past or blocked
    await page.getByRole("button", { name: /Pick a date/i }).click();
    await page.waitForTimeout(250);
    const nextMonthBtn = page.locator('[data-slot="popover-content"] button[aria-label*="Next"], [data-slot="popover-content"] button.rdp-button_next').first();
    if (await nextMonthBtn.isVisible().catch(() => false)) {
      await nextMonthBtn.click();
      await page.waitForTimeout(200);
    }
    const dayBtn = page.locator('[data-slot="popover-content"] table button:not([disabled])').nth(14);
    await dayBtn.click({ force: true });

    await page.getByRole("button", { name: /Request Booking/i }).click();
    await page.waitForURL(/\/dashboard\/tourist\/bookings/);
    await expect(page.getByText("PENDING").first()).toBeVisible();

    // 3. Guide logs in and accepts the pending booking
    await loginAs(page, GUIDE_EMAIL, DEMO_PASSWORD);
    await page.waitForURL(/\/dashboard\/guide/);
    await page.goto("/dashboard/guide/bookings");
    const acceptBtn = page.getByRole("button", { name: /^Accept$/i }).first();
    await expect(acceptBtn).toBeVisible();
    await acceptBtn.click();
    await expect(page.getByText(/CONFIRMED/i).first()).toBeVisible();

    // 4. Traveler returns to bookings and opens Stripe payment page
    await loginAs(page, TOURIST_EMAIL, DEMO_PASSWORD);
    await page.waitForURL(/\/dashboard\/tourist/);
    await page.goto("/dashboard/tourist/bookings");
    const payNowLink = page.getByRole("link", { name: /Pay Now/i }).first();
    await expect(payNowLink).toBeVisible();
    await payNowLink.click();
    await page.waitForURL(/\/dashboard\/tourist\/payments\//);
    await expect(page.getByRole("button", { name: /Pay|Stripe|Checkout/i }).first()).toBeVisible();

    // 5. Admin inspects bookings & payments
    await loginAs(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    await page.waitForURL(/\/dashboard\/admin/);
    await page.goto("/dashboard/admin/bookings");
    await expect(page.locator("h1")).toBeVisible();
    await page.goto("/dashboard/admin/payments");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("7. Responsive UI QA at 1440px, 768px, and 390px viewports", async ({ page }) => {
    const viewports = [
      { name: "desktop", width: 1440, height: 900 },
      { name: "tablet", width: 768, height: 1024 },
      { name: "mobile", width: 390, height: 844 },
    ];
    const routes = ["/", "/explore", "/planner", "/about"];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of routes) {
        await page.goto(route);
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth - window.innerWidth;
        });
        expect(overflow, `Horizontal overflow on ${route} at ${vp.name} (${vp.width}px)`).toBeLessThanOrEqual(2);
      }
    }
  });
});
