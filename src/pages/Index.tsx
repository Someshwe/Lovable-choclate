import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroImg from "@/assets/hero-chocolate.jpg";
import craftImg from "@/assets/about-craft.jpg";
import originImg from "@/assets/about-origin.jpg";
import { ArrowRight, Star, Award, Leaf, Heart, Gift, Truck, Shield, Clock, Sparkles, ChefHat } from "lucide-react";
import { useState } from "react";

export default function Index() {
  useScrollReveal();
  const [email, setEmail] = useState("");

  const stats = [
    { value: "8+", label: "Gold Awards" },
    { value: "15K", label: "Happy Customers" },
    { value: "6", label: "Cacao Origins" },
    { value: "72h", label: "Slow Conching" },
  ];

  const categories = [
    { name: "Truffles", icon: Heart, desc: "Hand-rolled perfection" },
    { name: "Bars", icon: Award, desc: "Single-origin craft bars" },
    { name: "Gift Boxes", icon: Gift, desc: "Luxurious collections" },
    { name: "Pralines", icon: Star, desc: "Filled with surprise" },
    { name: "Dipped Fruits", icon: Sparkles, desc: "Fresh & indulgent" },
    { name: "Beverages", icon: ChefHat, desc: "Sip the luxury" },
  ];

  const testimonials = [
    { name: "Anya Petrova", location: "Paris", text: "Velvo's truffles are the most exquisite I've tasted — and I've tried chocolatiers across three continents.", rating: 5 },
    { name: "Marcus Chen", location: "Singapore", text: "The Grand Collection box was the perfect anniversary gift. Packaging, flavour, presentation — all flawless.", rating: 5 },
    { name: "Isabella Rossi", location: "Milan", text: "Their sea salt caramel bar has ruined every other chocolate for me. I mean that as the highest compliment.", rating: 5 },
  ];

  const perks = [
    { icon: Truck, title: "Free Shipping", desc: "On orders over $50" },
    { icon: Gift, title: "Gift Wrapping", desc: "Luxury packaging included" },
    { icon: Shield, title: "Quality Promise", desc: "100% satisfaction guaranteed" },
    { icon: Leaf, title: "Sustainable", desc: "Eco-friendly practices" },
  ];

  const process = [
    { step: "01", title: "Sourcing", desc: "We select the finest cacao beans from single-estate farms across three continents.", icon: Leaf },
    { step: "02", title: "Roasting", desc: "Each batch is slow-roasted at precise temperatures to unlock complex flavour profiles.", icon: Clock },
    { step: "03", title: "Crafting", desc: "Our master chocolatiers hand-temper, mould, and finish every piece in our atelier.", icon: ChefHat },
    { step: "04", title: "Delivering", desc: "Temperature-controlled packaging ensures your chocolates arrive in perfect condition.", icon: Truck },
  ];

  const newArrivals = products.filter((p) => p.badge === "New");
  const bestsellers = products.filter((p) => p.badge === "Bestseller" || p.badge === "Premium");

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Velvo luxury chocolates" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-velvo-dark/70 via-velvo-dark/50 to-velvo-dark/80" />
        <div className="absolute inset-0 bg-velvo-purple/20 mix-blend-multiply" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <p className="text-velvo-gold text-sm uppercase tracking-[0.4em] font-body animate-fade-up">
            Artisan Luxury Chocolates
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-velvo-cream leading-[1.05] mt-4 animate-fade-up" style={{ animationDelay: "100ms" }}>
            Indulgence,{" "}
            <span className="text-gold-gradient">Redefined</span>
          </h1>
          <p className="font-body text-velvo-cream/70 mt-6 text-lg max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "200ms" }}>
            Where the depth of rare cacao meets the artistry of master chocolatiers. Every piece, a moment of pure luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-fade-up" style={{ animationDelay: "350ms" }}>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-velvo-gold text-velvo-dark font-body font-semibold text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all duration-200 shadow-lg"
            >
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-velvo-cream/30 text-velvo-cream font-body text-sm uppercase tracking-widest rounded-sm hover:bg-velvo-cream/10 active:scale-[0.97] transition-all duration-200"
            >
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-velvo-cream/30 flex items-start justify-center p-1.5">
            <div className="w-1 h-2.5 rounded-full bg-velvo-gold animate-fade-up" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-purple-soft py-12 border-y border-velvo-purple-light/15">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center reveal reveal-delay-${i + 1}`}>
                <p className="font-display text-3xl md:text-4xl text-velvo-gold">{s.value}</p>
                <p className="text-velvo-cream/50 text-sm mt-1 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-warm-gradient">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Discover</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-14">
            {categories.map((c, i) => (
              <Link
                to="/shop"
                key={c.name}
                className={`group p-6 md:p-8 rounded-lg bg-card gold-border text-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 active:scale-[0.97] reveal reveal-delay-${(i % 3) + 1}`}
              >
                <c.icon size={28} className="mx-auto text-velvo-gold group-hover:text-velvo-gold transition-colors" />
                <h3 className="font-display text-base md:text-lg mt-3">{c.name}</h3>
                <p className="text-xs text-muted-foreground group-hover:text-primary-foreground/70 mt-1 transition-colors">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Most Loved</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">Bestsellers</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
            {bestsellers.concat(products.slice(1, 2)).map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${i + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process / How It's Made */}
      <section className="py-24 bg-chocolate-gradient overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-gold font-body">The Journey</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-velvo-cream">How It's Made</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
            {process.map((p, i) => (
              <div key={p.step} className={`text-center reveal reveal-delay-${i + 1}`}>
                <div className="w-16 h-16 rounded-full gold-border mx-auto flex items-center justify-center mb-4 bg-velvo-cream/5">
                  <p.icon size={24} className="text-velvo-gold" />
                </div>
                <span className="text-velvo-gold/40 font-display text-3xl">{p.step}</span>
                <h3 className="font-display text-lg text-velvo-cream mt-1">{p.title}</h3>
                <p className="text-sm text-velvo-cream/50 mt-2 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Teaser */}
      <section className="py-24 bg-warm-gradient overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal-left">
            <img src={craftImg} alt="Chocolatier at work" className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3] gold-border" loading="lazy" />
          </div>
          <div className="reveal-right">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Our Craft</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">From Bean to Bonbon</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Every Velvo chocolate begins its journey in the tropical cacao farms of South America and West Africa. Our master chocolatiers transform these precious beans through a meticulous process of roasting, conching, and tempering — a tradition that takes weeks, never hours.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all shadow-md"
            >
              Our Story <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Just Launched</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">New Arrivals</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {newArrivals.concat(products.slice(7, 9)).map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${(i % 4) + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12 reveal">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all font-semibold shadow-md"
            >
              View All Chocolates <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Origin Sourcing */}
      <section className="py-24 bg-warm-gradient overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 reveal-left">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Sourced with Care</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">Single-Origin Excellence</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We partner directly with small-estate farmers in Venezuela, Ecuador, and Ghana — paying above fair-trade prices and investing in sustainable farming practices. Each origin brings its own flavour fingerprint.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {["Venezuela", "Ecuador", "Ghana", "Madagascar", "Peru"].map((origin) => (
                <span key={origin} className="px-4 py-2 text-xs uppercase tracking-widest rounded-sm bg-primary/10 text-primary font-medium gold-border">
                  {origin}
                </span>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2 reveal-right">
            <img src={originImg} alt="Cacao plantation" className="rounded-lg shadow-2xl w-full object-cover aspect-[4/3] gold-border" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-purple-soft">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-gold font-body">What They Say</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-velvo-cream">Loved Worldwide</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-14">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`p-8 rounded-lg bg-velvo-cream/5 gold-border backdrop-blur-sm reveal reveal-delay-${i + 1}`}>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-velvo-gold text-velvo-gold" />
                  ))}
                </div>
                <p className="text-velvo-cream/70 text-sm leading-relaxed italic">"{t.text}"</p>
                <div className="mt-6 pt-4 border-t border-velvo-cream/10">
                  <p className="text-velvo-cream font-display text-sm">{t.name}</p>
                  <p className="text-velvo-cream/40 text-xs mt-0.5">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Collection Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-purple-light font-body">Explore</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-foreground">The Full Collection</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {products.slice(4, 12).map((p, i) => (
              <div key={p.id} className={`reveal reveal-delay-${(i % 4) + 1}`}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          <div className="text-center mt-12 reveal">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary font-semibold hover:text-velvo-gold transition-colors"
            >
              Browse all 12 chocolates <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Perks Banner */}
      <section className="py-16 bg-warm-gradient border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {perks.map((p, i) => (
              <div key={p.title} className={`text-center reveal reveal-delay-${i + 1}`}>
                <div className="w-12 h-12 rounded-full bg-primary/10 gold-border mx-auto flex items-center justify-center mb-3">
                  <p.icon size={20} className="text-velvo-gold" />
                </div>
                <h4 className="font-display text-sm text-foreground">{p.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-chocolate-gradient">
        <div className="container mx-auto px-6 max-w-xl text-center">
          <div className="reveal">
            <p className="text-sm uppercase tracking-[0.3em] text-velvo-gold font-body">Stay in Touch</p>
            <h2 className="font-display text-3xl md:text-4xl mt-2 text-velvo-cream">Join the Velvo Circle</h2>
            <p className="text-velvo-cream/50 mt-4 text-sm">
              Be the first to taste new collections, access limited editions, and receive exclusive offers.
            </p>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setEmail(""); }}
            className="mt-10 flex flex-col sm:flex-row gap-3 reveal reveal-delay-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-5 py-3.5 rounded-sm bg-velvo-cream/10 border border-velvo-cream/15 text-velvo-cream text-sm placeholder:text-velvo-cream/30 focus:outline-none focus:ring-2 focus:ring-velvo-gold/40 transition-shadow"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-velvo-gold text-velvo-dark font-body font-semibold text-sm uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-[0.97] transition-all shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
