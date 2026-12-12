import { NextResponse } from "next/server";
import { discover, SHOP } from "../../../../lib/shopify";

export async function GET(request) {
  const idToken = request.cookies.get("id_token")?.value;
  let target = `${SHOP}/`;
  if (idToken) {
    const { end_session_endpoint } = await discover("openid-configuration");
    const url = new URL(end_session_endpoint);
    url.searchParams.set("id_token_hint", idToken);
    url.searchParams.set("post_logout_redirect_uri", `${SHOP}/`);
    target = url.toString();
  }
  const res = NextResponse.redirect(target);
  res.cookies.delete("token");
  res.cookies.delete("id_token");
  return res;
}
