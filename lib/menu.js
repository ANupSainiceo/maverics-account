// Copy of the store theme's header and footer. Update here if the theme or menu changes.
export const NAV = [["New Arrivals", "/collections/newest-products"], ["Best Sellers", "/collections/best-selling-products"], ["Contact", "/pages/contact"]];

const c = (h) => `/collections/${h}`;
export const ALL = [["New arrivals", c("newest-products")], ["Best sellers", c("best-selling-products")], ["Corporate gifts", c("corporate-giftings")], ["Festive collection", c("newest-products")], ["Custom orders", "/pages/contact"]];
export const COLUMNS = [
  ["Home Décor", [["Heritage Frames", c("maverics-heritage-frames-art-in-brass-glass")], ["Urli Collection", c("urli-collection")], ["Resin Products", c("resin-products")], ["Table Decor", c("cake-stand")], ["Storage & Organisers", c("storage-organizer")]]],
  ["Dining & Serveware", [["Serving Trays", c("serving-trays")], ["Serving Spoon & Fork", c("serving-spoon-fork")], ["Cake Stand", c("cake-stand")], ["Cake Server & Knife", c("cake-server-knife")], ["Jute Basket", c("jute-basket")], ["Glass Cake Stands", c("glass-cake-stands")]]],
  ["Gifting & Occasions", [["Corporate Gifts", c("corporate-giftings")], ["Dawat Collection", c("dawat-collection")], ["Wedding & Celebration", c("cake-server-knife")], ["Gift Baskets", c("jute-basket")]]],
  ["Family & Lifestyle", [["Baby Spoons & Forks", c("baby-spoons-forks")], ["Glass Collection", c("glass-cake-stands")], ["Modern Décor", c("resin-products")], ["Wall Décor", c("maverics-heritage-frames-art-in-brass-glass")]]],
];

const CDN = "https://cdn.shopify.com/s/files/1/0670/6177/6444/files/";
export const PROMOS = [
  { href: "/products/maverics-golden-leaf-tealight-candle-holder-set-of-5", img: `${CDN}maverics-golden-leaf-tealight-candle-holder-set-of-5.jpg?v=1789301973&width=700`, title: ["Handcrafted", "Home Décor"], text: "Bring warmth to every corner.", cta: "SHOP NOW →" },
  { href: "/products/decorative-glass-cloche-dome-with-wooden-base-for-home-decor-display", img: `${CDN}1_871750bf-3a0e-475d-b01d-ae9957cd5df1.png?v=1778579424&width=700`, title: ["Elegant", "Serveware"], text: "Serve beautifully, every day.", cta: "EXPLORE →" },
];

export const TRUST = [["♢", "FREE SHIPPING", "On orders over ₹1499"], ["◇", "SECURE PAYMENT", "100% safe & secure"], ["✦", "HANDCRAFTED IN MORADABAD", "Authentic. Timeless. Premium."], ["♧", "CUSTOMER SUPPORT", "+91 63955 27093"]];

export const FOOTER = [
  ["Shop", [["New Arrivals", c("newest-products")], ["Best Sellers", c("best-selling-products")], ["Serving Trays", c("serving-trays")], ["Corporate Gifting", c("corporate-giftings")], ["All Products", c("all")]]],
  ["Customer Care", [["Contact Us", "/pages/contact"], ["About Us", "/pages/about-us"], ["Our Story", "/pages/our-story"], ["Shipping", "/pages/shipping-policy"], ["Returns & Refunds", "/pages/return-refund-policy"]]],
  ["Policies", [["Privacy Policy", "/policies/privacy-policy"], ["Terms of Service", "/policies/terms-of-service"], ["Refund Policy", "/policies/refund-policy"], ["Shipping Policy", "/policies/shipping-policy"], ["Contact Information", "/policies/contact-information"]]],
];
