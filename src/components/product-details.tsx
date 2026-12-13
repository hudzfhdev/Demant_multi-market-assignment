import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Chip } from "./chip";
import { Summarize } from "./product-summarize";

export function ProductDetails({
  product,
  slug,
  locale,
}: {
  slug: string;
  locale: string;
  product: Product;
}) {
  const {
    price,
    image: { alt, height, url, width },
  } = product;

  return (
    <div className="w-2xl">
      <Link className="flex items-center gap-1.5" href={`/${locale}/products`}>
        <ArrowLeft className="size-4" /> Back to list
      </Link>
      <div className="border border-dashed border-gray-600 p-4 rounded-md mt-2">
        <div className="flex gap-4">
          <Image
            loading="eager"
            src={url}
            alt={alt}
            width={width}
            height={height}
            style={{ width, height }}
          />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold">{product.name}</h1>
              <Chip title={`Category: ${product.category}`}>
                {product.category}
              </Chip>
            </div>
            <code className="text-lg text-mauve-500">
              <span>{formatPrice(parseFloat(price))}</span>
            </code>
            <Summarize slug={slug as string} locale={locale as string} />
          </div>
        </div>
      </div>
    </div>
  );
}
