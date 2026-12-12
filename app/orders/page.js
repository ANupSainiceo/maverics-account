import Shell from "../shell";
import { customerQuery, SHOP } from "../../lib/shopify";
import { ORDERS } from "../../lib/queries";
import { money, orderStatus, buyAgainUrl } from "../../lib/format";

const FILTERS = [["all", "All"], ["processing", "Processing"], ["shipped", "Shipped"], ["delivered", "Delivered"], ["cancelled", "Cancelled"]];

export default async function Orders({ searchParams }) {
  const { q = "", status = "all" } = await searchParams;
  const { customer } = await customerQuery(ORDERS);
  const needle = String(q).trim().toLowerCase();
  const orders = customer.orders.nodes.filter((o) => {
    const text = [o.name, ...o.lineItems.nodes.map((i) => i.title)].join(" ").toLowerCase();
    return (status === "all" || orderStatus(o).key === status) && text.includes(needle);
  });
  return (
    <Shell active="/orders">
      <h1>My Orders</h1>
      <form className="row">
        <input type="hidden" name="status" value={status} />
        <input name="q" defaultValue={q} placeholder="Search your orders" aria-label="Search orders" />
        <button className="btn solid">Search</button>
      </form>
      <div className="row chips">
        {FILTERS.map(([k, t]) => (
          <a key={k} className={status === k ? "chip on" : "chip"} href={`/orders?status=${k}&q=${encodeURIComponent(q)}`}>{t}</a>
        ))}
      </div>
      {!orders.length && <div className="card">No orders found.</div>}
      {orders.map((o) => {
        const s = orderStatus(o);
        const [first, ...rest] = o.lineItems.nodes;
        const href = `/orders/${o.id.split("/").pop().split("?")[0]}`;
        return (
          <article className="card order" key={o.id}>
            {first?.image ? <img src={first.image.url} alt={first.image.altText || first.title} /> : <div className="noimg" />}
            <div className="grow">
              <strong>{first?.title}{rest.length ? ` + ${rest.length} more` : ""}</strong>
              <span className="muted">Order {o.name} · {money(o.totalPrice)}</span>
            </div>
            <div className="grow">
              <strong className={s.key}>{s.label}</strong>
              <span className="muted">{s.note}</span>
            </div>
            <div className="row">
              <a className="btn" href={href}>View details</a>
              <a className="btn" href={buyAgainUrl(SHOP, o)}>Buy again</a>
            </div>
          </article>
        );
      })}
    </Shell>
  );
}
