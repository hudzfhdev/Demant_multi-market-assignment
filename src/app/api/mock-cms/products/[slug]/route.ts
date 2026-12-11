import { ALLOWED_LOCALES } from "@/constant";
import { productsMockData } from "@/mock/products";
import { NextRequest } from "next/server";

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/api/mock-cms/products/[slug]">,
) {
  const params = await ctx.params;
  const url = new URL(req.url);
  const sp = url.searchParams.get("locale");
  if (!sp)
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  if (!ALLOWED_LOCALES.includes(sp))
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  const product = productsMockData.find((d) => d.slug === params.slug);
  if (!product) {
    return Response.json({
      data: null,
      error: "cannot find product",
    });
  }
  return Response.json({
    data: product,
    error: null,
  });
}
