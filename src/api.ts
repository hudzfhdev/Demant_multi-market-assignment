import { GetProductBySlugResponse, GetProductsResponse } from "./types";

export const BASE_API_URL = `http://localhost:3000/api`;

export async function getProducts({
  searchParams,
}: {
  searchParams: object;
}): Promise<GetProductsResponse> {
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
