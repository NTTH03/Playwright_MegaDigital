import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);
test.use({ actionTimeout: 5000 });

dotenv.config();
const baseURL = process.env.BASE_URL;
const Email = process.env.Email;
const Password = process.env.Password;

test("SU-01 Đăng nhập thành công", async ({ page }) => {
  await page.goto(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill(`${Email}`);
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill(`${Password}`);

  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(page.getByText("Dashboard").nth(1)).toBeVisible();
});

test("SU-02 Nhập email với khoảng trắng", async ({ page }) => {
  await page.goto(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .press("Space+Space+Space+Space");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("123456");
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(page.getByText("Invalid email or wrong password")).toBeVisible();
});

test("SU-03 Đăng nhập thất bại với email chưa đăng ký", async ({ page }) => {
  await page.goto(`${baseURL}/login`);

  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .fill("Customer123@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("123456");
  await page.getByRole("button", { name: "SIGN IN" }).click();

  await expect(page.getByText("Invalid email or wrong password")).toBeVisible();
});

test("SU-04 Đăng nhập thất bại với email bỏ trống", async ({ page }) => {
  await page.goto(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).clear();
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("123456");
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(page.getByText("Please enter your email")).toBeVisible();
});

test("SU-05 Đăng nhập thất bại với mật khẩu sai", async ({ page }) => {
  await page.goto(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill(`${Email}`);
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("saimatkhau");
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(
    page
      .locator("div")
      .filter({ hasText: "FailedInvalid email or wrong" })
      .nth(2)
  ).toBeVisible();
  await expect(page.getByText("Invalid email or wrong password")).toBeVisible();
});

test("SU-06 Đăng nhập thất bại với mật khẩu bỏ trống", async ({ page }) => {
  await page.goto(`${baseURL}/login`);

  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill(`${Email}`);
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).clear();
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect(page.getByText("Please enter your password")).toBeVisible();
});
