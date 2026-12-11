"use client";

import { cn } from "cn";
import { ComponentPropsWithRef } from "react";

export function Chip({
  className,
  children,
  ...props
}: ComponentPropsWithRef<"div">) {
  return (
    <div
      className={cn(
        "font-light text-sm text-cyan-600 ring ring-text-cyan-600 px-2 rounded-md",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
