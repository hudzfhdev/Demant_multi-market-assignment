import { getProductCategories, getProducts } from "@/api";
import {
  ProductList,
  SimpleProductPagination,
} from "@/components/product-lists";
import { SelectCategories } from "@/components/select-categories";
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
    searchParams: {
      locale,
      page,
      category: sp?.category ?? "",
      itemsPerPage: 15,
      size: 30,
    },
  });
  const categories = getProductCategories({ searchParams: { locale } });

  const { hasNextPage, hasPrevPage, nextPage, prevPage } =
    result.data.pagination;

  if (!result.data.products.length) {
    return <div>No results.</div>;
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <SelectCategories deferData={categories} />
        <code className="text-gray-700">
          {result.data.products.length} results
        </code>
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
