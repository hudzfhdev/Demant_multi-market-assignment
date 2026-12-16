import { BASE_API_URL } from "@/lib/api";
import {
  ProductList,
  SimpleProductPagination,
} from "@/components/product-lists";
import { SelectCategories } from "@/components/select-categories";
import { SUPPORTED_LOCALES_SET } from "@/lib/constant";
import { GetProductCategories, GetProductsResponse } from "@/lib/types";
import { Instant } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoaderCircleIcon } from "lucide-react";

export const instant: Instant = false;

export default async function Page(props: PageProps<"/[locale]/products">) {
  const { locale } = await props.params;

  if (!SUPPORTED_LOCALES_SET.has(locale)) {
    notFound();
  }

  const sp = await props.searchParams;
  const page = (sp?.page ?? "1") as string;
  const result = await getProducts({
    searchParams: {
      locale,
      page,
      category: sp?.category ?? "",
      itemsPerPage: 15,
      size: 30,
    },
  });
  const deferCategories = getProductCategories({ searchParams: { locale } });

  const { hasNextPage, hasPrevPage, nextPage, prevPage } =
    result.data.pagination;

  if (!result.data.products.length) {
    return <div>No results.</div>;
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <Suspense
          fallback={
            <div className="flex items-center gap-1.5">
              <span>Load categories...</span>
              <LoaderCircleIcon className="animate-spin size-5" />
            </div>
          }
        >
          <SelectCategories deferData={deferCategories} />
        </Suspense>
        <div className="flex items-center gap-1" aria-live="polite">
          <code className="text-gray-700 text-sm">Page {page}</code>
          <hr className="rotate-90 w-4 text-gray-400" aria-hidden="true" />
          <code className="text-gray-700 text-sm">
            {result.data.products.length} Results
          </code>
        </div>
      </div>
      <Suspense fallback={<div>load products...</div>}>
        <ProductList products={result.data.products} />
      </Suspense>
      <SimpleProductPagination
        hasNextPage={hasNextPage}
        hasPrevPage={hasPrevPage}
        prevPage={prevPage}
        nextPage={nextPage}
        locale={locale}
        currentPage={page}
      />
    </div>
  );
}

export async function getProducts({
  searchParams,
}: {
  searchParams: Record<string, any>;
}): Promise<GetProductsResponse> {
  "use cache";
  cacheLife({ revalidate: 10800 /* 3 hours */ });
  const sp = new URLSearchParams(searchParams);
  const res = await fetch(`${BASE_API_URL}/mock-cms/products?${sp.toString()}`);
  if (!res.ok) {
    throw new Error(res.status + ": " + "something went wrong on the server.");
  }
  return await res.json();
}

export async function getProductCategories({
  searchParams = {},
}: {
  searchParams?: object;
}): Promise<GetProductCategories> {
  "use cache";
  cacheLife({ revalidate: 10800 /* 3 hours */ });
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
