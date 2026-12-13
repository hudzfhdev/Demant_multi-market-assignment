import { SUPPORTED_LOCALES } from "@/lib/constant";
import { productsMockData } from "@/mock/products";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const sp = Object.fromEntries(url.searchParams.entries()) as {
    page: string;
    size: string;
    itemPerPage: string;
    locale: string;
    category: string;
  };

  if (!sp.locale)
    return Response.json(
      { data: null, error: { message: "Unsupported locale" } },
      { status: 404 },
    );
  if (!SUPPORTED_LOCALES.includes(sp.locale))
    return Response.json(
      { data: null, error: { message: "Unsupported locale" } },
      { status: 404 },
    );

  let res = productsMockData[sp.locale as keyof typeof productsMockData];
  if (sp.category) {
    res = res.filter((o) => o.category === sp.category);
  }

  const itemPerPage = parseInt(sp.itemPerPage ?? "15");
  const total = res.length;
  const size = parseInt(sp.size ?? "30");
  const page = parseInt(sp.page ?? "1");

  const totalPage = Math.floor(total / itemPerPage);
  const start = (page - 1) * itemPerPage;

  res = res.slice(start, itemPerPage * page);

  const hasNextPage = page < totalPage;
  const hasPrevPage = page > 1;

  const headers = new Headers();
  headers.set(
    "Accept-Language",
    `${sp.locale}, en-MY;q=0.9, ms-MY;q=0.8, zh-MY;q=0.7`,
  );

  return Response.json(
    {
      data: {
        products: res,
        pagination: {
          totalPage,
          page,
          size,
          itemPerPage: parseInt(sp.itemPerPage),
          nextPage: hasNextPage ? page + 1 : null,
          prevPage: hasPrevPage ? page - 1 : null,
          hasNextPage,
          hasPrevPage,
        },
      },
      error: null,
      meta: { total: res.length },
    },
    { headers },
  );
}
