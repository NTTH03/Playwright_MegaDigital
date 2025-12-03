import { test, expect, Page } from "@playwright/test";
import dotenv from "dotenv";

test.setTimeout(30000);
dotenv.config();

const baseURL = process.env.BASE_URL!;
const Email = process.env.Email!;
const Password = process.env.Password!;

export async function loginUser(page: Page) {
  await page.goto(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).fill(Email);
  await page.getByRole("textbox", { name: "* Password" }).fill(Password);
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(page.getByText("Dashboard").nth(1)).toBeVisible();
}

test.describe("Logout", () => {
  test("LO_01 - Đăng xuất thành công", async ({ page }) => {
    await loginUser(page);
    await page.getByRole("button", { name: "logout" }).click();
    await expect(page).toHaveURL(`${baseURL}/login`);
    await expect(page.getByRole("button", { name: "SIGN IN" })).toBeVisible();
  });

  test("LO_02 - Quay lại trình duyệt sau logout", async ({ page }) => {
    await loginUser(page);
    await page.getByRole("button", { name: "logout" }).click();
    await expect(page).toHaveURL(`${baseURL}/login`);
    await page.goBack();
    await expect(page).toHaveURL(`${baseURL}/login`);
    await expect(page.getByRole("button", { name: "SIGN IN" })).toBeVisible();
  });

  test("LO_03 - Kiểm tra trạng thái đăng xuất sau khi tải lại trang", async ({
    page,
  }) => {
    await loginUser(page);
    await page.getByRole("button", { name: "logout" }).click();
    await expect(page).toHaveURL(`${baseURL}/login`);
    await page.reload();
    await expect(page).toHaveURL(`${baseURL}/login`);
    await expect(page.getByRole("button", { name: "SIGN IN" })).toBeVisible();
  });
});
