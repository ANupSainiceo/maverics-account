import { SHOP } from "../lib/shopify";

export default function Shell({ active, children }) {
  const links = [["My Orders", "/orders"], ["Profile", "/profile"], ["Saved Addresses", "/addresses"]];
  return (
    <>
      <header><a className="logo" href={SHOP}>Maverics</a><a href={SHOP}>Continue shopping</a></header>
      <div className="wrap">
        <nav aria-label="Account">
          {links.map(([t, h]) => <a key={h} href={h} className={active === h ? "on" : ""}>{t}</a>)}
          <a href="/api/auth/logout">Logout</a>
        </nav>
        <main>{children}</main>
      </div>
    </>
  );
}
