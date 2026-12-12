import { redirect } from "next/navigation";
import Shell from "../shell";
import { customerQuery } from "../../lib/shopify";
import { PROFILE, UPDATE_PROFILE } from "../../lib/queries";

async function save(form) {
  "use server";
  const input = { firstName: String(form.get("firstName")), lastName: String(form.get("lastName")) };
  const { customerUpdate } = await customerQuery(UPDATE_PROFILE, { input });
  const error = customerUpdate.userErrors[0]?.message;
  redirect(error ? `/profile?error=${encodeURIComponent(error)}` : "/profile?saved=1");
}

export default async function Profile({ searchParams }) {
  const { saved, error } = await searchParams;
  const { customer: c } = await customerQuery(PROFILE);
  return (
    <Shell active="/profile">
      <h1>Profile</h1>
      {saved && <div className="card">Profile saved.</div>}
      {error && <div className="card err">{error}</div>}
      <form action={save} className="card form">
        <label>First name<input name="firstName" defaultValue={c.firstName || ""} /></label>
        <label>Last name<input name="lastName" defaultValue={c.lastName || ""} /></label>
        <p className="muted">Email: {c.emailAddress?.emailAddress || "Not added"}</p>
        <p className="muted">Phone: {c.phoneNumber?.phoneNumber || "Not added"}</p>
        <button className="btn solid">Save</button>
      </form>
    </Shell>
  );
}
