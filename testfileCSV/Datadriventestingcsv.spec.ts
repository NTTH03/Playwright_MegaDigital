import { expect, test } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from "fs";
import dotenv from "dotenv";

type csv = {
  TestCase: string;
  TypeRequest: string;
  Input: string;
};
const csvdata = parse(fs.readFileSync("./datatest/test-data/testdata.csv"), {
  columns: true,
  skip_empty_lines: true,
  skip_records_with_empty_values: true,
  relax_column_count: true,
}) as csv[];

test.setTimeout(30000);

dotenv.config();
const baseURL = process.env.BASE_URL;

test.describe("Kiểm tra các Request khác", () => {
  test.use({ storageState: "playwright/auth/customer.json" });
  for (const csv of csvdata) {
    test(`RQ_1_Tạo Request-Q&A suport ${csv.TestCase}`, async ({ page }) => {
      await page.goto(`${baseURL}/request`);
      await page.getByRole("button", { name: "plus New Request" }).click();
      await page.getByRole("combobox", { name: "* Type Request" }).click();
      await page.getByTitle(csv.TypeRequest).click();
      await page.getByRole("textbox", { name: "* Content" }).click();
      await page.getByRole("textbox", { name: "* Content" }).fill(csv.Input);
      await page.getByRole("button", { name: "Submit" }).click();
      await expect(page.getByText("Request Q&A").first()).toBeVisible();
    });
  }
});
