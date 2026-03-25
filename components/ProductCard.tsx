// components/ProductCard.tsx
"use client";
import Link from "next/link";
import Image from "next/image";   // 👈 import this
import { Product } from "@/lib/data";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="
        bg-white border border-gray-100 rounded-2xl p-4
        transition-all duration-200
        hover:border-gray-300 hover:shadow-md
      ">

        {/* Image area */}
        <div className="relative rounded-xl h-48 mb-4 overflow-hidden bg-gray-50">

          <Image
            src={product.image}
            alt={product.name}
            fill                          // fills the parent div
            className="object-cover
              group-hover:scale-105
              transition-transform duration-300"
          />

          {/* Status badge */}
          <span className="
            absolute top-3 right-3 z-10
            bg-white/90 text-gray-700
            text-xs font-medium px-2.5 py-1 rounded-full
          ">
            In stock
          </span>
        </div>

        {/* Card body */}
        <div className="space-y-1 mb-4">
          <h3 className="font-semibold text-gray-900 text-sm leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
            {product.desc}
          </p>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">Rs {product.price}</span>
            {/* <span className="text-xs text-gray-400 ml-1">Ind</span> */}
          </div>
          <span className="
            w-8 h-8 flex items-center justify-center
            bg-gray-900 text-white text-sm rounded-full
            opacity-0 group-hover:opacity-100
            translate-x-1 group-hover:translate-x-0
            transition-all duration-200
          ">→</span>
        </div>

      </div>
    </Link>
  );
}