import { NextResponse } from "next/server";
import type { NextRequest, ProxyConfig } from "next/server";

export default function proxy(request: NextRequest) {
  console.log(request.url);
  return NextResponse.redirect(new URL("/en-MY/products", request.url));
}

export const config: ProxyConfig = {
  matcher: ["/"],
};
