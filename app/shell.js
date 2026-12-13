import { SHOP, customerQuery } from "../lib/shopify";
import { ME } from "../lib/queries";
import { SHOP_GROUPS, LINKS } from "../lib/menu";

const ICONS = {
  orders: "M3 7l9-4 9 4v10l-9 4-9-4V7zm0 0l9 4 9-4M12 11v10",
  account: "M12 12a4 4 0 100-8 4 4 0 000 8zm-8 8c0-4 3.6-6 8-6s8 2 8 6",
  help: "M12 21a9 9 0 100-18 9 9 0 000 18zm-2.5-11.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name]} /></svg>
);

export default async function Shell({ active, children }) {
  const { customer } = await customerQuery(ME);
  const name = [customer.firstName, customer.lastName].filter(Boolean).join(" ");
  const item = (href, text) => <a href={href} className={active === href ? "sub on" : "sub"}>{text}</a>;
  return (
    <>
      <div className="announce">Handcrafted in Moradabad · Free shipping over ₹1499</div>
      <header>
        <a className="logo" href={SHOP}>Maverics</a>
        <form className="search" action={`${SHOP}/search`}>
          <input name="q" type="search" placeholder="Search for products" aria-label="Search products" />
          <button className="btn solid">Search</button>
        </form>
        <a href="/orders">My Account</a>
        <a href={`${SHOP}/cart`}>Cart</a>
      </header>
      <nav className="menu" aria-label="Store">
        <a href={SHOP}>Home</a>
        <details>
          <summary>Shop ▾</summary>
          <div className="mega">
            {SHOP_GROUPS.map(([title, links]) => (
              <div key={title}>
                <strong>{title}</strong>
                {links.map(([t, h]) => <a key={t} href={SHOP + h}>{t}</a>)}
              </div>
            ))}
          </div>
        </details>
        {LINKS.map(([t, h]) => <a key={t} href={SHOP + h}>{t}</a>)}
      </nav>
      <div className="wrap">
        <aside>
          <div className="box hello">
            <span className="avatar">{(name || "M").charAt(0).toUpperCase()}</span>
            <div><span className="muted">Hello,</span><strong>{name || "Customer"}</strong></div>
          </div>
          <nav className="box side" aria-label="Account">
            <a href="/orders" className={active === "/orders" ? "head on" : "head"}><Icon name="orders" />My Orders<span className="arrow">›</span></a>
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
    </>
  );
}
