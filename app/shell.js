import { SHOP, customerQuery } from "../lib/shopify";
import { ME } from "../lib/queries";
import { saveViewed } from "../lib/viewed";
import StoreHeader from "./store-header";
import StoreFooter from "./store-footer";

const ICONS = {
  orders: "M3 7l9-4 9 4v10l-9 4-9-4V7zm0 0l9 4 9-4M12 11v10",
  account: "M12 12a4 4 0 100-8 4 4 0 000 8zm-8 8c0-4 3.6-6 8-6s8 2 8 6",
  help: "M12 21a9 9 0 100-18 9 9 0 000 18zm-2.5-11.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01",
  heart: "M12 20s-7-4.5-9.3-9C1 7.5 3 4.5 6.2 4.5c2 0 3.2 1.2 3.8 2.3.6-1.1 1.8-2.3 3.8-2.3 3.2 0 5.2 3 3.5 6.5C19 15.5 12 20 12 20Z",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

export default async function Shell({ active, children }) {
  const { customer } = await customerQuery(ME);
  await saveViewed();
  const name = [customer.firstName, customer.lastName].filter(Boolean).join(" ");
  const item = (href, text) => <a href={href} className={active === href ? "sub on" : "sub"}>{text}</a>;
  return (
    <>
      <StoreHeader />
      <div className="wrap">
        <aside>
          <div className="box hello">
            <span className="avatar">{(name || "M").charAt(0).toUpperCase()}</span>
            <div><span className="muted">Hello,</span><strong>{name || "Customer"}</strong></div>
          </div>
          <nav className="box side" aria-label="Account">
            <a href="/orders" className={active === "/orders" ? "head on" : "head"}><Icon name="orders" />My Orders<span className="arrow">›</span></a>
            <a href="/wishlist" className={active === "/wishlist" ? "head on" : "head"}><Icon name="heart" />My Wishlist<span className="arrow">›</span></a>
            <div className="group">
              <span className="head"><Icon name="account" />Account Settings</span>
              {item("/profile", "Profile Information")}
              {item("/addresses", "Manage Addresses")}
            </div>
            <div className="group">
              <span className="head"><Icon name="help" />Help</span>
              <a className="sub" href={`${SHOP}/policies/refund-policy`}>Returns &amp; Refunds</a>
              <a className="sub" href={`${SHOP}/pages/contact`}>Contact Us</a>
            </div>
            <a className="head" href="/api/auth/logout"><Icon name="logout" />Logout</a>
          </nav>
        </aside>
        <main>{children}</main>
      </div>
      <StoreFooter />
    </>
  );
}
