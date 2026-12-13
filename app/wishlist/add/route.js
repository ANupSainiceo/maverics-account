import { NextResponse } from "next/server";
import { APP_URL, cookieOptions } from "../../../lib/shopify";
import { getWishlist, saveWishlist, isHandle } from "../../../lib/wishlist";

export async function GET(request) {
  const handle = request.nextUrl.searchParams.get("product") || "";
  if (!isHandle(handle)) return NextResponse.redirect(`${APP_URL}/wishlist`);
  if (!request.cookies.get("token")) {
    const res = NextResponse.redirect(`${APP_URL}/api/auth/login`);
    res.cookies.set("pending_wish", handle, cookieOptions(600));
    return res;
  }
  const { ownerId, handles } = await getWishlist();
  const error = await saveWishlist(ownerId, [handle, ...handles.filter((h) => h !== handle)]);
  return NextResponse.redirect(`${APP_URL}/wishlist?${error ? "error=" + encodeURIComponent(error) : "added=1"}`);
}
