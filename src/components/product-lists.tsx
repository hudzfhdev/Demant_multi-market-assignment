"use client";

import { Product } from "@/types";
import Image from "next/image";

export function ProductList({ products }: { products: Product[] }) {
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
              <h1 className="text-lg font-semibold">{d.name}</h1>
              <p>{d.summary}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
