import { redirect } from "next/navigation";
import Shell from "../shell";
import { SHOP } from "../../lib/shopify";
import { getWishlist, saveWishlist, getProduct, showInAdmin } from "../../lib/wishlist";

async function remove(form) {
  "use server";
  const { ownerId, handles } = await getWishlist();
  const error = await saveWishlist(ownerId, handles.filter((h) => h !== String(form.get("handle"))));
  redirect(error ? `/wishlist?error=${encodeURIComponent(error)}` : "/wishlist");
}

const rupees = (paise) => "\u20B9" + (paise / 100).toLocaleString("en-IN");

export default async function Wishlist({ searchParams }) {
  const { added, error } = await searchParams;
  const { ownerId, handles, items } = await getWishlist();
  await showInAdmin(ownerId, "wishlist_items", handles, items);
  const products = await Promise.all(handles.map(getProduct));
  return (
    <Shell active="/wishlist">
      <div className="card panel">
        <div className="title"><h2>My Wishlist ({products.length})</h2></div>
        {added && <p className="delivered">Product added to your wishlist.</p>}
        {error && <p className="err">{error}</p>}
        {!products.length && <p>Your wishlist is empty. <a href={`${SHOP}/collections/all`}>Browse products</a></p>}
        {products.map((p) => (
          <div className="wish" key={p.handle}>
            {p.featured_image ? <img src={p.featured_image} alt="" width="96" height="96" /> : <span className="noimg" />}
            <div>
              {p.missing
                ? <><strong>{p.handle}</strong><span className="muted">Details not available right now</span></>
                : <><a href={`${SHOP}/products/${p.handle}`}><strong>{p.title}</strong></a>
                    <span>{rupees(p.price)}{!p.available && <em className="err"> Sold out</em>}</span></>}
            </div>
            <form action={remove}><input type="hidden" name="handle" value={p.handle} /><button className="btn">Remove</button></form>
          </div>
        ))}
      </div>
    </Shell>
  );
}
