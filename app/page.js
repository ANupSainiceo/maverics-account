import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SHOP } from "../lib/shopify";

export default async function Home({ searchParams }) {
  const { error } = await searchParams;
  if (!error && (await cookies()).get("token")) redirect("/orders");
  return (
    <div className="login">
      <h1>Maverics</h1>
      <p>Login to see your orders, track delivery and manage your addresses.</p>
      {error === "login" && <p className="err">Login failed. Please try again.</p>}
      {error === "config" && <p className="err">Setup incomplete: SHOPIFY_CLIENT_ID is missing.</p>}
      <a className="btn solid" href="/api/auth/login">Login with email</a>
      <a href={SHOP}>Back to store</a>
    </div>
  );
}
