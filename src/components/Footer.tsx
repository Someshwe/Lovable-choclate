import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-chocolate-gradient text-velvo-cream/60 pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <h3 className="font-display text-3xl text-gold-gradient mb-4">VELVO</h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Artisan chocolates where purple elegance meets golden indulgence. Crafted with passion since 2019.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full gold-border flex items-center justify-center text-velvo-gold/70 hover:text-velvo-gold hover:bg-velvo-gold/10 transition-all active:scale-95">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full gold-border flex items-center justify-center text-velvo-gold/70 hover:text-velvo-gold hover:bg-velvo-gold/10 transition-all active:scale-95">
                <Mail size={16} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-body text-sm uppercase tracking-widest text-velvo-cream/80 mb-4">Shop</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/shop" className="hover:text-velvo-gold transition-colors">All Chocolates</Link>
              <Link to="/shop" className="hover:text-velvo-gold transition-colors">Truffles</Link>
              <Link to="/shop" className="hover:text-velvo-gold transition-colors">Gift Boxes</Link>
              <Link to="/shop" className="hover:text-velvo-gold transition-colors">Bars</Link>
            </div>
          </div>
          <div>
            <h4 className="font-body text-sm uppercase tracking-widest text-velvo-cream/80 mb-4">Company</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/about" className="hover:text-velvo-gold transition-colors">Our Story</Link>
              <Link to="/about" className="hover:text-velvo-gold transition-colors">Sustainability</Link>
              <Link to="/about" className="hover:text-velvo-gold transition-colors">Careers</Link>
            </div>
          </div>
          <div>
            <h4 className="font-body text-sm uppercase tracking-widest text-velvo-cream/80 mb-4">Contact</h4>
            <div className="flex items-start gap-2 text-sm mb-2">
              <Mail size={14} className="mt-0.5 flex-shrink-0" />
              <span>hello@velvo.com</span>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <MapPin size={14} className="mt-0.5 flex-shrink-0" />
              <span>42 Cacao Lane, Brussels</span>
            </div>
          </div>
        </div>
        <div className="border-t border-velvo-purple-light/15 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <span>© {new Date().getFullYear()} Velvo Chocolates. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-velvo-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-velvo-gold transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
