import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Layout } from "@/components/Layout";
import { useCart, cartTotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/products";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — quirk." },
      { name: "description", content: "Almost yours. (Visual demo — no real payment is taken.)" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const lines = useCart((s) => s.lines);
  const total = cartTotal(lines);
  const tax = Math.round(total * 0.05);
  const grand = total + tax;
  const clear = useCart((s) => s.clear);
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<"info" | "pay">("info");

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      clear();
      navigate({ to: "/order/success" });
    }, 1800);
  };

  if (lines.length === 0 && !processing) {
    return (
      <Layout>
        <div className="min-h-[70vh] grid place-items-center pt-32 px-6 text-center">
          <div>
            <p className="font-serif italic text-xl">Your cart is empty.</p>
            <Link to="/shop" className="mt-4 inline-block font-mono text-xs uppercase tracking-widest underline">
              Back to shop →
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="relative pt-32 md:pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 goo">
          <div className="absolute top-20 right-0 w-[40vw] h-[40vw] rounded-full grad-mint blur-3xl animate-drift" />
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em]">
            <span className={step === "info" ? "text-foreground" : "text-muted-foreground"}>01 Info</span>
            <span className="w-8 h-px bg-foreground/20" />
            <span className={step === "pay" ? "text-foreground" : "text-muted-foreground"}>02 Pay</span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl tracking-tighter mt-4">
            Almost <em className="font-serif font-normal text-primary">yours</em>.
          </h1>

          <div className="mt-10 grid lg:grid-cols-[1fr,400px] gap-12">
            <form onSubmit={handlePay} className="space-y-8">
              {step === "info" ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <Field label="Email">
                    <input required type="email" placeholder="you@somewhere.earth" className={inputCls} />
                  </Field>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="First name"><input required className={inputCls} /></Field>
                    <Field label="Last name"><input required className={inputCls} /></Field>
                  </div>
                  <Field label="Address"><input required className={inputCls} /></Field>
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Field label="City"><input required className={inputCls} /></Field>
                    <Field label="State"><input required className={inputCls} /></Field>
                    <Field label="PIN"><input required inputMode="numeric" className={inputCls} /></Field>
                  </div>
                  <button
                    type="button"
                    data-hover
                    onClick={() => setStep("pay")}
                    className="w-full mt-4 py-4 rounded-full bg-foreground text-background font-mono text-sm uppercase tracking-widest hover:bg-primary transition-colors"
                  >
                    Continue to payment →
                  </button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <div className="rounded-3xl p-6 grad-dusk text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-70">Demo card</p>
                    <p className="font-mono text-2xl mt-6 tracking-widest">4242 4242 4242 4242</p>
                    <div className="mt-6 flex justify-between font-mono text-xs">
                      <span>QUIRK BUYER</span><span>12 / 30</span><span>CVC 123</span>
                    </div>
                  </div>
                  <Field label="Card number">
                    <input defaultValue="4242 4242 4242 4242" className={inputCls} />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry"><input defaultValue="12/30" className={inputCls} /></Field>
                    <Field label="CVC"><input defaultValue="123" className={inputCls} /></Field>
                  </div>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep("info")} data-hover className="flex-1 py-4 rounded-full border border-foreground/15 font-mono text-sm uppercase tracking-widest hover:bg-muted">
                      ← Back
                    </button>
                    <button
                      type="submit"
                      data-hover
                      disabled={processing}
                      className="flex-[2] py-4 rounded-full bg-foreground text-background font-mono text-sm uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-60"
                    >
                      {processing ? "Processing…" : `Pay ${formatPrice(grand)}`}
                    </button>
                  </div>
                  <p className="text-center font-serif italic text-xs text-muted-foreground">
                    Visual demo. No card is charged.
                  </p>
                </motion.div>
              )}
            </form>

            <aside className="lg:sticky lg:top-32 self-start rounded-3xl bg-card border border-foreground/10 p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Order</p>
              <ul className="mt-4 space-y-3">
                {lines.map((l) => (
                  <li key={`${l.handle}-${l.variant}`} className="flex gap-3 items-center">
                    <div className="relative grid place-items-center w-12 h-12 rounded-xl grad-sun text-2xl shrink-0">
                      {l.emoji}
                      <span className="absolute -top-1 -right-1 grid place-items-center w-5 h-5 rounded-full bg-foreground text-background text-[10px] font-mono">
                        {l.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm leading-tight truncate">{l.title}</p>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{l.variant}</p>
                    </div>
                    <span className="font-mono text-sm">{formatPrice(l.price * l.qty, l.currency)}</span>
                  </li>
                ))}
              </ul>
              <div className="h-px bg-foreground/10 my-5" />
              <div className="space-y-2 font-mono text-sm">
                <Row label="Subtotal" value={formatPrice(total)} />
                <Row label="Shipping" value="Free" />
                <Row label="Tax" value={formatPrice(tax)} />
              </div>
              <div className="h-px bg-foreground/10 my-4" />
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs uppercase tracking-widest">Total</span>
                <span className="font-display font-black text-2xl">{formatPrice(grand)}</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}

const inputCls =
  "w-full bg-card border border-foreground/15 rounded-2xl px-4 py-3 font-mono text-sm outline-none focus:border-primary transition-colors";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span>{value}</span>
    </div>
  );
}