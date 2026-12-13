import { productsMockData } from "@/mock/products";
import { sleep } from "@/lib/utils";
import { NextRequest, NextResponse } from "next/server";

const encoder = new TextEncoder();

async function* makeIterator<T extends any[]>(
  chunks: T,
  mapChunk: (value: T[number], index: number, array: T) => unknown,
) {
  for (const index in chunks) {
    const chunk = chunks[+index];
    yield mapChunk(chunk, +index, chunks);
    if (+index < chunks.length - 1) await sleep(150);
  }
}

export async function POST(req: NextRequest) {
  const { slug, meta } = await (req.json() as Promise<{
    slug: string;
    meta: { locale: string };
  }>);

  const product = productsMockData[
    meta.locale as keyof typeof productsMockData
  ].find((o) => o.slug === slug);

  if (!product) {
    return NextResponse.json(
      {
        data: null,
        error: { type: "NOT_FOUND", message: "Product does not exist" },
      },
      { status: 404 },
    );
  }

  if (/gagal|fail|失败/i.test(product.name)) {
    return NextResponse.json(
      { data: null, error: { type: "INTERNAL", message: "Fail product" } },
      { status: 500 },
    );
  }

  let iterator: AsyncGenerator;
  if (/en-MY|ms-MY/i.test(meta.locale)) {
    iterator = makeIterator(product.summary.split(" "), (value, index, arr) =>
      encoder.encode(index < arr.length - 1 ? value + " " : value),
    );
  } else if (meta.locale === "zh-MY") {
    iterator = makeIterator(product.summary.split(""), (value) =>
      encoder.encode(value),
    );
  }

  const stream = new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next();
      if (done) controller.close();
      else controller.enqueue(value);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
