"use client";

// Like the store: hovering a category changes the first promo picture.
export default function Mega({ images, children }) {
  const swap = (e) => {
    const link = e.target.closest?.("a[data-collection]");
    const src = link && images[link.dataset.collection];
    const img = e.currentTarget.querySelector(".mega__promo img");
    if (src && img) img.src = src;
  };
  return <div className="mega" onMouseOver={swap}>{children}</div>;
}
