// components/Navbar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cartContext";

const NAV_LINKS = [
  { href: "/",         label: "Home" },
  { href: "/products", label: "Products" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* ── Brand ── */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="
            w-7 h-7 bg-gray-900 rounded-lg
            flex items-center justify-center
            text-white text-xs font-bold
            group-hover:bg-gray-700 transition-colors
          ">
            M
          </span>
          <span className="font-semibold text-gray-900 tracking-tight">
            MyStore
          </span>
        </Link>

        {/* ── Nav links ── */}
        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-gray-100 text-gray-900"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }
                `}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* ── Cart button ── */}
        <Link
          href="/cart"
          className="
            relative flex items-center gap-2
            bg-gray-900 hover:bg-gray-700
            text-white text-sm font-medium
            px-4 py-2 rounded-lg
            transition-colors
          "
        >
          <ShoppingBag size={15} />
          <span>Cart</span>

          {/* Live count badge — only shows when cart has items */}
          {totalCount > 0 && (
            <span className="
              absolute -top-2 -right-2
              w-5 h-5
              bg-white text-gray-900
              text-[10px] font-bold
              rounded-full border border-gray-200
              flex items-center justify-center
            ">
              {totalCount > 9 ? "9+" : totalCount}
            </span>
          )}
        </Link>

      </nav>
    </header>
  );
}