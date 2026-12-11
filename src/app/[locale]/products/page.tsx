import { getProducts } from "@/api";
import { ProductList } from "@/components/product-lists";
import { ALLOWED_LOCALES } from "@/constant";
import { Instant } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const instant: Instant = false;

export default async function Page(props: PageProps<"/[locale]/products">) {
  const { locale } = await props.params;

  if (!ALLOWED_LOCALES.includes(locale)) {
    notFound();
  }

  const sp = await props.searchParams;
  const page = (sp?.page ?? "1") as string;
  const result = await getProducts({
    searchParams: { locale, page, itemsPerPage: 15, size: 30 },
  });

  const { hasNextPage, hasPrevPage, nextPage, prevPage } =
    result.data.pagination;

  if (!result.data.products.length) {
    return <div>No results.</div>;
  }

  return (
    <>
      <Suspense fallback={<div>load products...</div>}>
        <ProductList products={result.data.products} />
      </Suspense>
      <div className="flex gap-2">
        {hasPrevPage && prevPage != null ? (
          <Link
            href={`/${locale}/products?${new URLSearchParams({ page: prevPage.toString() })}`}
          >
            Prev
          </Link>
        ) : (
          <button disabled className="text-gray-400">
            Prev
          </button>
        )}
        <input
          className="w-8 text-center rounded ring ring-gray-300"
          disabled
          value={page}
        />
        {hasNextPage && nextPage != null ? (
          <Link
            href={`/${locale}/products?${new URLSearchParams(Object.fromEntries(Object.entries({ page: nextPage.toString() })))}`}
          >
            Next
          </Link>
        ) : (
          <button disabled className="text-gray-400">
            Next
          </button>
        )}
      </div>
    </>
  );
}
