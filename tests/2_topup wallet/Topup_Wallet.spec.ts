import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;
test.describe("Kiểm tra Topup wallet", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("Tạo Manual Transfer", async ({ page }) => {
    await page.goto(`${baseURL}/topup-wallet`);
    await page.getByRole("button", { name: "USDT Manual Transfer" }).click();
    await expect(
      page.getByText(
        "ManualUSDT Manual TransferProcessing time: Up to 6 hours after manual"
      )
    ).toBeVisible();
    await page.getByRole("textbox", { name: "Enter amount in USDT" }).click();
    await page
      .getByRole("textbox", { name: "Enter amount in USDT" })
      .fill("50");
    await page.getByText("Total:$").click();
    await page.getByRole("textbox", { name: "Message" }).click();
    await page.getByRole("textbox", { name: "Message" }).fill("topup wallet");
    await page.setInputFiles(
      'input[type="file"]',
      "./datatest/uploadfile/img_1.png"
    );

    await page.getByRole("button", { name: "Submit Manual Transfer" }).click();

    await expect(page.getByText("pending").first()).toBeVisible();

    await expect(
      page.getByRole("cell", { name: "USDT_MANUAL" }).first()
    ).toBeVisible();
    await expect(
      page.getByRole("cell", { name: "50.88" }).first()
    ).toBeVisible();
    await page.waitForTimeout(3000);
  });
});

test.describe("Kiểm tra ví sau khi Quản lý duyệt Topup wallet", () => {
  test.use({ storageState: "playwright/auth/admin.json" });
  test("Duyệt Topup wallet", async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.goto(
      "https://ads-acc.unestgroup.com/api/admin/content/topup_wallet"
    );
    await page.waitForURL(
      "https://ads-acc.unestgroup.com/api/admin/content/topup_wallet"
    );
    await page.reload();
    await expect(
      page.locator("span").filter({ hasText: "Pending" }).first()
    ).toBeVisible();

    await expect(
      page.getByRole("cell", { name: "Customer1" }).first()
    ).toBeVisible();
    await expect(
      page.getByRole("cell", { name: "50.88000" }).first()
    ).toBeVisible();
    await page.getByRole("cell", { name: "50.88000" }).first().click();
    await page.locator(".input").first().click();
    await page.getByText("Success").click();
    await page.getByRole("button", { name: "check", exact: true }).click();
    await expect(
      page.locator("span").filter({ hasText: "Success" }).first()
    ).toBeVisible();
  });
});
test.describe("Kiểm tra ví sau khi duyệt Topup wallet", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("Kiểm tra số dư ví sau khi duyệt Topup wallet", async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.goto(`${baseURL}`);
    await page.waitForURL(`${baseURL}`);
    await page.reload();
    await page.waitForTimeout(3000);
    await page.getByRole("menuitem", { name: "wallet Topup Wallet" }).click();
    await page.waitForURL(`${baseURL}/topup-wallet`);
    await expect(page.getByText("$ 50.00")).toBeVisible();
    await expect(page.getByText("success")).toBeVisible();
    await expect(
      page.getByRole("cell", { name: "50.88" }).first()
    ).toBeVisible();
  });
});
