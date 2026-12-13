import { SHOP, customerQuery } from "./shopify";
import { WISHLIST, SET_WISHLIST, CLEAR_WISHLIST } from "./queries";

export const isHandle = (h) => /^[\p{L}\p{N}_-]{1,255}$/u.test(h);

export async function getWishlist() {
  const { customer } = await customerQuery(WISHLIST);
  let handles = [];
  try { handles = JSON.parse(customer.metafield?.value || "[]"); } catch {}
  return { ownerId: customer.id, handles: handles.filter(isHandle), items: customer.items?.value };
}

// A second copy as product references, so Shopify admin shows each product's photo, name and link.
// It is only for admin: a failure here must not break the customer's page.
export async function showInAdmin(ownerId, key, handles, current) {
  try {
    const products = await Promise.all(handles.map(getProduct));
    const ids = products.filter((p) => p.id).map((p) => `gid://shopify/Product/${p.id}`);
    const value = JSON.stringify(ids);
    if (value === (current || "[]")) return;
    const field = { ownerId, namespace: "custom", key };
    const d = ids.length
      ? await customerQuery(SET_WISHLIST, { metafields: [{ ...field, type: "list.product_reference", value }] })
      : await customerQuery(CLEAR_WISHLIST, { metafields: [field] });
    const error = (d.metafieldsSet || d.metafieldsDelete).userErrors[0]?.message;
    if (error) console.error(key, error);
  } catch (e) {
    console.error(key, e.message);
  }
}

export async function saveWishlist(ownerId, handles) {
  const key = { ownerId, namespace: "custom", key: "wishlist" };
  if (!handles.length) {
    const d = await customerQuery(CLEAR_WISHLIST, { metafields: [key] });
    return d.metafieldsDelete.userErrors[0]?.message;
  }
  const d = await customerQuery(SET_WISHLIST, {
    metafields: [{ ...key, type: "list.single_line_text_field", value: JSON.stringify(handles.slice(0, 100)) }],
  });
  return d.metafieldsSet.userErrors[0]?.message;
}

// Public storefront data. A deleted or hidden product returns 404 and is skipped.
export async function getProduct(handle) {
  try {
    const res = await fetch(`${SHOP}/products/${encodeURIComponent(handle)}.js`, {
      headers: { "User-Agent": "maverics-account" }, next: { revalidate: 300 }, signal: AbortSignal.timeout(5000),
    });
    return res.ok ? { ...(await res.json()), handle } : { handle, missing: true };
  } catch {
    return { handle, missing: true };
  }
}
