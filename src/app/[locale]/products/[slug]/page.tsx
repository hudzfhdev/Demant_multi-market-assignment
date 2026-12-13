import { BASE_API_URL } from "@/lib/api";
import { ProductDetails } from "@/components/product-details";
import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import { GetProductBySlugResponse } from "@/lib/types";
import { SUPPORTED_LOCALES_SET } from "@/lib/constant";
import { Product, WithContext } from "schema-dts";

export const instant = false;

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string; locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug, locale } = await params;
  if (!SUPPORTED_LOCALES_SET.has(locale)) notFound();

  const { data } = await getProductBySlug({ slug, searchParams: { locale } });
  if (!data) return {};

  return {
    title: data.name,
    description: data.summary,
    alternates: {
      canonical: `http://localhost:3000/${locale}/products/${slug}`,
      languages: {
        "en-MY": [
          {
            url: `http://localhost:3000/en-MY/products/${slug}`,
            title: data.name,
          },
        ],
        "ms-MY": [
          {
            url: `http://localhost:3000/ms-MY/products/${slug}`,
            title: data.name,
          },
        ],
        "zh-MY": [
          {
            url: `http://localhost:3000/zh-MY/products/${slug}`,
            title: data.name,
          },
        ],
      },
    },
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = await params;
  if (!SUPPORTED_LOCALES_SET.has(locale)) notFound();

  const result = await getProductBySlug({ slug, searchParams: { locale } });
  if (!result.data) notFound();

  const JSON_LD: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: result.data.name,
    image: {
      "@type": "ImageObject",
      image: result.data.image.url,
    },
    description: result.data.summary,
    category: result.data.category,
    offers: {
      "@type": "Offer",
      price: result.data.price,
      priceCurrency: result.data.currency,
    },
  };

  return (
    <Fragment>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <Suspense fallback={<div>loading product...</div>}>
        <ProductDetails product={result.data} slug={slug} locale={locale} />
      </Suspense>
    </Fragment>
  );
}

async function getProductBySlug({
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
