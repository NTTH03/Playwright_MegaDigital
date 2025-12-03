import { test, expect } from "@playwright/test";
test.setTimeout(30000);

test("FGPS_01 - Yêu cầu đặt lại mật khẩu thành công với email đã đăng ký.", async ({
  page,
}) => {
  await page.goto("https://ads-acc.unestgroup.com/login");

  // Expect a title "to contain" a substring.
  await expect(page.getByText("PreviewEmailPasswordForgot")).toBeVisible();
  await page.getByRole("link", { name: "Forgot Password?" }).click();
  await expect(page).toHaveURL(
    "https://ads-acc.unestgroup.com/forgot-password"
  );

  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .fill("customer1@gmail.com");
  await page.getByRole("button", { name: "SUBMIT" }).click();

  await expect(
    page.getByText("Check your email for reset instructions.")
  ).toBeVisible();
});

test("FGPS_02 - Yêu cầu đặt lại mật khẩu thất bại với email chưa đăng ký.", async ({
  page,
}) => {
  await page.goto("https://ads-acc.unestgroup.com/forgot-password");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .fill("customer123@gmail.com");
  await page.getByRole("button", { name: "SUBMIT" }).click();

  await await expect(
    page.getByText("Failed to send reset email. Please try again.")
  ).toBeVisible();
});
test("FSPS 03 - Nhập định dạng email không hợp lệ", async ({ page }) => {
  await page.goto("https://ads-acc.unestgroup.com/forgot-password");
  await page.getByRole("textbox", { name: "* Email" }).click();
  await page
    .getByRole("textbox", { name: "* Email" })
    .fill("customer123@gmailcom");
  await page.getByRole("button", { name: "SUBMIT" }).click();

  await await expect(page.getByText("Invalid email format!")).toBeVisible();
});
