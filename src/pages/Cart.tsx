import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { toast } from "sonner";

export default function Cart() {
  useScrollReveal();
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="pt-24 pb-20 min-h-screen bg-warm-gradient flex items-center justify-center">
        <div className="text-center reveal">
          <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
          <h1 className="font-display text-3xl text-foreground">Your cart is empty</h1>
          <p className="text-muted-foreground mt-2">Time to discover something extraordinary.</p>
          <Link
            to="/shop"
            className="inline-block mt-6 px-8 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all"
          >
            Browse Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-24 pb-20 min-h-screen bg-warm-gradient">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="font-display text-4xl text-foreground reveal">Your Cart</h1>

        <div className="mt-10 space-y-6">
          {items.map((item, i) => (
            <div key={item.product.id} className={`flex gap-4 bg-card rounded-lg p-4 shadow-sm reveal reveal-delay-${(i % 3) + 1}`}>
              <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-md object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg text-foreground truncate">{item.product.name}</h3>
                <p className="text-sm text-muted-foreground">${item.product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center hover:bg-muted active:scale-95 transition-all">
                    <Minus size={14} />
                  </button>
                  <span className="text-sm font-medium tabular-nums w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center hover:bg-muted active:scale-95 transition-all">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <button onClick={() => removeItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors active:scale-95">
                  <Trash2 size={16} />
                </button>
                <span className="font-display text-lg text-velvo-gold">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-card rounded-lg p-6 shadow-sm reveal">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground uppercase tracking-widest text-sm">Total</span>
            <span className="font-display text-2xl text-velvo-gold">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            onClick={() => { clearCart(); toast.success("Order placed! (demo)"); }}
            className="w-full mt-6 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all font-semibold"
          >
            Checkout
          </button>
        </div>
      </div>
    </main>
  );
}
