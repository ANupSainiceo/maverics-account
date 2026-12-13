import { NextResponse } from "next/server";

// The store adds ?viewed=handle,handle to its links here. Keep it in a cookie until the customer is signed in.
export function proxy(request) {
  const url = request.nextUrl.clone();
  const viewed = url.searchParams.get("viewed");
  if (viewed === null) return NextResponse.next();
  url.searchParams.delete("viewed");
  const res = NextResponse.redirect(url);
  res.cookies.set("viewed", viewed.slice(0, 3000), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 86400, secure: url.protocol === "https:",
  });
  return res;
}
