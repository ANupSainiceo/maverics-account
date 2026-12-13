import { SHOP } from "../lib/shopify";
import { NAV, ALL, COLUMNS, PROMOS, TRUST } from "../lib/menu";
import Mega from "./mega";

const handle = (path) => path.startsWith("/collections/") ? path.split("/")[2] : undefined;

async function collectionImages() {
  const handles = [...new Set([...ALL, ...COLUMNS.flatMap(([, l]) => l)].map(([, h]) => handle(h)).filter(Boolean))];
  const pairs = await Promise.all(handles.map(async (h) => {
    try {
      const res = await fetch(`${SHOP}/collections/${h}/products.json?limit=1`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(2500) });
      const src = (await res.json()).products?.[0]?.images?.[0]?.src;
      return src ? [h, src] : null;
    } catch {
      return null;
    }
  }));
  return Object.fromEntries(pairs.filter(Boolean));
}

const ICONS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></>,
  bag: <><path d="M6 8h12l1 12H5L6 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[name]}</svg>;
const Caret = () => <svg className="caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>;
const Item = ([text, path]) => <a key={text} href={SHOP + path} data-collection={handle(path)}>{text}</a>;

export default async function StoreHeader() {
  const images = await collectionImages();
  return (
    <>
      <div className="store announce">Handcrafted in Moradabad · <b>Free shipping over ₹1499</b></div>
      <header className="store site-header">
        <div className="s-wrap header-row">
          <details className="burger">
            <summary className="icon-btn" aria-label="Menu"><Icon name="menu" /></summary>
            <div className="mnav">
              <a href={SHOP}>Home</a>
              <details>
                <summary>Shop <Caret /></summary>
                <a href={`${SHOP}/collections`}>All Shop</a>
                {COLUMNS.map(([title, links]) => <div key={title}><span className="mega__head">{title}</span>{links.map(Item)}</div>)}
              </details>
              {NAV.map(Item)}
              <a href="/orders">My Orders</a>
            </div>
          </details>
          <a className="brand" href={SHOP}>Maverics<small>Handcrafted Décor</small></a>
          <div className="header-actions">
            <a className="icon-btn" href={`${SHOP}/search`} aria-label="Search"><Icon name="search" /></a>
            <a className="icon-btn" href="/orders" aria-label="Account"><Icon name="user" /></a>
            <a className="icon-btn" href={`${SHOP}/cart`} aria-label="Cart"><Icon name="bag" /></a>
          </div>
        </div>
        <nav className="nav-bar" aria-label="Store">
          <ul className="nav-list">
            <li><a href={SHOP}>Home</a></li>
            <li className="has-mega">
              <a href={`${SHOP}/collections`} aria-haspopup="true">Shop<Caret /></a>
              <Mega images={images}>
                <div className="s-wrap mega__inner">
                  <div className="mega__columns">
                    <div className="mega__column">
                      <span className="mega__head">All Categories</span>
                      <a href={`${SHOP}/collections`} className="mega__all">View all products</a>
                      {ALL.map(Item)}
                      <div className="mega__bulk"><span>✦</span><div><b>Bulk &amp; Corporate Gifting</b><small>Thoughtful gifts for every occasion</small></div><a href={`${SHOP}/collections/corporate-giftings`}>→</a></div>
                    </div>
                    {COLUMNS.map(([title, links]) => <div className="mega__column" key={title}><span className="mega__head">{title}</span>{links.map(Item)}</div>)}
                  </div>
                  <div className="mega__promos">
                    {PROMOS.map((p) => (
                      <a className="mega__promo" href={SHOP + p.href} key={p.href}>
                        <img src={p.img} alt="" loading="lazy" />
                        <span className="mega__promo-copy"><b>{p.title[0]}<br />{p.title[1]}</b><small>{p.text}</small><em>{p.cta}</em></span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="mega__trust">{TRUST.map(([i, t, s]) => <span key={t}>{i} <b>{t}</b><small>{s}</small></span>)}</div>
              </Mega>
            </li>
            {NAV.map(([t, h]) => <li key={t}><a href={SHOP + h}>{t}</a></li>)}
            <li><a href="/orders">My Orders</a></li>
          </ul>
        </nav>
      </header>
    </>
  );
}
