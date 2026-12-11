"use client";

import { Product } from "@/types";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function ProductList({ products }: { products: Product[] }) {
  const path = usePathname();

  return (
    <div className="grid grid-cols-[repeat(3,300px)] grid-flow-row gap-3">
      {products.map((d) => {
        return (
          <div className="h-96 ring ring-gray-300 grid" key={d.id}>
            <Image
              className="m-auto"
              src={d.image.url}
              alt={d.image.alt}
              height={d.image.height}
              width={d.image.width}
              loading="eager"
            />
            <div className="p-4 space-y-2">
              <div className="flex justify-between">
                <h1 className="text-lg font-semibold">{d.name}</h1>
                <Link href={`${path}/${d.slug}`}>
                  <EyeIcon />
                </Link>
              </div>
              <p>{d.summary}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
