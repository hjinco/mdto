import { expect, test } from "@playwright/test";

const email = process.env.MOCKATOO_TEST_EMAIL;
const password = process.env.MOCKATOO_TEST_PASSWORD;

test("GitHub sign-in reaches Mockatoo", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("button", { name: "Log in" }).click();
	await page.getByRole("button", { name: "Continue with GitHub" }).click();

	await expect(page.locator("#email")).toBeVisible();
	await expect(page).toHaveURL(/mockatoo/);
});

test("GitHub sign-in completes with Mockatoo", async ({ page }) => {
	test.skip(!email || !password, "Mockatoo credentials are not configured");

	await page.goto("/");
	await page.getByRole("button", { name: "Log in" }).click();
	await page.getByRole("button", { name: "Continue with GitHub" }).click();
	await page.locator("#email").fill(email as string);
	await page.locator("#password").fill(password as string);
	await page.getByRole("button", { name: "Log in with password" }).click();
	await page.getByRole("button", { name: "Authorize" }).click();

	await expect(page.getByRole("button", { name: "Log in" })).toHaveCount(0);
});
