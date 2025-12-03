import { test, expect } from "@playwright/test";
import dotenv from "dotenv";
test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Account - Request Account", async () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  test("TUA_1 Màn Account - Request Account", async ({ page }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page
      .getByRole("textbox", { name: "* Product name" })
      .fill("Account new");
    await page.getByRole("textbox", { name: "* Industry" }).click();
    await page.getByRole("textbox", { name: "* Industry" }).fill("123ABCD");
    await page.getByRole("combobox", { name: "* Target country" }).fill("V");
    await page.getByTitle("Vietnam (VN)").click();
    await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
    await page.getByTitle("(UTC+07:00)").click();
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).fill("0123455734");
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByText("BC ID").nth(1).click();
    await page.getByText("Email", { exact: true }).click();
    await page.getByRole("textbox", { name: "Enter email address" }).click();
    await page
      .getByRole("textbox", { name: "Enter email address" })
      .fill("account1@gmail.com");
    await page
      .getByRole("combobox", { name: "* Estimated monthly ad spend" })
      .click();
    await page.getByTitle(" $500 - $").click();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the TikTok Advertising Policy",
      })
      .check();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the Mega Digital",
      })
      .check();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("Request created successfully")).toBeVisible();
  });
  test("TUA_2 Request Account với trường bắt buộc bị bỏ trống", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the TikTok Advertising Policy",
      })
      .check();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the Mega Digital",
      })
      .check();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect.soft(page.getByText("Product Name is required")).toBeVisible();
    await expect.soft(page.getByText("Industry is required")).toBeVisible();
    await expect
      .soft(page.getByText("Please select Target country!"))
      .toBeVisible();
    await expect.soft(page.getByText("Please select Timezone!")).toBeVisible();
    await expect
      .soft(page.getByText("Please select an estimated"))
      .toBeVisible();
  });

  test("TUA_3 Request Account với các ký tự đặc biệt không được phép ", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page
      .getByRole("textbox", { name: "* Product name" })
      .fill("Account @#$%");
    await page.getByRole("textbox", { name: "* Industry" }).click();
    await page.getByRole("textbox", { name: "* Industry" }).fill("ABC@#$%");
    await page.getByRole("combobox", { name: "* Target country" }).fill("V");
    await page.getByTitle("Vietnam (VN)").click();
    await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
    await page.getByTitle("(UTC+07:00)").click();
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).fill("0123455734");
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByText("BC ID").nth(1).click();
    await page.getByText("Email", { exact: true }).click();
    await page.getByRole("textbox", { name: "Enter email address" }).click();
    await page
      .getByRole("textbox", { name: "Enter email address" })
      .fill("account1@gmail.com");
    await page
      .getByRole("combobox", { name: "* Estimated monthly ad spend" })
      .click();
    await page.getByTitle(" $500 - $").click();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the TikTok Advertising Policy",
      })
      .check();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the Mega Digital",
      })
      .check();
    await page.getByRole("button", { name: "Submit" }).click();

    await expect
      .soft(
        page.locator("#product_name_help").getByText("Please enter a username")
      )
      .toBeVisible();
    await expect
      .soft(
        page.locator("#company_name_help").getByText("Please enter a username")
      )
      .toBeVisible();
  });

  test("TUA_5 Request Account Nhập giá trị không đúng định dạng cho Business Center or Email", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page
      .getByRole("textbox", { name: "* Product name" })
      .fill("Account TUA5");
    await page.getByRole("textbox", { name: "* Industry" }).click();
    await page.getByRole("textbox", { name: "* Industry" }).fill("TUA5");
    await page.getByRole("combobox", { name: "* Target country" }).fill("V");
    await page.getByTitle("Vietnam (VN)").click();
    await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
    await page.getByTitle("(UTC+07:00)").click();
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).click();
    await page
      .getByRole("textbox", { name: "Enter BC ID" })
      .fill("0123455734A@#");
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByText("BC ID").nth(2).click();
    await page.getByText("Email", { exact: true }).click();
    await page.getByRole("textbox", { name: "Enter email address" }).click();
    await page
      .getByRole("textbox", { name: "Enter email address" })
      .fill("account1@gmail");
    await page
      .getByRole("combobox", { name: "* Estimated monthly ad spend" })
      .click();
    await page.getByTitle(" $500 - $").click();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the TikTok Advertising Policy",
      })
      .check();
    await page
      .getByRole("checkbox", {
        name: "Agree to the terms of the Mega Digital",
      })
      .check();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect.soft(page.getByText("BC ID must be numeric")).toBeVisible();
    await expect.soft(page.getByText("Invalid email")).toBeVisible();
  });
  test("TUA_6 Request Account Nhập khoảng trắng cho các trường bắt buộc", async ({
    page,
  }) => {
    await page.goto(`${baseURL}/accounts`);
    await page.getByRole("button", { name: "plus Request Account" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).click();
    await page.getByRole("textbox", { name: "* Product name" }).fill("    ");
    await page.getByRole("textbox", { name: "* Industry" }).click();
    await page.getByRole("textbox", { name: "* Industry" }).fill("    ");
    await page.getByRole("combobox", { name: "* Target country" }).fill("V");
    await page.getByTitle("Vietnam (VN)").click();
    await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
    await page.getByTitle("(UTC+07:00)").click();
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).click();
    await page.getByRole("textbox", { name: "Enter BC ID" }).fill("    ");
    await page.getByRole("button", { name: "plus Add More" }).click();
    await page.getByText("BC ID").nth(2).click();
    await page.getByText("Email", { exact: true }).click();
    await page.getByRole("textbox", { name: "Enter email address" }).click();
    await page
      .getByRole("textbox", { name: "Enter email address" })
      .fill("    ");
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
      .getByRole("checkbox", {
        name: "Agree to the terms of the Mega Digital",
      })
      .check();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect.soft(page.getByText("Product Name is required")).toBeVisible();
    await expect.soft(page.getByText("Industry is required")).toBeVisible();
  });

  test("TUA_8 Kiểm tra chức năng hủy khi Request Account", async ({ page }) => {
    await test.step("Nút X ở góc phải", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.getByRole("button", { name: "plus Request Account" }).click();
      await page.getByRole("textbox", { name: "* Product name" }).click();
      await page
        .getByRole("textbox", { name: "* Product name" })
        .fill("Account new 1");
      await page.getByRole("textbox", { name: "* Industry" }).click();
      await page.getByRole("textbox", { name: "* Industry" }).fill("123ABCD");
      await page.getByRole("combobox", { name: "* Target country" }).fill("V");
      await page.getByTitle("Vietnam (VN)").click();
      await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
      await page.getByTitle("(UTC+07:00)").click();
      await page
        .getByRole("combobox", { name: "* Estimated monthly ad spend" })
        .click();
      await page.getByTitle(" $500 - $").click();
      await page
        .getByRole("checkbox", {
          name: "Agree to the terms of the TikTok Advertising Policy",
        })
        .check();
      await page
        .getByRole("checkbox", {
          name: "Agree to the terms of the Mega Digital",
        })
        .check();
      await page.getByRole("button", { name: "Close", exact: true }).click();
      await page.getByRole("button", { name: "plus Request Account" }).click();

      await expect
        .soft(page.getByRole("textbox", { name: "* Product name" }))
        .toBeNull();

      await expect
        .soft(page.getByRole("textbox", { name: "* Industry" }))
        .toBeNull();
      await expect
        .soft(page.getByRole("combobox", { name: "* Target country" }))
        .toBeNull();
      await expect
        .soft(page.getByRole("combobox", { name: "* Timezone" }))
        .toBeNull();
      await expect
        .soft(
          page.getByRole("combobox", { name: "* Estimated monthly ad spend" })
        )
        .toBeNull();
    });

    await test.step("Nút Cancel bên dưới", async () => {
      await page.goto(`${baseURL}/accounts`);
      await page.getByRole("button", { name: "plus Request Account" }).click();
      await page.getByRole("textbox", { name: "* Product name" }).click();
      await page
        .getByRole("textbox", { name: "* Product name" })
        .fill("Account new 1");
      await page.getByRole("textbox", { name: "* Industry" }).click();
      await page.getByRole("textbox", { name: "* Industry" }).fill("123ABCD");
      await page.getByRole("combobox", { name: "* Target country" }).fill("V");
      await page.getByTitle("Vietnam (VN)").click();
      await page.getByRole("combobox", { name: "* Timezone" }).fill("7");
      await page.getByTitle("(UTC+07:00)").click();
      await page
        .getByRole("combobox", { name: "* Estimated monthly ad spend" })
        .click();
      await page.getByTitle(" $500 - $").click();
      await page
        .getByRole("checkbox", {
          name: "Agree to the terms of the TikTok Advertising Policy",
        })
        .check();
      await page
        .getByRole("checkbox", {
          name: "Agree to the terms of the Mega Digital",
        })
        .check();
      await page.getByRole("button", { name: "Cancel" }).click();
      await page.getByRole("button", { name: "plus Request Account" }).click();

      await expect
        .soft(page.getByRole("textbox", { name: "* Product name" }))
        .toBeNull();

      await expect
        .soft(page.getByRole("textbox", { name: "* Industry" }))
        .toBeNull();
      await expect
        .soft(page.getByRole("combobox", { name: "* Target country" }))
        .toBeNull();
      await expect
        .soft(page.getByRole("combobox", { name: "* Timezone" }))
        .toBeNull();
      await expect
        .soft(
          page.getByRole("combobox", { name: "* Estimated monthly ad spend" })
        )
        .toBeNull();
    });
  });
});
