import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Profile", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("Kiểm tra các thông tin bắt buộc trong Profile", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Profile").click();
    await expect(
      page.locator("label").filter({ hasText: "Full Name" })
    ).toBeVisible();
    await expect(
      page.locator("label").filter({ hasText: "Phone Number" })
    ).toBeVisible();
    await expect(
      page.locator("label").filter({ hasText: "Contact_methods" })
    ).toBeVisible();
  });
  test("Chỉnh sửa profile", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Profile").click();
    await page.getByRole("textbox", { name: "* Full Name" }).clear();
    await page.getByRole("textbox", { name: "* Full Name" }).fill("Customer1");
    await page.getByRole("textbox", { name: "* Phone Number" }).clear();
    await page
      .getByRole("textbox", { name: "* Phone Number" })
      .fill("0376562714");
    await page.getByRole("textbox", { name: "Company" }).clear();
    await page.getByRole("textbox", { name: "Company" }).fill("ABC");
    if (
      await page.getByLabel("PROFILE INFORMATION").getByText("Zalo").isVisible()
    ) {
      await page.getByLabel("PROFILE INFORMATION").getByText("Zalo").click();
      await page.getByTitle("Telegram").click();
    } else {
      await page
        .getByLabel("PROFILE INFORMATION")
        .getByText("Telegram")
        .click();
      await page.getByTitle("Zalo").click();
    }

    await page.getByRole("button", { name: "Update" }).click();
    await expect(page.getByText("SuccessProfile updated")).toBeVisible();
    await page.locator(".ant-avatar").hover();
    await page.getByText("Profile").click();
    await expect(
      page.getByRole("textbox", { name: "* Full Name" })
    ).toHaveValue("Customer1");
    await expect(
      page.getByRole("textbox", { name: "* Phone Number" })
    ).toHaveValue("0376562714");
    await expect(page.getByRole("textbox", { name: "Company" })).toHaveValue(
      "ABC"
    );
    await expect(
      page
        .locator("div")
        .filter({ hasText: /^(Zalo|Telegram)$/ })
        .nth(4)
    ).toBeVisible();
  });
});
