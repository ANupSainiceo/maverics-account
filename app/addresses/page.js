import { redirect } from "next/navigation";
import Shell from "../shell";
import { customerQuery } from "../../lib/shopify";
import { ADDRESSES, ADD_ADDRESS, DELETE_ADDRESS, DEFAULT_ADDRESS } from "../../lib/queries";

function done(result) {
  const error = result.userErrors[0]?.message;
  redirect(error ? `/addresses?error=${encodeURIComponent(error)}` : "/addresses");
}

async function add(form) {
  "use server";
  const address = { territoryCode: "IN" };
  for (const k of ["firstName", "lastName", "address1", "address2", "city", "zoneCode", "zip", "phoneNumber"]) {
    const v = String(form.get(k) || "").trim();
    if (v) address[k] = v;
  }
  const d = await customerQuery(ADD_ADDRESS, { address, defaultAddress: form.get("default") === "on" });
  done(d.customerAddressCreate);
}
async function remove(form) {
  "use server";
  const d = await customerQuery(DELETE_ADDRESS, { addressId: String(form.get("id")) });
  done(d.customerAddressDelete);
}
async function makeDefault(form) {
  "use server";
  const d = await customerQuery(DEFAULT_ADDRESS, { addressId: String(form.get("id")) });
  done(d.customerAddressUpdate);
}

const STATES = "AN:Andaman and Nicobar,AP:Andhra Pradesh,AR:Arunachal Pradesh,AS:Assam,BR:Bihar,CH:Chandigarh,CG:Chhattisgarh,DN:Dadra and Nagar Haveli,DD:Daman and Diu,DL:Delhi,GA:Goa,GJ:Gujarat,HR:Haryana,HP:Himachal Pradesh,JK:Jammu and Kashmir,JH:Jharkhand,KA:Karnataka,KL:Kerala,LA:Ladakh,LD:Lakshadweep,MP:Madhya Pradesh,MH:Maharashtra,MN:Manipur,ML:Meghalaya,MZ:Mizoram,NL:Nagaland,OR:Odisha,PY:Puducherry,PB:Punjab,RJ:Rajasthan,SK:Sikkim,TN:Tamil Nadu,TS:Telangana,TR:Tripura,UP:Uttar Pradesh,UK:Uttarakhand,WB:West Bengal"
  .split(",").map((s) => s.split(":"));

export default async function Addresses({ searchParams }) {
  const { error } = await searchParams;
  const { customer } = await customerQuery(ADDRESSES);
  return (
    <Shell active="/addresses">
      <h1>Saved Addresses</h1>
      {error && <div className="card err">{error}</div>}
      {customer.addresses.nodes.map((a) => (
        <div className="card" key={a.id}>
          {a.id === customer.defaultAddress?.id && <strong>Default</strong>}
          <p>{a.formatted.join(", ")}</p>
          <div className="row">
            <form action={makeDefault}><input type="hidden" name="id" value={a.id} /><button className="btn">Make default</button></form>
            <form action={remove}><input type="hidden" name="id" value={a.id} /><button className="btn">Delete</button></form>
          </div>
        </div>
      ))}
      <form action={add} className="card form">
        <h2>Add new address</h2>
        <label>First name<input name="firstName" required /></label>
        <label>Last name<input name="lastName" required /></label>
        <label>Address<input name="address1" required /></label>
        <label>Area / landmark<input name="address2" /></label>
        <label>City<input name="city" required /></label>
        <label>State<select name="zoneCode" required defaultValue="UP">{STATES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
        <label>PIN code<input name="zip" required pattern="[0-9]{6}" inputMode="numeric" /></label>
        <label>Phone with +91<input name="phoneNumber" placeholder="+919876543210" /></label>
        <label className="check"><input type="checkbox" name="default" /> Make default</label>
        <button className="btn solid">Save address</button>
      </form>
    </Shell>
  );
}
