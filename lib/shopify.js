import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const domain = process.env.SHOPIFY_STORE_DOMAIN || "maverics.in";
export const SHOP = domain.startsWith("http") ? domain : `https://${domain}`;
export const APP_URL = (process.env.APP_URL || "https://maverics-account.vercel.app").replace(/\/$/, "");
export const REDIRECT_URI = `${APP_URL}/api/auth/callback`;
export const CLIENT_ID = process.env.SHOPIFY_CLIENT_ID || "";
const SECRET = process.env.SHOPIFY_CLIENT_SECRET;
const UA = "maverics-account";

export const cookieOptions = (maxAge) => ({
  httpOnly: true, sameSite: "lax", path: "/", maxAge,
  secure: APP_URL.startsWith("https"),
});

export async function discover(name) {
  const res = await fetch(`${SHOP}/.well-known/${name}`, {
    headers: { "User-Agent": UA }, next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Shopify discovery failed (${res.status})`);
  return res.json();
}

export async function exchangeCode(code, verifier) {
  const { token_endpoint } = await discover("openid-configuration");
  const headers = { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": UA, Origin: APP_URL };
  if (SECRET) headers.Authorization = "Basic " + Buffer.from(`${CLIENT_ID}:${SECRET}`).toString("base64");
  const res = await fetch(token_endpoint, {
    method: "POST", headers, cache: "no-store",
    body: new URLSearchParams({
      grant_type: "authorization_code", client_id: CLIENT_ID,
      redirect_uri: REDIRECT_URI, code, code_verifier: verifier,
    }),
  });
  if (!res.ok) throw new Error(`Token exchange failed (${res.status}): ${await res.text()}`);
  return res.json();
}

export async function customerQuery(query, variables) {
  const token = (await cookies()).get("token")?.value;
  if (!token) redirect("/");
  const { graphql_api } = await discover("customer-account-api");
  const res = await fetch(graphql_api, {
    method: "POST", cache: "no-store",
    headers: { "Content-Type": "application/json", Authorization: token, "User-Agent": UA, Origin: APP_URL },
    body: JSON.stringify({ query, variables }),
  });
  if (res.status === 401) redirect("/api/auth/login");
  if (!res.ok) throw new Error(`Shopify API error (${res.status})`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors.map((e) => e.message).join(", "));
  return json.data;
}
