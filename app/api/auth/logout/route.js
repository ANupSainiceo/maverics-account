import { NextResponse } from "next/server";
import { discover, APP_URL } from "../../../../lib/shopify";

export async function GET(request) {
  const idToken = request.cookies.get("id_token")?.value;
  let target = `${APP_URL}/`;
  if (idToken) {
    const { end_session_endpoint } = await discover("openid-configuration");
    const url = new URL(end_session_endpoint);
    url.searchParams.set("id_token_hint", idToken);
    url.searchParams.set("post_logout_redirect_uri", `${APP_URL}/`);
    target = url.toString();
  }
  const res = NextResponse.redirect(target);
  res.cookies.delete("token");
  res.cookies.delete("id_token");
  return res;
}
