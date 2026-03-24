import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";

interface Props {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className = "" }: Props) {
  const { addItem } = useCart();

  return (
    <div className={`group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 gold-border hover:border-velvo-gold/40 ${className}`}>
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-velvo-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[10px] uppercase tracking-widest font-bold rounded-sm bg-velvo-gold text-velvo-dark shadow-md">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => addItem(product)}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-velvo-gold text-velvo-dark flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 active:scale-95 shadow-lg hover:brightness-110"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={16} />
        </button>
      </div>
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-velvo-purple-light mb-1">{product.category}</p>
        <h3 className="font-display text-lg text-foreground">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-display text-lg text-velvo-gold">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground">{product.weight}</span>
        </div>
      </div>
    </div>
  );
}
