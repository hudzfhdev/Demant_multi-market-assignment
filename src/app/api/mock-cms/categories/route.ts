import { productsMockData } from "@/mock/products";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  req: NextRequest,
  ctx: RouteContext<"/api/mock-cms/categories">,
) => {
  const searchparams = Object.fromEntries(
    new URL(req.url).searchParams.entries(),
  ) as { locale: string };
  if (!searchparams.locale) {
    return NextResponse.json(
      {
        data: null,
        error: {
          type: "BAD_REQUEST",
          message: "Must provide locale in search params",
        },
      },
      { status: 400 },
    );
  }
  const categories = new Set<string>();
  for (const { category } of productsMockData[
    searchparams.locale as keyof typeof productsMockData
  ]) {
    if (categories.has(category)) continue;
    categories.add(category);
  }

  const headers = new Headers();
  headers.set(
    "Accept-Language",
    `${searchparams.locale}, en-MY;q=0.9, ms-MY;q=0.8, zh-MY;q=0.7`,
  );

  return NextResponse.json(
    { data: Array.from(categories), error: null },
    { headers: headers },
  );
};
