// app/cart/page.tsx
"use client";
import { useCart } from "@/lib/cartContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartPage() {
  const { items, addItem, removeItem, updateQuantity } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4">Your cart is empty.</p>
        <Button asChild variant="outline">
          <Link href="/products">Browse products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4"
          >
            {/* Product info */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{item.name}</p>
              <p className="text-sm text-gray-400">${item.price} each</p>
            </div>

            {/* Quantity controls */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-2 py-1">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity === 1}
                className="
                  w-7 h-7 rounded-lg flex items-center justify-center
                  text-gray-600 hover:bg-white hover:text-gray-900
                  transition-all font-bold text-base disabled:opacity-30
                "
              >
                −
              </button>
              <span className="w-5 text-center text-sm font-semibold text-gray-900">
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="
                  w-7 h-7 rounded-lg flex items-center justify-center
                  text-gray-600 hover:bg-white hover:text-gray-900
                  transition-all font-bold text-base
                "
              >
                +
              </button>
            </div>

            {/* Item subtotal */}
            <p className="font-semibold text-gray-900 w-14 text-right">
              ${item.price * item.quantity}
            </p>

            {/* Remove button */}
            <button
              onClick={() => removeItem(item.id)}
              className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
            >
              ✕
            </button>
          </div>
        ))}

        {/* Order summary */}
        <div className="bg-gray-50 rounded-2xl p-4 mt-2 space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>${total}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Shipping</span>
            <span className="text-green-600 font-medium">Free</span>
          </div>
          <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>

        <Button className="w-full bg-gray-900 hover:bg-gray-700 text-white mt-2">
          Proceed to Checkout
        </Button>

        <Button asChild variant="outline" className="w-full">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    </div>
  );
}