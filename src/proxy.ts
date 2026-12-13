import { NextResponse } from "next/server";
import type { NextRequest, ProxyConfig } from "next/server";
import { styleText } from "node:util";
import { SUPPORTED_LOCALES } from "./lib/constant";

export default function proxy(request: NextRequest) {
  const { pathname, href } = request.nextUrl;
  console.log(
    [
      styleText(["blueBright"], "Running proxy request on this url"),
      styleText("greenBright", `[${href}]`),
    ].join(" "),
  );

  const pathnameHasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );

  if (!pathnameHasLocale) {
    if (pathname === "/") {
      return NextResponse.redirect(
        `http://localhost:3000/${navigator.language}/products`,
      );
    }
  }
}

export const config: ProxyConfig = {
  matcher: ["/((?!api|favicon.ico|_next/static|_next/image|.*\\.png$).*)"],
};
