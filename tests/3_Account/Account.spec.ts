import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(60000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Kiểm tra màn Account", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("ATU_1 Topup for Tiktok", async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.goto(`${baseURL}`);
    await page.waitForURL(`${baseURL}`);
    await page.waitForTimeout(3000);
    await page.reload();
    await page.getByRole("menuitem", { name: "user Account" }).click();
    await page.waitForURL(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "dollar Topup Account" }).click();
    await page.getByRole("combobox", { name: "* Account ID" }).click();
    await page.getByText("9090909").nth(1).click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).fill("10");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText("10.00", { exact: true })).toBeVisible();
    await expect(page.getByText("40.00")).toBeVisible();
  });

  test("ATU_2		Topup cho tài khoản có trạng thái under_review và disable", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "dollar Topup Account" }).click();
    await page.getByRole("combobox", { name: "* Account ID" }).click();
    await expect(
      page.locator("div").filter({ hasText: "90909091122334499997777" }).nth(1)
    ).toBeVisible();
  });

  test("ATU_4	Topup cho 1 tài khoản cố định trong bảng", async ({ page }) => {
    await page.goto(`${baseURL}/accounts`);
    const accountAtiveRow = page.getByRole("row", {
      name: /9090909/i,
    });
    await page
      .getByRole("columnheader", { name: "VIEW" })
      .scrollIntoViewIfNeeded();
    await accountAtiveRow.getByRole("button", { name: "Topup" }).click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).fill("10");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText("20.00", { exact: true })).toBeVisible();
    await expect(page.getByText("30.00")).toBeVisible();
  });

  test("ATU_6 Rút tiền từ Ads Account về ví", async ({ page }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.waitForURL(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "transaction Withdraw" }).click();
    await page.getByRole("combobox", { name: "* Account ID" }).click();
    await page.getByTitle("9090909").click();
    await page.getByRole("spinbutton", { name: "* Withdraw Amount" }).click();
    await page
      .getByRole("spinbutton", { name: "* Withdraw Amount" })
      .fill("20");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.waitForTimeout(5000);
    await expect(page.getByText("50.00")).toBeVisible();
  });
  test("ATU_3 Topup for Tiktok với số dư không đủ", async ({ page }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.waitForURL(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "dollar Topup Account" }).click();
    await page.getByRole("combobox", { name: "* Account ID" }).click();
    await page.getByTitle("9090909").click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).click();
    await page.getByRole("spinbutton", { name: "* Amount topup" }).fill("51");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect
      .soft(page.getByText("Insufficient wallet balance"))
      .toBeVisible();
    await expect.soft(page.getByText("50.00")).toBeVisible();
  });
  test("ATU_7	Disabled button Topup của các tài khoản có trạng thái khác trong bảng", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page
      .getByRole("columnheader", { name: "VIEW" })
      .scrollIntoViewIfNeeded();
    await page
      .locator("div")
      .filter({ hasText: /^ACCOUNT NAME$/ })
      .first()
      .click();
    await page.waitForTimeout(2000);
    await page.getByText("/ page").scrollIntoViewIfNeeded();
    await page.getByText("/ page").click();
    await page.getByText("50 / page").click();
    const accountIn_review = page.locator("tr", { hasText: "in_review" });
    await expect
      .soft(accountIn_review.getByRole("button", { name: "Topup" }))
      .toBeDisabled();
    const accountDisabled = page.locator("tr", { hasText: "disabled" });
    await expect
      .soft(accountDisabled.getByRole("button", { name: "Topup" }))
      .toBeDisabled();
    const accountCte = page.locator("tr", { hasText: "cte" });
    await expect
      .soft(accountCte.getByRole("button", { name: "Topup" }))
      .toBeDisabled();
    const accountSuspended = page.locator("tr", { hasText: "suspended" });
    await expect
      .soft(accountSuspended.getByRole("button", { name: "Topup" }))
      .toBeDisabled();
    const accountDisapproved = page.locator("tr", { hasText: "disapproved" });
    await expect
      .soft(accountDisapproved.getByRole("button", { name: "Topup" }))
      .toBeDisabled();
  });
  test("ATU-8 Kiểm tra bộ lọc trạng thái tài khoản trong bảng Account", async ({
    page,
  }) => {
    await test.step("Lọc trạng thái Disapproved", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("Disapproved", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("disapproved");
      }
    });
    await test.step("Lọc trạng thái Approved", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("Approved", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("approved");
      }
    });
    await test.step("Lọc trạng thái In Review", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("In Review", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("in_review");
      }
    });
    await test.step("Lọc trạng thái Suspended", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("Suspended", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("suspended");
      }
    });
    await test.step("Lọc trạng thái Disabled", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("Disable", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("disabled");
      }
    });
    await test.step("Lọc trạng thái CTE", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("CTE", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("cte");
      }
    });
    await test.step("Lọc trạng thái Draft", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.waitForURL(`${baseURL}/accounts`);
      await page.getByText("All Status").click();
      await page.getByText("Draft", { exact: true }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(5)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("draft");
      }
    });
  });
});
