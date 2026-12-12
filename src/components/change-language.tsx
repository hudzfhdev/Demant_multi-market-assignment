"use client";

import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ChangeLanguage() {
  const pathname = usePathname();
  const [_, currentLocale, ...rest] = pathname.split("/");
  return (
    <div className="flex gap-1 items-center ml-4">
      <Link
        href={`/en-MY/${rest.join("/")}`}
        className={cn("text-sm px-1", {
          "ring ring-gray-500 rounded-xs": currentLocale === "en-MY",
        })}
      >
        EN
      </Link>
      <Link
        href={`/ms-MY/${rest.join("/")}`}
        className={cn("text-sm px-1", {
          "ring ring-gray-500 rounded-xs": currentLocale === "ms-MY",
        })}
      >
        BM
      </Link>
      <Link
        href={`/zh-MY/${rest.join("/")}`}
        className={cn("text-sm px-1", {
          "ring ring-gray-500 rounded-xs": currentLocale === "zh-MY",
        })}
      >
        CN
      </Link>
    </div>
  );
}
