export type WishlistItem = {
  id: number;
  name: string;
  price: number;
  image?: string;
};

const KEY = "wishlist";

export const getWishlist = (): WishlistItem[] => {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const saveWishlist = (items: WishlistItem[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("wishlistUpdated"));
};

export const isInWishlist = (id: number) => {
  return getWishlist().some(item => item.id === id);
};

export const toggleWishlist = (item: WishlistItem) => {
  const list = getWishlist();

  if (list.some(p => p.id === item.id)) {
    saveWishlist(list.filter(p => p.id !== item.id));
  } else {
    saveWishlist([...list, item]);
  }
};

export const removeFromWishlist = (id: number) => {
  saveWishlist(getWishlist().filter(p => p.id !== id));
};
