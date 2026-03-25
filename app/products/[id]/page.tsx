// app/products/[id]/page.tsx
"use client";
import Image from "next/image";
import { PRODUCTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { useCart } from "@/lib/cartContext";
import { useState } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(0);  // 👈 starts at 0
  const [added, setAdded] = useState(false);

  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return <p className="text-center py-20 text-gray-400">Product not found.</p>;

  const handleAddToCart = () => {
    if (quantity === 0) return;   // 👈 block if qty is 0
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuantity(0);             // 👈 reset after adding
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto">

      {/* Product image */}
      <div className="relative w-full h-72 rounded-2xl overflow-hidden mb-8 bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-gray-500 mt-3">{product.desc}</p>
      <p className="text-2xl font-semibold mt-4">Rs {product.price}</p>

      {/* Quantity selector */}
      <div className="flex items-center gap-4 mt-6">
        <span className="text-sm text-gray-500 font-medium">Quantity</span>

        <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-2 py-1">
          {/* Minus button */}
          <button
            onClick={() => setQuantity((q) => Math.max(0, q - 1))}
            className="
              w-8 h-8 rounded-lg
              flex items-center justify-center
              text-gray-600 hover:bg-white hover:text-gray-900
              transition-all font-bold text-lg
              disabled:opacity-30
            "
            disabled={quantity === 0}
          >
            −
          </button>

          {/* Count display */}
          <span className="w-6 text-center font-semibold text-gray-900">
            {quantity}
          </span>

          {/* Plus button */}
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="
              w-8 h-8 rounded-lg
              flex items-center justify-center
              text-gray-600 hover:bg-white hover:text-gray-900
              transition-all font-bold text-lg
            "
          >
            +
          </button>
        </div>

        {/* Subtotal — only shows when qty > 0 */}
        {quantity > 0 && (
          <span className="text-sm text-gray-400">
            = <span className="font-semibold text-gray-900">Rs {product.price * quantity}</span>
          </span>
        )}
      </div>

      {/* Add to Cart button — greyed out when qty is 0 */}
      <Button
        className={`mt-4 w-full transition-colors ${
          added
            ? "bg-green-600 hover:bg-green-600"
            : quantity === 0
            ? "opacity-40 cursor-not-allowed"
            : "bg-gray-900 hover:bg-gray-700"
        }`}
        onClick={handleAddToCart}
        disabled={quantity === 0}
      >
        {added
          ? `✓ Added ${quantity} to cart!`
          : quantity === 0
          ? "Select a quantity"
          : `Add ${quantity} to cart`}
      </Button>

    </div>
  );
}