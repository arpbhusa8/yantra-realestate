import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Skip third-party image hosts so dev never hangs on next/image optimization.
  await page.route("**/_next/image**", (route) => route.fulfill({ status: 200, body: "" }));
  await page.route("https://images.unsplash.com/**", (route) =>
    route.fulfill({ status: 200, body: "" })
  );
});

const goto = (page: import("@playwright/test").Page, url: string) =>
  page.goto(url, { waitUntil: "domcontentloaded" });

test.describe("Yantra · smoke", () => {
  test("home renders with hero, search, featured listings", async ({ page }) => {
    await goto(page, "/");
    await expect(page).toHaveTitle(/Yantra/);
    await expect(
      page.getByRole("heading", { name: /Distinguished homes/i })
    ).toBeVisible();
    await expect(page.getByPlaceholder(/City, neighborhood/i)).toBeVisible();
    await expect(page.getByText(/Featured Residences/i)).toBeVisible();
    await expect(page.getByText(/Private Exclusives/i).first()).toBeVisible();
  });

  test("primary nav links present", async ({ page }) => {
    await goto(page, "/");
    const nav = page.locator("header nav").first();
    await expect(nav.getByRole("link", { name: "Buy", exact: true })).toHaveAttribute("href", "/listings");
    await expect(nav.getByRole("link", { name: "Exclusives" })).toHaveAttribute("href", "/exclusives");
    await expect(nav.getByRole("link", { name: "Membership" })).toHaveAttribute("href", "/membership");
  });

  test("listings page renders cards", async ({ page }) => {
    await goto(page, "/listings");
    await expect(
      page.getByRole("heading", { name: /Residences currently/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "The Bridge House" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Casa Arenal" })
    ).toBeVisible();
  });

  test("single property page renders", async ({ page }) => {
    await goto(page, "/listings/the-bridge-house-tribeca");
    await expect(
      page.getByRole("heading", { name: "The Bridge House" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Request a private viewing/i })
    ).toBeVisible();
    await expect(page.getByText(/Notable features/i)).toBeVisible();
  });

  test("membership tiers + application form", async ({ page }) => {
    await goto(page, "/membership");
    await expect(
      page.getByRole("heading", { name: /Access reserved/i })
    ).toBeVisible();
    for (const tier of ["Yantra List", "Private", "Private Office"]) {
      await expect(
        page.getByRole("heading", { name: tier, exact: true })
      ).toBeVisible();
    }
    await expect(
      page.getByRole("button", { name: /Submit application/i })
    ).toBeVisible();
  });

  test("login page renders form", async ({ page }) => {
    await goto(page, "/login");
    await expect(
      page.getByRole("heading", { name: /Welcome back/i })
    ).toBeVisible();
    await expect(page.getByLabel(/Email/i).first()).toBeVisible();
    await expect(page.getByLabel(/Password/i).first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Sign in/i })
    ).toBeVisible();
  });

  test("signup page renders", async ({ page }) => {
    await goto(page, "/signup");
    await expect(
      page.getByRole("heading", { name: /Apply for an account/i })
    ).toBeVisible();
  });

  test("agents page lists advisors", async ({ page }) => {
    await goto(page, "/agents");
    await expect(
      page.getByRole("heading", { name: "Eleanor Vance" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Imogen Carr" })
    ).toBeVisible();
  });

  test("contact form + offices", async ({ page }) => {
    await goto(page, "/contact");
    await expect(
      page.getByRole("heading", { name: /We would be glad to hear/i })
    ).toBeVisible();
    const offices = page.getByRole("complementary");
    await expect(offices.getByText("New York", { exact: true })).toBeVisible();
    await expect(offices.getByText("London", { exact: true })).toBeVisible();
  });

  test("about page renders firm stats", async ({ page }) => {
    await goto(page, "/about");
    await expect(
      page.getByRole("heading", { name: /A quieter idea/i })
    ).toBeVisible();
    await expect(page.getByText("$14.2B")).toBeVisible();
  });

  test("exclusives page is gated by copy", async ({ page }) => {
    await goto(page, "/exclusives");
    await expect(
      page.getByRole("heading", { name: /never sees/i })
    ).toBeVisible();
  });
});
