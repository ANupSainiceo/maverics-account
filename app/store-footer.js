import { SHOP } from "../lib/shopify";
import { FOOTER } from "../lib/menu";

export default function StoreFooter() {
  return (
    <footer className="store footer">
      <div className="footer__inner">
        <div className="footer__brand"><h2>MAVERICS</h2><p>HOME DÉCOR</p><span>Handcrafted in Moradabad, India</span></div>
        {FOOTER.map(([title, links]) => (
          <div className="footer__col" key={title}>
            <h3>{title}</h3>
            {links.map(([t, h]) => <a key={t} href={SHOP + h}>{t}</a>)}
          </div>
        ))}
        <div className="footer__col">
          <h3>Contact</h3>
          <a href="tel:+916395527093">+91 63955 27093</a>
          <a href="tel:+919267637364">+91 92676 37364</a>
          <a href="mailto:support@maverics.in">support@maverics.in</a>
        </div>
      </div>
      <div className="footer__bottom"><span>© {new Date().getFullYear()} Maverics. All rights reserved.</span><span>Handcrafted in Moradabad, India</span></div>
    </footer>
  );
}
