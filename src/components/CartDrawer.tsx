import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useCart, cartTotal, cartCount } from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";
import { X, Minus, Plus, Trash2 } from "lucide-react";

export function CartDrawer() {
  const open = useCart((s) => s.drawerOpen);
  const setDrawer = useCart((s) => s.setDrawer);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const total = cartTotal(lines);
  const count = cartCount(lines);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawer(false)}
            className="fixed inset-0 z-[60] bg-foreground/40 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[61] w-full sm:w-[420px] bg-background border-l border-foreground/10 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-foreground/10">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Your cart
                </p>
                <h2 className="font-display text-2xl font-extrabold">
                  {count} {count === 1 ? "thing" : "things"}
                </h2>
              </div>
              <button
                data-hover
                onClick={() => setDrawer(false)}
                className="grid place-items-center w-10 h-10 rounded-full border border-foreground/10 hover:bg-muted"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <div className="h-full grid place-items-center text-center">
                  <div>
                    <div className="text-6xl mb-4 animate-float">🫧</div>
                    <p className="font-serif italic text-lg text-muted-foreground">
                      Nothing weird in here yet.
                    </p>
                    <Link
                      to="/shop"
                      onClick={() => setDrawer(false)}
                      className="inline-block mt-4 font-mono text-xs uppercase tracking-widest underline"
                    >
                      Find something →
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {lines.map((line) => (
                      <motion.li
                        key={`${line.handle}-${line.variant}`}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-3 p-3 rounded-3xl bg-muted/60"
                      >
                        <div className="grid place-items-center w-16 h-16 rounded-2xl grad-sun text-3xl shrink-0">
                          {line.emoji}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-sm leading-tight truncate">
                            {line.title}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                            {line.variant}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-1 rounded-full border border-foreground/10 bg-background">
                              <button
                                data-hover
                                onClick={() => setQty(line.handle, line.variant, line.qty - 1)}
                                className="w-7 h-7 grid place-items-center hover:bg-muted rounded-full"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono text-xs w-5 text-center">{line.qty}</span>
                              <button
                                data-hover
                                onClick={() => setQty(line.handle, line.variant, line.qty + 1)}
                                className="w-7 h-7 grid place-items-center hover:bg-muted rounded-full"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-display font-bold text-sm">
                              {formatPrice(line.price * line.qty, line.currency)}
                            </span>
                          </div>
                        </div>
                        <button
                          data-hover
                          onClick={() => remove(line.handle, line.variant)}
                          className="self-start text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-foreground/10 px-6 py-5 space-y-3 bg-card">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl font-extrabold">
                    {formatPrice(total)}
                  </span>
                </div>
                <Link
                  to="/checkout"
                  data-hover
                  onClick={() => setDrawer(false)}
                  className="block text-center w-full py-4 rounded-full bg-foreground text-background font-mono text-sm uppercase tracking-widest hover:bg-primary transition-colors"
                >
                  Checkout →
                </Link>
                <p className="text-center font-serif italic text-xs text-muted-foreground">
                  Shipping & taxes ritualized at next step
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}