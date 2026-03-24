import { useScrollReveal } from "@/hooks/useScrollReveal";
import originImg from "@/assets/about-origin.jpg";
import craftImg from "@/assets/about-craft.jpg";

export default function About() {
  useScrollReveal();

  return (
    <main className="pt-24 pb-20 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        {/* Hero text */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <h1 className="font-display text-4xl md:text-5xl text-foreground">The Velvo Story</h1>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Born from a love of exceptional cacao and the belief that chocolate should be an experience, not just a treat.
          </p>
        </div>

        {/* Origin */}
        <section className="grid md:grid-cols-2 gap-16 items-center mt-20">
          <div className="reveal">
            <img src={originImg} alt="Cacao plantation" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" loading="lazy" />
          </div>
          <div className="reveal reveal-delay-2">
            <h2 className="font-display text-2xl md:text-3xl text-foreground">Sourced with Purpose</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We work directly with small-estate cacao farmers in Venezuela, Ecuador, and Ghana. Every partnership is built on fair wages, sustainable farming, and shared respect for the land that yields these extraordinary beans.
            </p>
          </div>
        </section>

        {/* Craft */}
        <section className="grid md:grid-cols-2 gap-16 items-center mt-24">
          <div className="order-2 md:order-1 reveal reveal-delay-2">
            <h2 className="font-display text-2xl md:text-3xl text-foreground">Crafted by Hand</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              In our atelier, cacao is slow-roasted, stone-ground, and conched for up to 72 hours. Each truffle is hand-rolled, each bar hand-tempered. We never rush — because flavour lives in the details.
            </p>
          </div>
          <div className="order-1 md:order-2 reveal">
            <img src={craftImg} alt="Chocolate crafting" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" loading="lazy" />
          </div>
        </section>

        {/* Values */}
        <section className="mt-24 text-center">
          <h2 className="font-display text-2xl md:text-3xl text-foreground reveal">Our Values</h2>
          <div className="grid sm:grid-cols-3 gap-8 mt-12">
            {[
              { title: "Transparency", desc: "Every bar traces back to a specific farm and harvest." },
              { title: "Sustainability", desc: "Carbon-neutral production, recyclable packaging, zero-waste atelier." },
              { title: "Excellence", desc: "International chocolate awards since 2019 — eight golds and counting." },
            ].map((v, i) => (
              <div key={v.title} className={`p-8 bg-card rounded-lg shadow-sm reveal reveal-delay-${i + 1}`}>
                <h3 className="font-display text-xl text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
