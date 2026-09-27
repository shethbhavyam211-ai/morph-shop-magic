import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductVisual } from "@/components/ProductVisual";
import { getProduct, products, formatPrice } from "@/lib/products";
import { useCart } from "@/lib/cart-store";

export const Route = createFileRoute("/shop/$handle")({
  loader: ({ params }) => {
    const p = getProduct(params.handle);
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: p
        ? [
            { title: `${p.title} — quirk.` },
            { name: "description", content: p.description },
            { property: "og:title", content: p.title },
            { property: "og:description", content: p.tagline },
            { property: "og:type", content: "product" },
            { property: "og:url", content: `/shop/${p.handle}` },
          ]
        : [{ title: "Not found — quirk." }],
      links: p ? [{ rel: "canonical", href: `/shop/${p.handle}` }] : [],
    };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <Layout>
      <div className="min-h-screen grid place-items-center pt-32">
        <div className="text-center">
          <h1 className="font-display text-6xl font-black">404</h1>
          <p className="font-serif italic mt-2">That object slipped through the cosmos.</p>
          <Link to="/shop" className="mt-6 inline-block font-mono text-xs uppercase tracking-widest underline">
            Back to shop →
          </Link>
        </div>
      </div>
    </Layout>
  ),
  errorComponent: ({ error }) => (
    <Layout>
      <div className="min-h-screen grid place-items-center pt-32 px-6 text-center">
        <div>
          <h1 className="font-display text-4xl">Something cracked.</h1>
          <p className="font-mono text-xs mt-3 text-muted-foreground">{error.message}</p>
        </div>
      </div>
    </Layout>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [variant, setVariant] = useState(product.variants[0]?.options[0] ?? "Default");
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) add(product, variant);
  };

  const related = products.filter((p) => p.handle !== product.handle).slice(0, 3);

  return (
    <Layout>
      <section className="relative pt-32 md:pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-50 goo">
          <div
            className="absolute top-10 right-10 w-[40vw] h-[40vw] rounded-full blur-3xl animate-drift"
            style={{ background: product.palette[0] }}
          />
          <div
            className="absolute bottom-0 left-10 w-[30vw] h-[30vw] rounded-full blur-3xl animate-drift"
            style={{ background: product.palette[1], animationDelay: "-6s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Link to="/shop" data-hover className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
            ← Back to shop
          </Link>

          <div className="mt-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="lg:sticky lg:top-32"
            >
              <div className="animate-float">
                <ProductVisual product={product} size="lg" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{product.category}</p>
              <h1 className="font-display font-black text-5xl md:text-7xl leading-[0.9] tracking-tighter mt-4">
                {product.title}
              </h1>
              <p className="font-serif italic text-xl md:text-2xl text-foreground/70 mt-4">
                {product.tagline}
              </p>

              <div className="my-8 h-px bg-foreground/10" />

              <p className="font-serif text-lg leading-relaxed text-foreground/80">{product.description}</p>

              <div className="mt-10 space-y-6">
                {product.variants.map((v) => (
                  <div key={v.name}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                      {v.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {v.options.map((opt) => (
                        <button
                          key={opt}
                          data-hover
                          onClick={() => setVariant(opt)}
                          className={`px-4 py-2 rounded-full font-mono text-xs border transition-all ${
                            variant === opt
                              ? "bg-foreground text-background border-foreground scale-105"
                              : "border-foreground/15 hover:border-foreground/40"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
                    Quantity
                  </p>
                  <div className="inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-card p-1">
                    <button
                      data-hover
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-9 h-9 grid place-items-center rounded-full hover:bg-muted"
                    >
                      −
                    </button>
                    <span className="font-mono text-sm w-8 text-center">{qty}</span>
                    <button
                      data-hover
                      onClick={() => setQty(qty + 1)}
                      className="w-9 h-9 grid place-items-center rounded-full hover:bg-muted"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Price
                  </p>
                  <p className="font-display font-black text-4xl md:text-5xl">
                    {formatPrice(product.price * qty, product.currency)}
                  </p>
                </div>
                <motion.button
                  data-hover
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAdd}
                  className="group relative inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-6 pr-2 py-2 overflow-hidden"
                >
                  <span className="font-mono text-sm uppercase tracking-widest">Add to cart</span>
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-primary-foreground group-hover:rotate-45 transition-transform">
                    +
                  </span>
                </motion.button>
              </div>

              <p className="mt-6 font-serif italic text-sm text-muted-foreground">
                Ships in 5–7 days from Mumbai. Free over ₹2,500.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 pb-24">
        <h2 className="font-display font-black text-3xl md:text-5xl tracking-tighter mb-10">
          You'll also <em className="font-serif font-normal text-primary">love</em>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10">
          {related.map((p) => (
            <Link key={p.handle} to="/shop/$handle" params={{ handle: p.handle }} data-hover className="group block">
              <ProductVisual product={p} />
              <div className="mt-3 flex justify-between gap-3">
                <h3 className="font-display font-bold text-base group-hover:text-primary transition-colors">{p.title}</h3>
                <span className="font-mono text-sm font-bold whitespace-nowrap">{formatPrice(p.price, p.currency)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}