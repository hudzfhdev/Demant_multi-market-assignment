"use client";

import { BASE_API_URL } from "@/lib/api";
import { APIErrorResponse } from "@/lib/types";
import { cn } from "cn";
import { AstroidIcon, BanIcon, RotateCcwIcon } from "lucide-react";
import { useRef, useState, useTransition } from "react";

export function Summarize({ slug, locale }: { locale: string; slug: string }) {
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
