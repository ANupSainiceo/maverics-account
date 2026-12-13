import { NextResponse } from "next/server";
import { exchangeCode, APP_URL, cookieOptions } from "../../../../lib/shopify";

export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const state = request.cookies.get("state")?.value;
  const verifier = request.cookies.get("verifier")?.value;
  const fail = () => NextResponse.redirect(`${APP_URL}/?error=login`);
  if (!code || !state || !verifier || params.get("state") !== state) return fail();
  try {
    const t = await exchangeCode(code, verifier);
    const claims = JSON.parse(Buffer.from(t.id_token.split(".")[1], "base64url").toString());
    if (claims.nonce !== request.cookies.get("nonce")?.value) return fail();
    const wish = request.cookies.get("pending_wish")?.value;
    const res = NextResponse.redirect(wish ? `${APP_URL}/wishlist/add?product=${encodeURIComponent(wish)}` : `${APP_URL}/orders`);
    res.cookies.set("token", t.access_token, cookieOptions(t.expires_in));
    res.cookies.set("id_token", t.id_token, cookieOptions(60 * 60 * 24 * 30));
    for (const c of ["verifier", "state", "nonce", "pending_wish"]) res.cookies.delete(c);
    return res;
  } catch (e) {
    console.error(e);
    return fail();
  }
}
