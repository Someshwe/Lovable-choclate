import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import { products } from "@/data/products";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Package, Users, TrendingUp, DollarSign } from "lucide-react";

export default function Admin() {
  useScrollReveal();
  const { isAdmin, user } = useAuth();

  if (!isAdmin) return <Navigate to="/login" replace />;

  const stats = [
    { label: "Products", value: products.length, icon: Package },
    { label: "Orders Today", value: 23, icon: TrendingUp },
    { label: "Customers", value: 1847, icon: Users },
    { label: "Revenue", value: "$12,490", icon: DollarSign },
  ];

  return (
    <main className="pt-24 pb-20 min-h-screen bg-warm-gradient">
      <div className="container mx-auto px-6">
        <div className="reveal">
          <h1 className="font-display text-4xl text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome, {user?.name}</p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {stats.map((s, i) => (
            <div key={s.label} className={`bg-card rounded-lg p-6 shadow-sm reveal reveal-delay-${i + 1}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
                  <p className="font-display text-2xl mt-1 text-foreground">{s.value}</p>
                </div>
                <s.icon className="text-velvo-gold" size={24} />
              </div>
            </div>
          ))}
        </div>

        {/* Products table */}
        <div className="mt-12 bg-card rounded-lg shadow-sm overflow-hidden reveal">
          <div className="p-6 border-b border-border">
            <h2 className="font-display text-xl text-foreground">Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-muted-foreground font-body">Product</th>
                  <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-muted-foreground font-body">Category</th>
                  <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-muted-foreground font-body">Price</th>
                  <th className="text-left px-6 py-3 text-xs uppercase tracking-widest text-muted-foreground font-body">Weight</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded object-cover" />
                      <span className="font-medium text-foreground">{p.name}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{p.category}</td>
                    <td className="px-6 py-4 font-display text-velvo-gold">${p.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-muted-foreground">{p.weight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
