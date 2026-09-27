import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/Layout";
import { useCart, cartTotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";
import { Minus, Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — quirk." },
      { name: "description", content: "Your selection so far." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const total = cartTotal(lines);

  return (
    <Layout>
      <section className="relative pt-32 md:pt-40 pb-24 min-h-[80vh]">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Step 1 of 2</p>
          <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter mt-3">
            Your <em className="font-serif font-normal text-primary">stash</em>
          </h1>

          {lines.length === 0 ? (
            <div className="mt-20 text-center">
              <div className="text-7xl animate-float">🌀</div>
              <p className="font-serif italic text-xl text-muted-foreground mt-6">
                Empty as a moonless sky.
              </p>
              <Link to="/shop" className="mt-6 inline-block font-mono text-xs uppercase tracking-widest underline">
                Find something →
              </Link>
            </div>
          ) : (
            <div className="mt-12 grid lg:grid-cols-[1fr,360px] gap-12">
              <ul className="space-y-4">
                <AnimatePresence initial={false}>
                  {lines.map((line) => (
                    <motion.li
                      key={`${line.handle}-${line.variant}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      className="flex gap-4 p-4 md:p-5 rounded-3xl bg-card border border-foreground/10"
                    >
                      <div className="grid place-items-center w-20 h-20 rounded-2xl grad-sun text-4xl shrink-0">
                        {line.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to="/shop/$handle" params={{ handle: line.handle }} className="font-display font-bold text-lg leading-tight hover:text-primary block">
                          {line.title}
                        </Link>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                          {line.variant}
                        </p>
                        <div className="mt-3 flex items-center justify-between flex-wrap gap-3">
                          <div className="flex items-center gap-1 rounded-full border border-foreground/10">
                            <button data-hover onClick={() => setQty(line.handle, line.variant, line.qty - 1)} className="w-8 h-8 grid place-items-center hover:bg-muted rounded-full">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs w-6 text-center">{line.qty}</span>
                            <button data-hover onClick={() => setQty(line.handle, line.variant, line.qty + 1)} className="w-8 h-8 grid place-items-center hover:bg-muted rounded-full">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-display font-bold text-lg">
                            {formatPrice(line.price * line.qty, line.currency)}
                          </span>
                        </div>
                      </div>
                      <button data-hover onClick={() => remove(line.handle, line.variant)} className="self-start text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              <aside className="lg:sticky lg:top-32 self-start rounded-3xl bg-foreground text-background p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-background/50">Summary</p>
                <div className="mt-6 space-y-3 font-mono text-sm">
                  <Row label="Subtotal" value={formatPrice(total)} />
                  <Row label="Shipping" value="Free" />
                  <Row label="Tax (est)" value={formatPrice(Math.round(total * 0.05))} />
                </div>
                <div className="h-px bg-background/15 my-5" />
                <div className="flex items-baseline justify-between">
                  <span className="font-mono uppercase tracking-widest text-xs">Total</span>
                  <span className="font-display font-black text-3xl">{formatPrice(total + Math.round(total * 0.05))}</span>
                </div>
                <Link to="/checkout" data-hover className="mt-6 block text-center w-full py-4 rounded-full bg-accent text-accent-foreground font-mono text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors">
                  Checkout →
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-background/60">{label}</span>
      <span>{value}</span>
    </div>
  );
}