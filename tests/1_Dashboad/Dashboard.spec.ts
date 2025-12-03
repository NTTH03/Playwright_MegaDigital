import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Kiểm tra Dashboard", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("Dashboard - Kiểm tra hiển thị các thành phần trên trang Dashboard", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await expect(page.getByText("Dashboard").nth(1)).toBeVisible();
    await expect(page.getByText("Total Accounts")).toBeVisible();
    await expect(page.getByText("Total Spending Wallet")).toBeVisible();
    await expect(page.getByText("Total Topup Wallet")).toBeVisible();
    await expect(page.getByText("Ads Account Management")).toBeVisible();
    await expect(page.getByText("Wallet Management")).toBeVisible();
    await expect(page.getByText("Current Balance")).toBeVisible();
  });
  test("Dashboard - Kiểm tra chức năng Tạo Request Account", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await expect(page.getByText("XRequest a new Ad")).toBeVisible();

    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page
      .getByRole("textbox", { name: "* Product name" })
      .fill("Request Account Dashboard");
    await page.getByRole("textbox", { name: "* Industry" }).click();
    await page.getByRole("textbox", { name: "* Industry" }).fill("ABC");
    await page.getByRole("combobox", { name: "* Target country" }).fill("V");
    await page.getByTitle("Vietnam (VN)").click();
    await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
    await page.getByTitle("(UTC+07:00)").click();
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).fill("012345567");
    await page
      .getByRole("combobox", { name: "* Estimated monthly ad spend" })
      .click();
    await page.getByTitle(" $100 - $").click();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the TikTok Advertising Policy",
      })
      .check();
    await page
      .getByRole("checkbox", { name: "Agree to the terms of the Mega Digital" })
      .check();
    await page.getByRole("button", { name: "Submit Request" }).click();
    await expect(
      page.locator(
        "div:nth-child(2) > .ant-message-notice > .ant-message-notice-content"
      )
    ).toBeVisible();
  });
  test("Dashboard - Kiểm tra các đường dẫn", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await test.step("Đường dẫn Auto Topup", async () => {
      await page.getByRole("button", { name: "USDT Auto Transfer" }).click();
      await expect(page).toHaveURL(
        "https://ads-acc.unestgroup.com/topup-wallet?tab=auto"
      );
    });
    await test.step("Đường dẫn Manual Topup", async () => {
      await page.goto(`${baseURL}`);
      await page.getByRole("button", { name: "USDT Manual Transfer" }).click();
      await expect(page).toHaveURL(
        "https://ads-acc.unestgroup.com/topup-wallet?tab=manual"
      );
    });
    await test.step("Đường dẫn Total transactions", async () => {
      await page.goto(`${baseURL}`);
      await page.getByRole("link", { name: "View all" }).first().click();
      await expect(page).toHaveURL(
        "https://ads-acc.unestgroup.com/topup-wallet"
      );
    });
    await test.step("Đường dẫn Status Request", async () => {
      await page.goto(`${baseURL}`);
      await page.getByRole("link", { name: "View all" }).nth(1).click();
      await expect(page).toHaveURL("https://ads-acc.unestgroup.com/request");
    });
  });
});
