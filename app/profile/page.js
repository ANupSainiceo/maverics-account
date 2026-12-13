import { redirect } from "next/navigation";
import Shell from "../shell";
import { customerQuery } from "../../lib/shopify";
import { PROFILE, UPDATE_PROFILE, UPDATE_PHONE } from "../../lib/queries";

const EMAIL_URL = "https://shopify.com/67061776444/account/profile";

async function save(form) {
  "use server";
  const input = { firstName: String(form.get("firstName")), lastName: String(form.get("lastName")) };
  const { customerUpdate } = await customerQuery(UPDATE_PROFILE, { input });
  const error = customerUpdate.userErrors[0]?.message;
  redirect(error ? `/profile?edit=1&error=${encodeURIComponent(error)}` : "/profile?saved=1");
}

async function savePhone(form) {
  "use server";
  let phone = String(form.get("phone")).replace(/[\s-]/g, "");
  if (/^[6-9]\d{9}$/.test(phone)) phone = "+91" + phone;
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) redirect(`/profile?phone=1&error=${encodeURIComponent("Enter a valid 10-digit mobile number.")}`);
  const { customer } = await customerQuery(PROFILE);
  if (!customer.defaultAddress) redirect("/addresses");
  const d = await customerQuery(UPDATE_PHONE, { addressId: customer.defaultAddress.id, address: { phoneNumber: phone } });
  const error = d.customerAddressUpdate.userErrors[0]?.message;
  redirect(error ? `/profile?phone=1&error=${encodeURIComponent(error)}` : "/profile?saved=1");
}

export default async function Profile({ searchParams }) {
  const { saved, error, edit, phone } = await searchParams;
  const { customer: c } = await customerQuery(PROFILE);
  const mobile = c.defaultAddress?.phoneNumber || c.phoneNumber?.phoneNumber || "";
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
          <div className="title"><h2>Email Address</h2><a href={EMAIL_URL}>Change</a></div>
          <div className="fields"><input aria-label="Email" readOnly value={c.emailAddress?.emailAddress || "Not added"} /></div>
          <p className="hint">Email change opens Shopify&apos;s secure page. A code is sent to the new email to confirm it.</p>
        </section>
        <section>
          <div className="title">
            <h2>Mobile Number</h2>
            {!c.defaultAddress ? <a href="/addresses">Add address</a> : phone ? <a href="/profile">Cancel</a> : <a href="/profile?phone=1">Edit</a>}
          </div>
          <form action={savePhone} className="fields">
            <input name="phone" type="tel" inputMode="tel" aria-label="Mobile number" placeholder="10-digit mobile number" key={phone ? "edit" : "view"} defaultValue={mobile || (phone ? "" : "Not added")} readOnly={!phone} required />
            {phone && <button className="btn solid">Save</button>}
          </form>
          <p className="hint">This is the delivery number on your default address.</p>
        </section>
      </div>
    </Shell>
  );
}
