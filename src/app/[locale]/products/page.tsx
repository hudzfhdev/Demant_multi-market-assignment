import { ProductList } from "@/components/product-lists";
import { ALLOWED_LOCALES } from "@/constant";
import { Product } from "@/types";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const instant = false;

export default async function Page(props: PageProps<"/[locale]/products">) {
  const { locale } = await props.params;
  if (!ALLOWED_LOCALES.includes(locale)) {
    notFound();
  }
  const sp = await props.searchParams;
  const page = (sp?.page ?? "1") as string;
  const products = await fetchProducts({
    searchParams: { locale, page, limit: 15 },
  });
  return (
    <div className="grid lg:place-items-center p-4">
      <Suspense fallback={<div>load products...</div>}>
        <ProductList products={products.data} />
      </Suspense>
      <div className="mt-4 flex gap-2">
        <button>{`<`} Prev</button>
        <input
          className="w-8 text-center rounded ring ring-gray-300"
          disabled
          value={page}
        />
        <Link
          href={`/${locale}/products?${new URLSearchParams(Object.fromEntries(Object.entries({ page: (parseInt(page) + 1).toString() })))}`}
        >
          Next {`>`}
        </Link>
      </div>
    </div>
  );
}

async function fetchProducts({
  searchParams,
}: {
  searchParams: object;
}): Promise<{ data: Product[]; error: null }> {
  const sp = new URLSearchParams(
    Object.fromEntries(Object.entries(searchParams)),
  );
  const res = await fetch(
    `http://localhost:3000/api/mock-cms/products?${sp.toString()}`,
  );
  if (!res.ok) {
    throw new Error("something went wrong on the server.");
  }
  return await res.json();
}
