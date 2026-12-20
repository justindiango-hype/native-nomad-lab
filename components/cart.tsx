"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { copy } from "@/content/copy";
import { categories, findProduct, formatAED, numLocale, shopItems, shopUi, type Category, type ShopItem } from "@/content/shop";
import type { Locale } from "@/lib/i18n";
import { withBase } from "@/lib/base";

// A working cart for the demo: items live in this browser (localStorage) until checkout exists.
type Lines = Record<string, number>;
const KEY = "nnl-cart";
const EVENT = "nnl:cart-change";
const EMPTY: Lines = {};
let cache: { raw: string | null; lines: Lines } = { raw: null, lines: EMPTY };

function read(): Lines {
  const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
  if (raw === cache.raw) return cache.lines;
  let lines: Lines = EMPTY;
  try {
    const parsed = raw ? JSON.parse(raw) : {};
    if (parsed && typeof parsed === "object") lines = parsed as Lines;
  } catch {}
  cache = { raw, lines };
  return lines;
}
function write(lines: Lines) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(fn: () => void) {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
}
const useCart = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function addToCart(id: string) {
  const lines = { ...read() };
  lines[id] = Math.min(99, (lines[id] ?? 0) + 1);
  write(lines);
}
function setQty(id: string, qty: number) {
  const lines = { ...read() };
  if (qty <= 0) delete lines[id];
  else lines[id] = Math.min(99, qty);
  write(lines);
}

export function CartButton({ lang, onOpen }: { lang: Locale; onOpen?: () => void }) {
  const t = copy[lang].cart;
  const lines = useCart();
  const count = Object.values(lines).reduce((a, b) => a + b, 0);
  return (
    <button
      type="button"
      className="cart-btn"
      aria-haspopup="dialog"
      onClick={() => {
        onOpen?.();
        window.dispatchEvent(new Event("nnl:cart"));
      }}
    >
      {t.label} <span className="cart-count">({count.toLocaleString(numLocale(lang))})</span>
    </button>
  );
}

export function AddToCart({ lang, id }: { lang: Locale; id: string }) {
  const t = copy[lang].cart;
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [added]);
  return (
    <button
      type="button"
      className="btn btn--sm add-to-cart"
      onClick={() => {
        addToCart(id);
        setAdded(true);
      }}
    >
      <span aria-live="polite">{added ? t.added : t.add}</span>
    </button>
  );
}

export function CartDrawer({ lang }: { lang: Locale }) {
  const t = copy[lang].cart;
  const ref = useRef<HTMLDialogElement>(null);
  const lines = useCart();
  const rows = Object.entries(lines)
    .map(([id, qty]) => ({ p: findProduct(lang, id), qty }))
    .filter((r): r is { p: NonNullable<ReturnType<typeof findProduct>>; qty: number } => Boolean(r.p));
  const total = rows.reduce((a, r) => a + r.p.price * r.qty, 0);

  useEffect(() => {
    const open = () => {
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };
    window.addEventListener("nnl:cart", open);
    return () => window.removeEventListener("nnl:cart", open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="cart"
      aria-labelledby="cart-title"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="cart-panel">
        <div className="cart-top">
          <h2 id="cart-title">{t.title}</h2>
          <button type="button" className="cart-close" onClick={close}>
            {t.close}
          </button>
        </div>
        {rows.length ? (
          <ul className="cart-items">
            {rows.map(({ p, qty }) => (
              <li key={p.id} className="cart-item">
                <div>
                  <p className="cart-name">{p.name}</p>
                  <p className="cart-detail">{p.detail}</p>
                  <div className="cart-qty" role="group" aria-label={`${t.qty}: ${p.name}`}>
                    <button type="button" onClick={() => setQty(p.id, qty - 1)} aria-label={t.less}>
                      −
                    </button>
                    <span aria-live="polite">{qty.toLocaleString(numLocale(lang))}</span>
                    <button type="button" onClick={() => setQty(p.id, qty + 1)} aria-label={t.more}>
                      +
                    </button>
                    <button type="button" className="cart-remove" onClick={() => setQty(p.id, 0)}>
                      {t.remove}
                    </button>
                  </div>
                </div>
                <p className="cart-price">{formatAED(lang, p.price * qty)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="cart-empty">
            <p>{t.empty}</p>
            <a className="link" href={withBase(`/${lang}/shop/`)} onClick={close}>
              {t.browse}
            </a>
          </div>
        )}
        <div className="cart-foot">
          <p className="cart-total">
            <span>{t.subtotal}</span>
            <span>{formatAED(lang, total)}</span>
          </p>
          <p className="cart-note">{t.vat}</p>
          {rows.length ? (
            <a className="btn cart-checkout" href={withBase(`/${lang}/checkout/`)}>
              {t.checkout}
            </a>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

// Brief p.9, Online store: categories and search, then one card per product with its size options,
// stock, and the odour, origin and natural-or-synthetic fields. With JavaScript off every product shows.
export function ProductGrid({ lang }: { lang: Locale }) {
  const t = shopUi[lang];
  const cats = categories[lang];
  const items = shopItems(lang);
  const [cat, setCat] = useState<"all" | Category>("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase(lang);
  const shown = items.filter(
    (it) =>
      (cat === "all" || it.category === cat) &&
      (!q || [it.name, it.kind, it.odour ?? "", it.origin ?? ""].some((f) => f.toLocaleLowerCase(lang).includes(q))),
  );
  return (
    <div className="shop">
      <div className="shop-tools">
        <div className="shop-cats" role="group" aria-label={cats.all}>
          {(Object.keys(cats) as ("all" | Category)[]).map((k) => (
            <button key={k} type="button" className="shop-cat" aria-pressed={cat === k} onClick={() => setCat(k)}>
              {cats[k]}
            </button>
          ))}
        </div>
        <input
          className="shop-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
        />
      </div>
      {shown.length ? (
        <ul className="product-grid">
          {shown.map((it) => (
            <ProductCard key={it.key} lang={lang} item={it} />
          ))}
        </ul>
      ) : (
        <p className="shop-none" role="status">
          {t.none}
        </p>
      )}
    </div>
  );
}

function ProductCard({ lang, item }: { lang: Locale; item: ShopItem }) {
  const t = shopUi[lang];
  const [pick, setPick] = useState(0);
  const v = item.variants[pick];
  return (
    <li className="product-card">
      <figure className="product-pic">
        <img src={withBase(item.img)} alt={item.alt} width={1080} height={1350} loading="lazy" decoding="async" />
      </figure>
      <p className="product-kind">
        <span className="upcoming-dot" aria-hidden="true" />
        {item.kind}
      </p>
      <h2 className="product-name">{item.name}</h2>
      {item.odour || item.origin ? (
        <dl className="product-facts">
          {item.odour ? (
            <div>
              <dt>{t.odour}</dt>
              <dd>{item.odour}</dd>
            </div>
          ) : null}
          {item.origin ? (
            <div>
              <dt>{t.origin}</dt>
              <dd>{item.origin}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      <div className="product-foot">
        {item.variants.length > 1 ? (
          <div className="product-sizes" role="group" aria-label={`${t.size}: ${item.name}`}>
            {item.variants.map((x, i) => (
              <button key={x.id} type="button" className="product-size" aria-pressed={pick === i} onClick={() => setPick(i)}>
                {x.size}
              </button>
            ))}
          </div>
        ) : (
          <p className="product-detail">{v.size}</p>
        )}
        <p className="product-price">
          <span>{formatAED(lang, v.price)}</span>
          <span className="product-stock">{t.inStock}</span>
        </p>
        <AddToCart lang={lang} id={v.id} />
      </div>
    </li>
  );
}

// Checkout page for the demo: the order summary from the cart, with payment arriving in Phase 2
export function CheckoutSample({ lang }: { lang: Locale }) {
  const t = copy[lang].cart;
  const lines = useCart();
  const rows = Object.entries(lines)
    .map(([id, qty]) => ({ p: findProduct(lang, id), qty }))
    .filter((r): r is { p: NonNullable<ReturnType<typeof findProduct>>; qty: number } => Boolean(r.p));
  const total = rows.reduce((a, r) => a + r.p.price * r.qty, 0);
  if (!rows.length)
    return (
      <div className="cart-empty checkout-empty">
        <p>{t.empty}</p>
        <a className="link" href={withBase(`/${lang}/shop/`)}>
          {t.browse}
        </a>
      </div>
    );
  return (
    <div className="checkout">
      <ul className="cart-items">
        {rows.map(({ p, qty }) => (
          <li key={p.id} className="cart-item">
            <div>
              <p className="cart-name">{p.name}</p>
              <p className="cart-detail">
                {p.detail} · {t.qty} {qty.toLocaleString(numLocale(lang))}
              </p>
            </div>
            <p className="cart-price">{formatAED(lang, p.price * qty)}</p>
          </li>
        ))}
      </ul>
      <div className="cart-foot">
        <p className="cart-total">
          <span>{t.subtotal}</span>
          <span>{formatAED(lang, total)}</span>
        </p>
        <p className="cart-note">{t.vat}</p>
        <button type="button" className="btn cart-checkout" disabled aria-describedby="pay-later">
          {t.pay}
        </button>
        <p className="cart-note checkout-later" id="pay-later">{t.payLater}</p>
      </div>
    </div>
  );
}
