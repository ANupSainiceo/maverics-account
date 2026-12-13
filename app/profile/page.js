import { redirect } from "next/navigation";
import Shell from "../shell";
import { customerQuery } from "../../lib/shopify";
import { PROFILE, UPDATE_PROFILE, UPDATE_PHONE, SET_WISHLIST as SET_METAFIELDS } from "../../lib/queries";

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
  const { metafieldsSet } = await customerQuery(SET_METAFIELDS, {
    metafields: [{ ownerId: customer.id, namespace: "custom", key: "mobile", type: "single_line_text_field", value: phone }],
  });
  let error = metafieldsSet.userErrors[0]?.message;
  // Keep the courier's number on the default address in step, when there is one.
  if (!error && customer.defaultAddress) {
    const d = await customerQuery(UPDATE_PHONE, { addressId: customer.defaultAddress.id, address: { phoneNumber: phone } });
    error = d.customerAddressUpdate.userErrors[0]?.message;
  }
  redirect(error ? `/profile?phone=1&error=${encodeURIComponent(error)}` : "/profile?saved=1");
}

export default async function Profile({ searchParams }) {
  const { saved, error, edit, phone } = await searchParams;
  const { customer: c } = await customerQuery(PROFILE);
  const mobile = c.metafield?.value || c.defaultAddress?.phoneNumber || c.phoneNumber?.phoneNumber || "";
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
          <div className="title"><h2>Email Address</h2><a href={EMAIL_URL} target="_blank" rel="noopener">Change</a></div>
          <div className="fields"><input aria-label="Email" readOnly value={c.emailAddress?.emailAddress || "Not added"} /></div>
          <p className="hint">Change opens Shopify&apos;s secure page in a new tab. Enter the new email there and confirm the code sent to it, then refresh this page.</p>
        </section>
        <section>
          <div className="title">
            <h2>Mobile Number</h2>
            {phone ? <a href="/profile">Cancel</a> : <a href="/profile?phone=1">{mobile ? "Edit" : "Add"}</a>}
          </div>
          <form action={savePhone} className="fields">
            <input name="phone" type="tel" inputMode="tel" aria-label="Mobile number" placeholder="10-digit mobile number" key={phone ? "edit" : "view"} defaultValue={mobile || (phone ? "" : "Not added")} readOnly={!phone} required />
            {phone && <button className="btn solid">Save</button>}
          </form>
          <p className="hint">We use this number to contact you about your orders.</p>
        </section>
      </div>
    </Shell>
  );
}
