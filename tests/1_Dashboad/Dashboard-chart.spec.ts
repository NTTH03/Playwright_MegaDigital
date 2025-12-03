import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Kiểm tra Dashboard", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("Dashboard - Kiểm tra hiển thị các thành phần trên tab Dashboard-Chart", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await page
      .locator(
        ".px-4.py-2.cursor-pointer.flex.items-center.text-gray-600 > .mr-2"
      )
      .click();
    await expect(
      page
        .locator("div")
        .filter({ hasText: /^Select Date Range:$/ })
        .nth(2)
    ).toBeVisible();
    await expect(page.getByText("Total Spending Wallet")).toBeVisible();
    await expect(page.getByText("Total Topup Wallet")).toBeVisible();
    await expect(page.getByText("Topup Ads Account")).toBeVisible();
    await expect(
      page.locator("div:nth-child(3) > .ant-card-body")
    ).toBeVisible();
  });
  test("Dashboard - Kiểm tra chức năng lọc ngày trên Dashboard-Chart", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await page
      .locator(
        ".px-4.py-2.cursor-pointer.flex.items-center.text-gray-600 > .mr-2"
      )
      .click();
    await page.locator(".ant-picker").click();
    await page.getByTitle("-11-01").click();
    await page.getByTitle("-12-09").click();
    await expect(page.getByText("User limited number of days")).toBeVisible();
  });
});
