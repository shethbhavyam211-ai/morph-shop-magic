import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductVisual } from "@/components/ProductVisual";
import { products, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — quirk." },
      { name: "description", content: "Ten very specific objects. Limited runs, made slow." },
      { property: "og:title", content: "Shop — quirk." },
      { property: "og:description", content: "Ten very specific objects. Limited runs, made slow." },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: ShopPage,
});

function ShopPage() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], []);
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="relative pt-32 md:pt-44 pb-12 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-60 goo">
          <div className="absolute -top-20 right-10 w-[420px] h-[420px] rounded-full grad-sun animate-drift blur-2xl" />
          <div className="absolute top-40 -left-20 w-[360px] h-[360px] rounded-full grad-mint animate-drift blur-2xl" style={{ animationDelay: "-7s" }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
            The whole catalogue
          </p>
          <h1 className="font-display font-black text-7xl md:text-[12vw] leading-[0.85] tracking-tighter mt-4">
            Ten <em className="font-serif font-normal text-primary">things</em>.
          </h1>
          <p className="font-serif text-lg md:text-xl text-foreground/70 mt-6 max-w-2xl">
            Each one made in small batches by someone whose hands you can name.
            Click anything to learn its full strange story.
          </p>

          {/* Category pills */}
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                data-hover
                onClick={() => setActive(c)}
                className={`relative px-4 py-2 rounded-full font-mono text-xs uppercase tracking-widest border transition-colors ${
                  active === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-foreground/15 hover:border-foreground/40"
                }`}
              >
                {active === c && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full bg-foreground -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {filtered.map((p, i) => (
            <motion.div
              key={p.handle}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            >
              <Link to="/shop/$handle" params={{ handle: p.handle }} data-hover className="group block">
                <ProductVisual product={p} />
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="font-serif italic text-sm text-muted-foreground mt-0.5">{p.tagline}</p>
                  </div>
                  <span className="font-mono text-sm font-bold whitespace-nowrap">{formatPrice(p.price, p.currency)}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </Layout>
  );
}