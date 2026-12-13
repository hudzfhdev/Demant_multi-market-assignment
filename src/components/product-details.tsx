"use client";

import { BASE_API_URL } from "@/lib/api";
import { APIErrorResponse, Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { cn } from "cn";
import { ArrowLeft, AstroidIcon, BanIcon, RotateCcwIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { Chip } from "./chip";

export function ProductDetails({ product }: { product: Product }) {
  const { locale, slug } = useParams();

  const {
    price,
    image: { alt, height, url, width },
  } = product;

  return (
    <div className="w-2xl">
      <Link className="flex items-center gap-1.5" href={`/${locale}/products`}>
        <ArrowLeft className="size-4" /> Back to list
      </Link>
      <div
        className="border border-dashed border-gray-600 p-4 rounded-md mt-2"
        itemType="https://schema.org/Product"
      >
        <div className="flex gap-4">
          <Image
            loading="eager"
            src={url}
            alt={alt}
            width={width}
            height={height}
            style={{ width, height }}
            itemProp="image"
          />
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold" itemProp="name">
                {product.name}
              </h1>
              <Chip title={`Category: ${product.category}`} itemProp="category">
                {product.category}
              </Chip>
            </div>
            <code
              className="text-lg text-mauve-500"
              itemScope
              itemType="https://schema.org/Offer"
            >
              <span itemProp="price">{formatPrice(parseFloat(price))}</span>
            </code>
            <Summarize slug={slug as string} locale={locale as string} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Summarize({ slug, locale }: { locale: string; slug: string }) {
  const ref = useRef(new AbortController());

  const [err, setErr] = useState("");
  const [summary, setSummary] = useState("");
  const [streamStatus, setStreamStatus] = useState<
    "idle" | "streaming" | "error" | "error.aborted"
  >("idle");

  const [isPending, startTransition] = useTransition();

  const onPostSummary = () => {
    setSummary("");
    setStreamStatus("streaming");

    startTransition(async () => {
      try {
        ref.current = new AbortController();

        const res = await fetch(`${BASE_API_URL}/summarize`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, meta: { locale } }),
          signal: ref.current.signal,
        });

        if (!res.ok) {
          const errorJson = await (res.json() as Promise<APIErrorResponse>);
          throw new Error(errorJson.error.message);
        }

        const body = res.body;
        if (!body) throw new Error("Streaming not supported");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          setSummary((prev) => prev + chunk);
        }

        setStreamStatus("idle");
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          setErr("Summarization was interrupted.");
          setStreamStatus("error.aborted");
        } else {
          setErr(err instanceof Error ? err.message : "Something went wrong");
          setStreamStatus("error");
        }
      }
    });
  };

  const isStreaming = isPending || streamStatus === "streaming";

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          onClick={onPostSummary}
          disabled={isStreaming}
          className={cn(
            "mt-2 flex text-sm items-center gap-1.5 self-start text-gray-600 ring ring-gray-600 py-1 px-3",
            "hover:bg-gray-200 hover:text-gray-700 active:scale-90 transition-all",
            "disabled:bg-gray-200 disabled:cursor-not-allowed",
          )}
        >
          {streamStatus === "error.aborted" ? (
            <>
              <RotateCcwIcon className="size-3" />
              <span>Try Again</span>
            </>
          ) : (
            <>
              <AstroidIcon
                className={cn("size-3", {
                  "animate-spin": isStreaming,
                })}
              />
              <span>
                {isStreaming ? "Summarizing..." : "Summarize Product"}
              </span>
            </>
          )}
        </button>
        {isStreaming && (
          <button
            onClick={() => {
              ref.current.abort();
            }}
            className={cn(
              "mt-2 flex text-sm items-center gap-1.5 self-start text-red-600 ring ring-red-600 py-1 px-3",
              "hover:bg-red-200 hover:text-red-600 active:scale-90 transition-all",
            )}
          >
            <BanIcon className={"size-3"} />
            Cancel
          </button>
        )}
      </div>
      <div className="w-full mt-1">
        {streamStatus.includes("error") ? (
          <code
            role="alert"
            className="block size-full bg-red-100 ring ring-red-500 text-center text-sm p-2"
          >
            {err}
          </code>
        ) : (
          <p data-testid="summary">{summary}</p>
        )}
      </div>
    </div>
  );
}
