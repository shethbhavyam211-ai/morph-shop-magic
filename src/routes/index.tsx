import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { ProductVisual } from "@/components/ProductVisual";
import { products, formatPrice } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "quirk. — Objects you never knew you needed" },
      {
        name: "description",
        content:
          "Glow-in-the-dark rangoli kits, adoptable cows, and other very specific objects. Small batches, made slow, shipped with love.",
      },
      { property: "og:title", content: "quirk. — Objects you never knew you needed" },
      {
        property: "og:description",
        content:
          "Glow-in-the-dark rangoli kits, adoptable cows, and other very specific objects. Small batches, made slow, shipped with love.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const MARQUEE_ITEMS = [
  "glow-in-the-dark rangoli",
  "adopt a cow",
  "mushroom kits",
  "handwritten letters",
  "resin coasters",
  "small batches",
  "made slow",
];

const featured = products.slice(0, 4);

function HomePage() {
  return (
    <Layout>
      {/* ============ HERO ============ */}
      <section className="relative min-h-[92vh] flex flex-col justify-center overflow-hidden pt-28 pb-16">
        {/* gooey gradient blobs */}
        <div className="absolute inset-0 -z-10 goo opacity-70">
          <div className="absolute -top-32 -left-24 w-[560px] h-[560px] rounded-full grad-sun animate-drift blur-3xl" />
          <div
            className="absolute top-1/3 -right-32 w-[520px] h-[520px] rounded-full grad-dusk animate-drift blur-3xl"
            style={{ animationDelay: "-6s" }}
          />
          <div
            className="absolute -bottom-40 left-1/3 w-[460px] h-[460px] rounded-full grad-mint animate-drift blur-3xl"
            style={{ animationDelay: "-12s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
            className="font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground"
          >
            A shop of very specific objects
          </motion.p>

          <h1 className="font-display font-black leading-[0.85] tracking-tighter mt-6 text-[16vw] md:text-[11vw]">
            {["Beautifully", "useless,", "essential."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                >
                  {i === 1 ? (
                    <em className="font-serif font-normal text-gradient">{line}</em>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <Link
              to="/shop"
              data-hover
              className="liquid-card grad-dusk text-primary-foreground font-display font-bold text-lg px-9 py-4 inline-block"
            >
              Browse the oddities
            </Link>
            <p className="font-serif italic text-lg text-foreground/70 max-w-xs">
              Ten objects, each with a story stranger than the last.
            </p>
          </motion.div>
        </div>

        {/* floating emoji */}
        <motion.div
          className="absolute bottom-10 right-8 md:right-16 text-6xl md:text-8xl select-none animate-float"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8, type: "spring" }}
        >
          🌙
        </motion.div>
      </section>

      {/* ============ MARQUEE ============ */}
      <section className="relative border-y border-foreground/10 py-5 overflow-hidden bg-foreground text-background">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center">
                  <span className="font-display font-bold uppercase tracking-wide text-lg md:text-2xl px-6">
                    {item}
                  </span>
                  <span className="text-accent text-xl">✺</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============ FEATURED GRID ============ */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Fresh from the workshop
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl leading-[0.9] tracking-tighter mt-3">
              This week's <em className="font-serif font-normal text-primary">oddities</em>
            </h2>
          </div>
          <Link
            to="/shop"
            data-hover
            className="font-mono text-sm uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-colors"
          >
            See all ten →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featured.map((p, i) => (
            <motion.div
              key={p.handle}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className={i % 2 === 1 ? "lg:mt-12" : ""}
            >
              <Link to="/shop/$handle" params={{ handle: p.handle }} data-hover className="group block">
                <ProductVisual product={p} />
                <div className="mt-4">
                  <h3 className="font-display font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                    {p.title}
                  </h3>
                  <p className="font-serif italic text-sm text-muted-foreground mt-0.5">{p.tagline}</p>
                  <p className="font-mono text-sm font-bold mt-2">{formatPrice(p.price, p.currency)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ MANIFESTO STRIP ============ */}
      <section className="relative overflow-hidden py-28 border-t border-foreground/10">
        <div className="absolute inset-0 -z-10 goo opacity-50">
          <div className="absolute -top-20 right-1/4 w-[420px] h-[420px] rounded-full grad-sun animate-drift blur-3xl" />
          <div
            className="absolute -bottom-32 -left-20 w-[380px] h-[380px] rounded-full grad-mint animate-drift blur-3xl"
            style={{ animationDelay: "-9s" }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="font-serif text-2xl md:text-4xl leading-snug"
          >
            "The world has enough useful things. We make the{" "}
            <em className="text-gradient not-italic">other kind</em> — the ones that make you
            stop, grin, and tell someone."
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <Link
              to="/about"
              data-hover
              className="inline-block mt-10 font-mono text-sm uppercase tracking-widest border-b-2 border-primary pb-1 hover:text-primary transition-colors"
            >
              Our strange story →
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
