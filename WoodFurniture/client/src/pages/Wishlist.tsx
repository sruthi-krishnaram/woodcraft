import Layout from "../components/Layout";
import { Button } from "../components/ui/button";
import { Link } from "wouter";
import { Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { addToCart } from "../utils/cart";

import {
  getWishlist,
  removeFromWishlist,
  WishlistItem,
} from "../utils/wishlist";

export default function Wishlist() {
  const [items, setItems] = useState<WishlistItem[]>([]);

  useEffect(() => {
    setItems(getWishlist());
  }, []);

  const handleRemove = (id: number) => {
    removeFromWishlist(id);
    setItems(getWishlist());
  };

  const moveToCart = (item: WishlistItem) => {
  addToCart(
    {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    },
    1
  );

  removeFromWishlist(item.id);
  setItems(getWishlist());
};

  return (
    <Layout>
      <div className="container mx-auto px-4 md:px-6 py-16">
        <h1 className="font-serif text-4xl mb-10">Your Wishlist</h1>

        {items.length === 0 ? (
          <p className="text-muted-foreground">
            Your wishlist is empty.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map(item => (
              <div
                key={item.id}
                className="border rounded-xl bg-white overflow-hidden hover:shadow-lg transition"
              >
                {/* Image */}
                <div className="h-56 w-full bg-gray-100 flex items-center justify-center">
                     {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-sm text-gray-400">
                          No image
                        </div>
                      )}


                </div>

                <div className="p-4">
                  <h2 className="font-medium text-lg mb-1">
                    {item.name}
                  </h2>

                  <p className="text-muted-foreground mb-4">
                    ₹{item.price.toFixed(2)}
                  </p>

                  <div className="flex gap-3">
                    <Link href={`/products/${item.id}`} className="flex-1">
                      <Button className="w-full gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        View
                      </Button>
                    </Link>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleRemove(item.id)}
                   >
                     <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                    </Button>

                    <Button onClick={() => moveToCart(item)} className="flex-1">
                      Move to Cart
                    </Button>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
