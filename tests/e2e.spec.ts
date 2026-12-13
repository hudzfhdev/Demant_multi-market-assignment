import { productsMockData } from "@/mock/products";
import { test, expect, Page } from "@playwright/test";

const testData = productsMockData["en-MY"].filter(
  (o) => !/fail/i.test(o.name),
)[0];

test("should throw 404 when visiting url with unsupported locales", async ({
  page,
}) => {
  await page.goto("/en-UK/products");
  await expect(page.getByText(/404 - Page Not Found/)).toBeVisible();
});

test("should navigate to products page", async ({ page }) => {
  await page.goto("/en-MY/products");
  await expect(page.getByText(/Multi Market Product/)).toBeVisible();
  await expect(page.getByText(testData.name)).toBeVisible();
  await expect(page.getByText("15 results")).toBeVisible();
});

const ensureDataExist = async (page: Page) => {
  await expect(page.getByText(/Summarize Product/)).toBeVisible();
  await expect(page.getByText(testData.category)).toBeVisible();
  await expect(page.getByText(testData.name).first()).toBeVisible();
};

test("should navigate to product details page", async ({ page }) => {
  await page.goto(`/en-MY/products/${testData.slug}`);
  await ensureDataExist(page);
});

test("should display summarize of a product when summarize button is clicked", async ({
  page,
}) => {
  await page.goto(`/en-MY/products/${testData.slug}`);
  await ensureDataExist(page);
  const summarizeBtn = page.getByText(/Summarize Product/);
  await summarizeBtn.click();
  await expect(page.getByText(/summarizing/i)).toBeVisible();
  await expect(page.getByText(/summarize product/i)).toBeVisible();
  await expect(
    page.getByTestId("summary").filter({ hasText: testData.summary }),
  ).toBeVisible();
});

test("summary should only contains text.", async ({ page }) => {
  await page.goto(`/en-MY/products/${testData.slug}`);

  await ensureDataExist(page);

  const summarizeBtn = page.getByText(/Summarize Product/);
  await summarizeBtn.click();

  await expect(page.getByText(/summarizing/i)).toBeVisible();
  await expect(page.getByText(/summarize product/i)).toBeVisible();
  await expect(
    page.getByTestId("summary").filter({ hasText: testData.summary }),
  ).toBeVisible();

  const inner = await page
    .getByTestId("summary")
    .filter({ hasText: testData.summary })
    .innerHTML();

  expect(inner).toStrictEqual(testData.summary);

  const htmlTagsRegex = /^<([a-z]+)([^>]+)*(?:>(.*)<\/\1>|\s+\/>)$/gm;
  let containsHTMLTags = false;
  if (htmlTagsRegex.test(inner)) containsHTMLTags = true;

  expect(containsHTMLTags, {
    message: "summary are not allowed to have html tags.",
  }).toBe(false);
});
