import { expect, test } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;
const Email = process.env.Email;
const Password = process.env.Password;

test.describe("@Save login", () => {
  test("Quyền truy cập trang web người dùng", async ({ page }) => {
    // Người dùng quản trị
    await page.goto(`${baseURL}/login`);
    await page.getByRole("textbox", { name: "* Email" }).fill(`${Email}`);
    await page.getByRole("textbox", { name: "* Password" }).fill(`${Password}`);
    await page.getByRole("button", { name: "Login" }).click();
    await page.waitForTimeout(3000);
    await page.getByRole("button", { name: "SIGN IN" }).click();
    await expect(page.getByText("Dashboard").nth(1)).toBeVisible();
    await page
      .context()
      .storageState({ path: "playwright/auth/customer.json" });
  });
  test("Quyền truy cập trang web quản lý", async ({ page }) => {
    // Người dùng quản trị
    await page.goto("https://ads-acc.unestgroup.com/api/admin/login");
    await page.fill('[placeholder="Email"]', "admin@email.com");
    await page.fill('[placeholder="Password"]', "123456");
    await page.click('button[type="submit"]');
    await page.waitForTimeout(5000);
    await page.context().storageState({ path: "playwright/auth/admin.json" });
  });
});
