import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

export default function Shop() {
  useScrollReveal();
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <main className="pt-24 pb-20 bg-warm-gradient min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center reveal">
          <h1 className="font-display text-4xl md:text-5xl text-foreground">The Collection</h1>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">Hand-crafted indulgences for every occasion.</p>
        </div>

        <div className="flex justify-center gap-3 mt-10 flex-wrap reveal reveal-delay-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 text-xs uppercase tracking-widest rounded-sm font-body transition-all duration-200 active:scale-[0.97] ${
                active === c
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filtered.map((p, i) => (
            <div key={p.id} className={`reveal reveal-delay-${(i % 3) + 1}`}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
