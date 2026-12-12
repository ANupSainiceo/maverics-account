import { randomBytes, createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { discover, CLIENT_ID, REDIRECT_URI, APP_URL, cookieOptions } from "../../../../lib/shopify";

export async function GET() {
  if (!CLIENT_ID) return NextResponse.redirect(`${APP_URL}/?error=config`);
  const { authorization_endpoint } = await discover("openid-configuration");
  const verifier = randomBytes(32).toString("base64url");
  const state = randomBytes(16).toString("base64url");
  const nonce = randomBytes(16).toString("base64url");
  const url = new URL(authorization_endpoint);
  url.search = new URLSearchParams({
    scope: "openid email customer-account-api:full", client_id: CLIENT_ID, response_type: "code",
    redirect_uri: REDIRECT_URI, state, nonce,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"), code_challenge_method: "S256",
  }).toString();
  const res = NextResponse.redirect(url);
  res.cookies.set("verifier", verifier, cookieOptions(600));
  res.cookies.set("state", state, cookieOptions(600));
  res.cookies.set("nonce", nonce, cookieOptions(600));
  return res;
}
