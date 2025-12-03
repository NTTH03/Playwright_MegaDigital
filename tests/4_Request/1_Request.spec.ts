import { test, expect } from "@playwright/test";

import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;
const dateTimeRegex = /\b\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\b/;

test.describe("Kiểm tra các Request khác", () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("RQ_1_Tạo Request-Q&A suport ", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Q&A Support").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("Request Q&A 001");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Request Q&A").first()).toBeVisible();
  });
  test("RQ_1_Request - Topup wallet", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Topup to Wallet").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("Request Topup Wallet");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Request Topup Wallet").first()).toBeVisible();
  });
  test("RQ_1_Request - Technical Supourt", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Technical Support").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("Request Technical Supourt");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByText("Request Technical Supourt").first()
    ).toBeVisible();
  });
  test("RQ_1_Request - Account Problem", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Account Problem").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("Request Account Problem");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByRole("cell", { name: "Account Problem", exact: true })
    ).toBeVisible();
  });
  test("RQ_1_Request - Other", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Others").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("Request Other");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Request Other").first()).toBeVisible();
  });

  test("RQ_2_Bỏ trống trường Type Request", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForURL(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page.getByRole("textbox", { name: "* Content" }).fill("Request RQ2");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Please select request type")).toBeVisible();
  });
  test("RQ_3_Bỏ trống trường Content", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForURL(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Q&A Support").click();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Please enter conten")).toBeVisible();
  });
  test("RQ_4_Nhập nội dung chứa các ký tự đặc biệt.", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForURL(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Q&A Support").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("<html>aaa<html/>");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("<html>aaa<html/>").first()).toBeVisible();
  });
  test("RQ_5_Nhập nội dung chỉ chứa khoảng trắng", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForURL(`${baseURL}/request`);
    await page.getByRole("button", { name: "plus New Request" }).click();
    await page.getByRole("combobox", { name: "* Type Request" }).click();
    await page.getByTitle("Q&A Support").click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page.getByRole("textbox", { name: "* Content" }).fill("      ");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Content cannot be empty or")).toBeVisible();
  });
  test("RQ_6_Edit content_Chỉnh sửa nội dung thành công với dữ liệu hợp lệ", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/request`);
    await expect(page.getByText("open").nth(1)).toBeVisible();
    await page.getByRole("button", { name: "Edit" }).first().click();
    await page.getByRole("textbox", { name: "* Content" }).clear();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("edit content ");
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("edit content")).toBeVisible();
  });
  test("RQ_7 Chỉnh sửa với nội dung từ Q&A,... sang Request Account", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/request`);
    const QArequestRow = page
      .getByRole("row")
      .filter({ hasText: "Q&A Support" })
      .first();
    await QArequestRow.getByRole("button", { name: "Edit" }).click();
    await page.getByTitle("Q&A Support").click();
    await page.getByTitle("Topup to Wallet").click();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(
      page.getByRole("cell", { name: "Topup to Wallet" }).first()
    ).toBeVisible();
  });
  test("RQ_8 Chỉnh sửa các request có status :rejected,processing", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/request`);
    await test.step("Kiểm tra các nút thao tác trạng thái Rejected", async () => {
      await page.getByRole("tab", { name: "REJECTED" }).click();
      await page.waitForURL(`${baseURL}/request`);
      await page.waitForTimeout(3000);
      await expect(page.getByRole("button", { name: "Edit" })).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Cancel" })).toHaveCount(0);
    });
    await test.step("Kiểm tra các nút thao tác trạng thái Processing", async () => {
      await page.getByRole("tab", { name: "PROCESSING" }).click();
      await page.waitForTimeout(3000);
      await expect(page.getByRole("button", { name: "Edit" })).toHaveCount(0);
      await expect(page.getByRole("button", { name: "Cancel" })).toHaveCount(0);
    });
  });
  test("RQ_9 Chỉnh sửa Request có status done", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForURL(`${baseURL}/request`);
    await page.getByRole("tab", { name: "DONE" }).click();
    await page.waitForTimeout(3000);
    const doneRow = page.locator("tr", { hasText: "Done" }).first();
    await doneRow.getByRole("button", { name: "Edit" }).click();
    await page.getByRole("textbox", { name: "* Content" }).click();
    await page.getByRole("textbox", { name: "* Content" }).clear();
    await page
      .getByRole("textbox", { name: "* Content" })
      .fill("edit request done");
    await page.getByRole("button", { name: "Submit" }).click();
    const editedDoneRow = page.getByText("edit request done");

    await expect(
      editedDoneRow.getByText("open", { exact: true })
    ).toBeVisible();
  });

  test("RQ_10 Kiểm tra bộ lọc tab Status màn Request", async ({ page }) => {
    await test.step("Kiểm tra tab open", async () => {
      await page.goto(`${baseURL}/request`);
      await page.waitForURL(`${baseURL}/request`);
      await page.getByRole("tab", { name: "OPEN" }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(6)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);

      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("open");
      }
    });
    await test.step("Kiểm tra tab processing", async () => {
      await page.goto(`${baseURL}/request`);
      await page.waitForURL(`${baseURL}/request`);
      await page.getByRole("tab", { name: "PROCESSING" }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(6)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("processing");
      }
    });
    await test.step("Kiểm tra tab rejected", async () => {
      await page.goto(`${baseURL}/request`);
      await page.waitForURL(`${baseURL}/request`);
      await page.getByRole("tab", { name: "REJECTED" }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(6)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect(status).toBe("rejected");
      }
    });
    await test.step("Kiểm tra tab done", async () => {
      await page.goto(`${baseURL}/request`);
      await page.waitForURL(`${baseURL}/request`);
      await page.getByRole("tab", { name: "DONE" }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(6)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("done");
      }
    });
    await test.step("Kiểm tra tab cancel", async () => {
      await page.goto(`${baseURL}/request`);
      await page.waitForURL(`${baseURL}/request`);
      await page.getByRole("tab", { name: "CANCEL" }).click();
      await page.waitForTimeout(3000);
      const allStatuses = await page
        .locator("td:nth-child(6)")
        .allTextContents();
      const cleanedStatuses = allStatuses
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
      for (const status of cleanedStatuses) {
        expect.soft(status).toBe("cancel");
      }
    });
  });
  test("RQ_11_Kiểm tra cancel request", async ({ page }) => {
    await page.goto(`${baseURL}/request`);
    await page.waitForTimeout(3000);
    await page
      .getByRole("columnheader", { name: "ACTION" })
      .scrollIntoViewIfNeeded();
    const openRequestRow = page
      .locator("tr", { hasText: "Request Other" })
      .first();
    await openRequestRow.getByRole("button", { name: "Cancel" }).click();
    await expect(openRequestRow).toBeEnabled();
  });
});
