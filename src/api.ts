import {
  GetProductBySlugResponse,
  GetProductCategories,
  GetProductsResponse,
} from "./types";

export const BASE_API_URL = `http://localhost:3000/api`;

export async function getProducts({
  searchParams,
}: {
  searchParams: object;
}): Promise<GetProductsResponse> {
  console.log(Object.fromEntries(Object.entries(searchParams)));
  const sp = new URLSearchParams(
    Object.fromEntries(Object.entries(searchParams)),
  );
  const res = await fetch(`${BASE_API_URL}/mock-cms/products?${sp.toString()}`);
  if (!res.ok) {
    throw new Error("something went wrong on the server.");
  }
  return await res.json();
}

export async function getProductBySlug({
  slug,
  searchParams = {},
}: {
  slug: string;
  searchParams?: object;
}): Promise<GetProductBySlugResponse> {
  const sp = new URLSearchParams(
    Object.fromEntries(Object.entries(searchParams)),
  );
  const res = await fetch(
    `${BASE_API_URL}/mock-cms/products/${slug}?${sp.toString()}`,
  );
  if (!res.ok) {
    throw new Error("something went wrong on the server.");
  }
  return await res.json();
}

export async function getProductCategories({
  searchParams = {},
}: {
  searchParams?: object;
}): Promise<GetProductCategories> {
  const sp = new URLSearchParams(
    Object.fromEntries(Object.entries(searchParams)),
  );
  const res = await fetch(
    `${BASE_API_URL}/mock-cms/categories?${sp.toString()}`,
  );
  if (!res.ok) {
    throw new Error(res.status + ": " + "something went wrong on the server.");
  }
  return await res.json();
}
