// client/src/utils/store.ts

export type CartItem = {
  id: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

const CART_KEY = "woodcraft_cart";
const WISHLIST_KEY = "woodcraft_wishlist";

/* ---------------- CART ---------------- */

export function getCart(): CartItem[] {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

export function addToCart(item: CartItem) {
  const cart = getCart();
  const existing = cart.find(p => p.id === item.id);

  if (existing) {
    existing.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function removeFromCart(id: number) {
  const cart = getCart().filter(item => item.id !== id);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* ---------------- WISHLIST ---------------- */

export function getWishlist(): number[] {
  return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
}

export function toggleWishlist(id: number): boolean {
  const wishlist = getWishlist();
  const exists = wishlist.includes(id);

  const updated = exists
    ? wishlist.filter(pid => pid !== id)
    : [...wishlist, id];

  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
  return !exists;
}

export function isInWishlist(id: number): boolean {
  return getWishlist().includes(id);
}
