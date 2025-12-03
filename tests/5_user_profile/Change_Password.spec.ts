import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;
const Password = process.env.Password;
const PasswordUpdate = process.env.PasswordUpdate;
test.describe("Change Password", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });

  test("Kiểm tra thay đổi mật khẩu", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page
      .getByRole("textbox", { name: "* New password" })
      .fill(`${PasswordUpdate}`);
    await page.getByRole("textbox", { name: "* Confirm password" }).click();
    await page
      .getByRole("textbox", { name: "* Confirm password" })
      .fill(`${PasswordUpdate}`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect(page.getByText("SuccessPassword reset")).toBeVisible();
  });
  test("Kiểm tra - Đổi lại về mật khẩu cũ", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`${PasswordUpdate}`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page
      .getByRole("textbox", { name: "* New password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* Confirm password" }).click();
    await page
      .getByRole("textbox", { name: "* Confirm password" })
      .fill(`${Password}`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect(page.getByText("SuccessPassword reset")).toBeVisible();
  });
  test("Kiểm tra thay đổi mật khẩu với xác nhận mật khẩu không khớp", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page
      .getByRole("textbox", { name: "* New password" })
      .fill(`NewPass@123`);
    await page.getByRole("textbox", { name: "* Confirm password" }).click();
    await page
      .getByRole("textbox", { name: "* Confirm password" })
      .fill(`DifferentPass@123`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect(
      page.getByText("The password and confirmation password must match.")
    ).toBeVisible();
  });
  test("Kiểm tra thay đổi mật khẩu với mật khẩu mới không đủ độ mạnh", async ({
    page,
  }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page.getByRole("textbox", { name: "* New password" }).fill(`abc`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect
      .soft(page.getByText("Password must be at least 8 characters"))
      .toBeVisible();
    await expect
      .soft(page.getByText("Password must contain at least one number"))
      .toBeVisible();
    await expect
      .soft(
        page.getByText("Password must contain at least one uppercase letter")
      )
      .toBeVisible();
    await expect
      .soft(
        page.getByText("Password must contain at least one special character")
      )
      .toBeVisible();
  });
  test("Kiểm tra thay đổi mật khẩu với mật khẩu cũ sai", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`WrongOldPass@123`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page
      .getByRole("textbox", { name: "* New password" })
      .fill(`NewPass@123`);
    await page.getByRole("textbox", { name: "* Confirm password" }).click();
    await page
      .getByRole("textbox", { name: "* Confirm password" })
      .fill(`NewPass@123`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect(page.getByText("FailedOld password is")).toBeVisible();
  });
  test("CPW_4 Mật khẩu mới trùng với mật khẩu cũ", async ({ page }) => {
    await page.goto(`${baseURL}`);
    await page.locator(".ant-avatar").hover();
    await page.getByText("Change Password").click();
    await page.getByRole("textbox", { name: "* Old password" }).click();
    await page
      .getByRole("textbox", { name: "* Old password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* New password" }).click();
    await page
      .getByRole("textbox", { name: "* New password" })
      .fill(`${Password}`);
    await page.getByRole("textbox", { name: "* Confirm password" }).click();
    await page
      .getByRole("textbox", { name: "* Confirm password" })
      .fill(`${Password}`);
    await page.getByRole("button", { name: "Change Password" }).click();
    await expect(
      page.getByText("New password must be different from old password")
    ).toBeVisible();
  });
});
