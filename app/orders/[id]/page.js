import { notFound } from "next/navigation";
import Shell from "../../shell";
import { customerQuery } from "../../../lib/shopify";
import { ORDER_DETAIL } from "../../../lib/queries";
import { money, date, orderStatus } from "../../../lib/format";

export default async function OrderDetail({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const { order: o } = await customerQuery(ORDER_DETAIL, { id: `gid://shopify/Order/${id}` });
  if (!o) notFound();
  const s = orderStatus(o);
  const shipments = o.fulfillments.nodes.filter((f) => f.status !== "CANCELLED");
  const steps = s.key === "cancelled"
    ? [["Order placed", date(o.processedAt), true], ["Cancelled", date(o.cancelledAt), true]]
    : [
        ["Order placed", date(o.processedAt), true],
        ["Shipped", shipments.length ? date(shipments[0].createdAt) : "Pending", shipments.length > 0],
        ["Out for delivery", "", s.key === "delivered" || shipments.some((f) => f.latestShipmentStatus === "OUT_FOR_DELIVERY")],
        ["Delivered", s.key === "delivered" ? "" : "Pending", s.key === "delivered"],
      ];
  return (
    <Shell active="/orders">
      <a href="/orders">Back to My Orders</a>
      <h1>Order {o.name}</h1>
      {o.lineItems.nodes.map((i, n) => (
        <section className="card order" key={n}>
          {i.image ? <img src={i.image.url} alt={i.image.altText || i.title} /> : <div className="noimg" />}
          <div className="grow"><strong>{i.title}</strong><span className="muted">Qty {i.quantity}{i.price ? ` · ${money(i.price)}` : ""}</span></div>
        </section>
      ))}
      <section className="card">
        <h2>Tracking</h2>
        <ol className="steps">
          {steps.map(([t, d, done]) => <li key={t} className={done ? "done" : ""}><strong>{t}</strong><span className="muted">{d}</span></li>)}
        </ol>
        {shipments.flatMap((f) => f.trackingInformation).map((t, n) => (
          <p key={n}>{t.company || "Courier"}: {t.number} {t.url && <a href={t.url} target="_blank" rel="noreferrer">Track with courier</a>}</p>
        ))}
      </section>
      <section className="card">
        <h2>Total: {money(o.totalPrice)}</h2>
        {o.shippingAddress && <p>{o.shippingAddress.formatted.join(", ")}</p>}
        <a className="btn" href={o.statusPageUrl}>Invoice, returns and help</a>
      </section>
    </Shell>
  );
}
