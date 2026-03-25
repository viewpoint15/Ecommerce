// app/page.tsx
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold mb-4">Welcome to MyStore</h1>
        <p className="text-gray-500 mb-6">Quality tech accessories for your workspace.</p>
        <Button asChild className="bg-blue-900 hover:bg-blue-700 text-white">
          <Link href="/products">Shop Now</Link>
        </Button>
      </section>

      {/* Featured products */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}