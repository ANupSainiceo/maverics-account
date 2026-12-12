export const money = (m) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: m.currencyCode }).format(Number(m.amount));
export const date = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export function orderStatus(o) {
  if (o.cancelledAt) return { key: "cancelled", label: "Cancelled", note: `Cancelled on ${date(o.cancelledAt)}` };
  const all = o.fulfillments.nodes.filter((f) => f.status !== "CANCELLED");
  if (all.length && all.every((f) => f.latestShipmentStatus === "DELIVERED"))
    return { key: "delivered", label: "Delivered", note: "Your order has been delivered" };
  if (all.length) {
    const eta = all.find((f) => f.estimatedDeliveryAt)?.estimatedDeliveryAt;
    return { key: "shipped", label: "Shipped", note: eta ? `Expected by ${date(eta)}` : "Your order is on the way" };
  }
  return { key: "processing", label: "Processing", note: `Ordered on ${date(o.processedAt)}` };
}

export const buyAgainUrl = (shop, o) => {
  const items = o.lineItems.nodes.filter((i) => i.variantId)
    .map((i) => `${i.variantId.split("/").pop()}:${i.quantity}`).join(",");
  return items ? `${shop}/cart/${items}` : shop;
};
