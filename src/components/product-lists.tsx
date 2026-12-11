"use client";

import { Product } from "@/types";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Chip } from "./chip";
import { formatPrice } from "@/utils";

export function ProductList({ products }: { products: Product[] }) {
  const path = usePathname();
  return (
    <div className="grid grid-cols-[repeat(3,300px)] grid-flow-row gap-3">
      {products.map((d) => {
        return (
          <div className="h-87 ring ring-gray-300" key={d.id}>
            <Image
              className="m-auto py-4"
              src={d.image.url}
              alt={d.image.alt}
              height={d.image.height}
              width={d.image.width}
              loading="eager"
            />
            <div className="p-4 flex flex-col border-dashed border-t border-t-gray-400">
              <div className="flex gap-2 items-center">
                <h1 className="text-lg font-semibold">{d.name}</h1>
                <Link
                  className="ml-auto hover:text-gray-400 transition-colors"
                  href={`${path}/${d.slug}`}
                >
                  <EyeIcon className="size-5" />
                </Link>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <code className="text-gray-500">
                  {formatPrice(parseFloat(d.price))}
                </code>
                <Chip>{d.category}</Chip>
              </div>
              {/* <p className="mt-3 pt-2 border-dashed border-t">{d.summary}</p> */}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SimpleProductPagination({
  currentPage,
  hasNextPage,
  hasPrevPage,
  nextPage,
  prevPage,
  locale,
}: {
  locale: string;
  prevPage: number | null;
  hasPrevPage: boolean;
  nextPage: number | null;
  hasNextPage: boolean;
  currentPage: string | number;
}) {
  const readonlySP = useSearchParams();
  const sp = new URLSearchParams(readonlySP);
  if (hasPrevPage && prevPage != null) sp.set("page", prevPage.toString());
  if (hasNextPage && nextPage != null) sp.set("page", nextPage.toString());
  return (
    <div className="flex gap-2 justify-center">
      {hasPrevPage && prevPage != null ? (
        <Link href={`/${locale}/products?${sp.toString()}`}>Prev</Link>
      ) : (
        <button disabled className="text-gray-400">
          Prev
        </button>
      )}
      <input
        className="w-8 text-center rounded ring ring-gray-300"
        disabled
        name="current_page"
        value={currentPage}
      />
      {hasNextPage && nextPage != null ? (
        <Link href={`/${locale}/products?${sp.toString()}`}>Next</Link>
      ) : (
        <button disabled className="text-gray-400">
          Next
        </button>
      )}
    </div>
  );
}
