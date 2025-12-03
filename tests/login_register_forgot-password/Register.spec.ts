import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test("RN_01 - Đăng ký tài khoản thành công với email chưa đăng ký.", async ({
  page,
}) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Test");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill("test@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("Password.123");
  await page.getByRole("textbox", { name: "* Confirm password" }).click();
  await page
    .getByRole("textbox", { name: "* Confirm password" })
    .fill("Password.123");

  await page.locator("#time_zone").click();
  await page.locator("#time_zone").fill("V");
  await page.getByText("(+84) Vietnam").nth(1).click();
  await page.getByRole("textbox", { name: "* Phone number" }).click();
  await page
    .getByRole("textbox", { name: "* Phone number" })
    .fill("0123354657");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect
    .soft(page.getByText("Your account has been registered! Please log in."))
    .toBeVisible();
  await expect.soft(page).toHaveURL(`${baseURL}/login`);
  await page.getByRole("textbox", { name: "* Email" }).fill("test@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).fill("Password.123");
  await page.getByRole("button", { name: "SIGN IN" }).click();
  await expect.soft(page.getByText("Dashboard").nth(1)).toBeVisible();
  await page.waitForTimeout(3000);
});

test("RN_02 - Đăng ký tài khoản thất bại với email đã đăng ký.", async ({
  page,
}) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page
    .getByRole("textbox", { name: "Full name" })
    .fill("Account registered");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .fill("customer1@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("Password.123");
  await page.getByRole("textbox", { name: "* Confirm password" }).click();
  await page
    .getByRole("textbox", { name: "* Confirm password" })
    .fill("Password.123");
  await page.locator("#time_zone").click();
  await page.locator("#time_zone").fill("V");
  await page.getByText("(+84) Vietnam").nth(1).click();
  await page.getByRole("textbox", { name: "* Phone number" }).click();
  await page
    .getByRole("textbox", { name: "* Phone number" })
    .fill("0123456789");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Email already exists")).toBeVisible();
  await page.waitForTimeout(3000);
});

test("RN_04 - Nhập định dạng số điện thoại không hợp lệ", async ({ page }) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Test RN04");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill("test@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("Password.123");
  await page.getByRole("textbox", { name: "* Confirm password" }).click();
  await page
    .getByRole("textbox", { name: "* Confirm password" })
    .fill("password.124");
  await page.locator("#time_zone").click();
  await page.locator("#time_zone").fill("V");
  await page.getByText("(+84) Vietnam").nth(1).click();
  await page.getByRole("textbox", { name: "* Phone number" }).click();
  await page.getByRole("textbox", { name: "* Phone number" }).fill("abcd1234");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByText("Invalid phone number")).toBeVisible();
  await page.waitForTimeout(3000);
});

test("RN_03 - Đăng ký tài khoản thất bại với email không đúng định dạng.", async ({
  page,
}) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("TestRN03");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill("testgmail.com");
  await expect(page.getByText("Invalid email format!")).toBeVisible();
  await page.waitForTimeout(3000);
});

test("RN_06 - Đăng ký tài khoản thất bại với mật khẩu đạt không đạt yêu cầu.", async ({
  page,
}) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Test RN06");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill("test@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("pass");
  await expect(
    page.getByText(
      "Must be at least 8 characters with one number, one uppercase letter, and one special character."
    )
  ).toBeVisible();
  await page.waitForTimeout(3000);
});
test("RN_07 - Đăng ký tài khoản thất bại với mật khẩu xác nhận không khớp với mật khẩu.", async ({
  page,
}) => {
  await page.goto(`${baseURL}/register`);
  await page.getByRole("textbox", { name: "Full name" }).click();
  await page.getByRole("textbox", { name: "Full name" }).fill("Test RN07");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page.getByRole("textbox", { name: "* Email" }).fill("test@gmail.com");
  await page.getByRole("textbox", { name: "* Password" }).click();
  await page.getByRole("textbox", { name: "* Password" }).fill("password123");
  await page.getByRole("textbox", { name: "* Confirm password" }).click();
  await page
    .getByRole("textbox", { name: "* Confirm password" })
    .fill("password124");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(
    page.getByText("The password and confirmation password must match.")
  ).toBeVisible();
  await page.waitForTimeout(3000);
});
