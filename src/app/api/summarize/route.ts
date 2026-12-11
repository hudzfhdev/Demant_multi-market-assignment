import { productsMockData } from "@/mock/products";
import { sleep } from "@/utils";
import { NextRequest, NextResponse } from "next/server";

const encoder = new TextEncoder();

async function* makeIterator(text: string) {
  const chunks = text.split(" ");
  for (const index in chunks) {
    const chunk = chunks[+index];
    if (+index < chunks.length - 1) {
      yield encoder.encode(chunk + " ");
    } else {
      yield encoder.encode(chunk);
    }
    if (+index < chunks.length - 1) await sleep(150);
  }
}

export async function POST(
  req: NextRequest,
  ctx: RouteContext<"/api/summarize">,
) {
  const { slug } = await (req.json() as Promise<{ slug: string }>);
  const product = productsMockData.find((o) => o.slug === slug);
  if (!product) {
    return NextResponse.json(
      {
        data: null,
        error: { type: "NOT_FOUND", message: "Product does not exist" },
      },
      { status: 404 },
    );
  }
  // for en locale
  if (product.name.includes("Fail")) {
    return NextResponse.json(
      { data: null, error: { type: "INTERNAL", message: "Fail product" } },
      { status: 500 },
    );
  }

  const iterator = makeIterator(product.summary);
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
