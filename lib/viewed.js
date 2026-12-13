import { cookies } from "next/headers";
import { customerQuery } from "./shopify";
import { VIEWED, SET_WISHLIST as SET_METAFIELDS } from "./queries";
import { isHandle, showInAdmin } from "./wishlist";

export async function saveViewed() {
  const list = ((await cookies()).get("viewed")?.value || "").split(",").filter(isHandle);
  if (!list.length) return;
  try {
    const { customer } = await customerQuery(VIEWED);
    const old = customer.metafield?.value || "[]";
    const value = JSON.stringify([...new Set([...list, ...JSON.parse(old)])].slice(0, 20));
    if (value !== old) {
      await customerQuery(SET_METAFIELDS, {
        metafields: [{ ownerId: customer.id, namespace: "custom", key: "recently_viewed", type: "list.single_line_text_field", value }],
      });
    }
    await showInAdmin(customer.id, "viewed_items", JSON.parse(value), customer.items?.value);
  } catch (e) {
    console.error("recently viewed not saved", e.message);
  }
}
