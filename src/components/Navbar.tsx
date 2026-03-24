import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import logoImg from "@/assets/velvo-logo.png";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/shop?cat=Gift+Boxes", label: "Gifts" },
    { to: "/shop?cat=Bars", label: "Bars" },
    { to: "/cart", label: "Cart" },
  ];

  const isActive = (path: string) => location.pathname === path.split("?")[0];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-velvo-dark/98 backdrop-blur-md shadow-lg" : "bg-velvo-dark/80 backdrop-blur-sm"} border-b border-velvo-purple-light/15`}>
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo — left */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <img src={logoImg} alt="Velvo" className="h-9 w-9 object-contain" />
          <span className="font-display text-xl tracking-[0.25em] text-gold-gradient uppercase">VELVO</span>
        </Link>

        {/* Center nav links — desktop */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-xs font-body tracking-[0.2em] uppercase transition-colors duration-200 ${
                isActive(l.to) ? "text-velvo-gold" : "text-velvo-cream/70 hover:text-velvo-cream"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Right icon cluster */}
        <div className="flex items-center gap-4">
          {isAdmin && (
            <Link to="/admin" className="hidden md:block text-velvo-gold hover:text-velvo-cream transition-colors" title="Admin">
              <LayoutDashboard size={18} />
            </Link>
          )}
          <Link to="/cart" className="relative text-velvo-cream/70 hover:text-velvo-cream transition-colors">
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[18px] min-h-[18px] rounded-full bg-velvo-gold text-velvo-dark text-[10px] font-bold flex items-center justify-center animate-count-up">
                {totalItems}
              </span>
            )}
          </Link>
          {user ? (
            <button onClick={logout} className="text-velvo-cream/70 hover:text-velvo-cream transition-colors" title="Logout">
              <LogOut size={18} />
            </button>
          ) : (
            <Link to="/login" className="text-velvo-cream/70 hover:text-velvo-cream transition-colors">
              <User size={18} />
            </Link>
          )}
          <button className="md:hidden text-velvo-cream" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-velvo-dark border-t border-velvo-purple-light/15 py-4 px-6 animate-fade-up">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm uppercase tracking-widest text-velvo-cream/80 hover:text-velvo-gold transition-colors"
            >
              {l.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="block py-3 text-sm uppercase tracking-widest text-velvo-gold">
              Admin
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
