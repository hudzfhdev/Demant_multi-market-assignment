import { getProductBySlug } from "@/lib/api";
import { ProductDetails } from "@/components/product-details";
import { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export const instant = false;

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string; locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug, locale } = await params;
  const { data } = await getProductBySlug({ slug, searchParams: { locale } });
  if (!data) return {};
  return {
    title: data.name,
    description: data.summary,
    // alternates: {
    //   canonical: ``,
    //   languages: [{zh}]
    // }
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = await params;
  const result = await getProductBySlug({ slug, searchParams: { locale } });
  if (!result.data) notFound();
  return (
    <Suspense fallback={<div>loading product...</div>}>
      <ProductDetails product={result.data} />
    </Suspense>
  );
}
