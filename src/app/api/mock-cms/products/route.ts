import { ALLOWED_LOCALES } from "@/constant";
import { productsMockData } from "@/mock/products";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const sp = Object.fromEntries(url.searchParams.entries()) as {
    page: string;
    limit: string;
    locale: string;
  };
  if (!sp.locale)
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  if (!ALLOWED_LOCALES.includes(sp.locale))
    return Response.json(
      { data: null, error: { message: "Unsupported language" } },
      { status: 404 },
    );
  let res = productsMockData;
  return Response.json({
    data: productsMockData,
    error: null,
    meta: { total: res.length },
  });
}
