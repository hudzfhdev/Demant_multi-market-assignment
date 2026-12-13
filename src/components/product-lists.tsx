"use client";

import { Product } from "@/lib/types";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Chip } from "./chip";
import { formatPrice } from "@/lib/utils";
import { cn } from "cn";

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
            <div className="p-4 flex flex-col justify-center border-dashed border-t border-t-gray-400">
              <div className="flex items-center">
                <Link
                  className="text-lg font-semibold hover:text-gray-400 transition-colors"
                  href={`${path}/${d.slug}`}
                >
                  <h1 className="">{d.name}</h1>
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
  console.log({ currentPage });
  const readonlySP = useSearchParams();

  const setLinkWithPage = (page: number) => {
    const sp = new URLSearchParams(readonlySP);
    sp.set("page", page.toString());
    return `/${locale}/products?${sp.toString()}`;
  };

  return (
    <nav className="flex justify-center" aria-labelledby="pagination">
      <h2 className="sr-only" id="pagination">
        Pagination
      </h2>

      <ul className="flex gap-2">
        <li>
          <Link
            className={cn(
              "px-2 py-1 text-center rounded ring ring-gray-300 hover:bg-gray-200",
              { "bg-gray-300": currentPage === "1" },
            )}
            href={setLinkWithPage(1)}
            aria-disabled={
              currentPage !== "1" ? (hasPrevPage ? "false" : "true") : "false"
            }
            aria-current={currentPage === "1" ? "page" : false}
          >
            1
          </Link>
        </li>
        <li>
          <Link
            href={setLinkWithPage(2)}
            aria-disabled={
              currentPage !== "2" ? (hasNextPage ? "false" : "true") : "false"
            }
            className={cn(
              "px-2 py-1 text-center rounded ring ring-gray-300 hover:bg-gray-200 aria-disabled:cursor-not-allowed aria-disabled:pointer-events-none",
              { "bg-gray-300": currentPage === "2" },
            )}
            aria-current={currentPage === "2" ? "page" : false}
          >
            2
          </Link>
        </li>
      </ul>
    </nav>
  );
}
