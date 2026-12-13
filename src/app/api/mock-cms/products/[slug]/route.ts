import { SUPPORTED_LOCALES } from "@/lib/constant";
import { productsMockData } from "@/mock/products";
import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/api/mock-cms/products/[slug]">,
) {
  const params = await ctx.params;
  const url = new URL(req.url);
  const locale = url.searchParams.get("locale");
  if (!locale)
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  if (!SUPPORTED_LOCALES.includes(locale))
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  const product = productsMockData[
    locale as keyof typeof productsMockData
  ].find((d) => d.slug === params.slug);
  if (!product) {
    return Response.json({
      data: null,
      error: "cannot find product",
    });
  }

  const headers = new Headers();
  headers.set(
    "Accept-Language",
    `${locale}, en-MY;q=0.9, ms-MY;q=0.8, zh-MY;q=0.7`,
  );

  return Response.json(
    {
      data: product,
      error: null,
    },
    { headers },
  );
}
