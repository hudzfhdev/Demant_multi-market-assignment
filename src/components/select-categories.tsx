"use client";

import { GetProductCategories } from "@/types";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, use, useState } from "react";

export function SelectCategories({
  deferData,
}: {
  deferData: Promise<GetProductCategories>;
}) {
  const navigate = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useParams();
  const res = use(deferData);

  const [value, setValue] = useState(searchParams.get("category") ?? "");

  if (res.error) return null;

  return (
    <Suspense fallback={<div>loading categories...</div>}>
      <div className="flex gap-2 items-center">
        <label htmlFor="select-category">Filter Category:</label>
        <select
          className="border px-2 py-1"
          name="categories"
          id="select-category"
          value={value}
          onChange={(e) => {
            const v = e.target.value;
            setValue(v);
            const sp = new URLSearchParams(searchParams);
            if (v === "nothing") sp.delete("category");
            else sp.set("category", e.target.value);
            sp.set("page", "1");
            navigate.push(`/${locale}/products?${sp.toString()}`);
          }}
        >
          <option key="nothing" value="nothing">
            Select One
          </option>
          {res.data.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
    </Suspense>
  );
}
