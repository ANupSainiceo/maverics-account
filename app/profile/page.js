import { redirect } from "next/navigation";
import Shell from "../shell";
import { customerQuery } from "../../lib/shopify";
import { PROFILE, UPDATE_PROFILE } from "../../lib/queries";

async function save(form) {
  "use server";
  const input = { firstName: String(form.get("firstName")), lastName: String(form.get("lastName")) };
  const { customerUpdate } = await customerQuery(UPDATE_PROFILE, { input });
  const error = customerUpdate.userErrors[0]?.message;
  redirect(error ? `/profile?edit=1&error=${encodeURIComponent(error)}` : "/profile?saved=1");
}

export default async function Profile({ searchParams }) {
  const { saved, error, edit } = await searchParams;
  const { customer: c } = await customerQuery(PROFILE);
  return (
    <Shell active="/profile">
      <div className="card panel">
        {saved && <p className="delivered">Profile saved.</p>}
        {error && <p className="err">{error}</p>}
        <section>
          <div className="title"><h2>Personal Information</h2>{edit ? <a href="/profile">Cancel</a> : <a href="/profile?edit=1">Edit</a>}</div>
          <form action={save} className="fields">
            <input name="firstName" aria-label="First name" placeholder="First name" defaultValue={c.firstName || ""} readOnly={!edit} />
            <input name="lastName" aria-label="Last name" placeholder="Last name" defaultValue={c.lastName || ""} readOnly={!edit} />
            {edit && <button className="btn solid">Save</button>}
          </form>
        </section>
        <section>
          <div className="title"><h2>Email Address</h2></div>
          <div className="fields"><input aria-label="Email" readOnly value={c.emailAddress?.emailAddress || "Not added"} /></div>
        </section>
        <section>
          <div className="title"><h2>Mobile Number</h2></div>
          <div className="fields"><input aria-label="Mobile number" readOnly value={c.phoneNumber?.phoneNumber || "Not added"} /></div>
        </section>
      </div>
    </Shell>
  );
}
