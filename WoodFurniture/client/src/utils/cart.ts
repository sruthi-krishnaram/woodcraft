export type CartItem = {
  id: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

const CART_KEY = "cart";

export const getCart = (): CartItem[] => {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
};

export const saveCart = (cart: CartItem[]) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
};

export const addToCart = (item: Omit<CartItem, "quantity">, qty = 1) => {
  const cart = getCart();
  const existing = cart.find(p => p.id === item.id);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ ...item, quantity: qty });
  }

  saveCart(cart);
};

export const removeFromCart = (id: number) => {
  const updated = getCart().filter(p => p.id !== id);
  saveCart(updated);
};

export const updateQuantity = (id: number, qty: number) => {
  const cart = getCart().map(item =>
    item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
  );
  saveCart(cart);
};

export const clearCart = () => {
  saveCart([]);
};
