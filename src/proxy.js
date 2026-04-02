import { NextResponse } from "next/server";
import { auth } from "./auth";
export async function proxy(request) {
  const session = await auth();
  console.log("in the proxy :", session);
  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }
}
export const config = {
  matcher: ["/products/:path*"],
};
