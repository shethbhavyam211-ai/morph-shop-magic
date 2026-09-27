import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/order/success")({
  head: () => ({
    meta: [
      { title: "Order confirmed — quirk." },
      { name: "description", content: "Your order is on its way." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const orderNo = "QRK-" + Math.floor(100000 + Math.random() * 900000);
  return (
    <Layout>
      <section className="relative min-h-[90vh] grid place-items-center pt-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-70 goo">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
            className="absolute top-10 left-10 w-[40vw] h-[40vw] rounded-full grad-sun blur-3xl animate-drift"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="absolute bottom-10 right-10 w-[35vw] h-[35vw] rounded-full grad-dusk blur-3xl animate-drift"
            style={{ animationDelay: "-5s" }}
          />
        </div>

        <div className="text-center max-w-2xl px-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
            className="text-9xl mb-6 animate-float"
          >
            ✺
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Order {orderNo}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-display font-black text-6xl md:text-8xl leading-[0.85] tracking-tighter mt-4"
          >
            it's<br /><em className="font-serif font-normal text-primary">yours</em>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="font-serif italic text-xl md:text-2xl text-foreground/70 mt-6"
          >
            Your strange little parcel begins its journey. Expect it in 5–7 days.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-3 justify-center"
          >
            <Link to="/shop" data-hover className="rounded-full bg-foreground text-background px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-primary transition-colors">
              Keep wandering →
            </Link>
            <Link to="/" data-hover className="rounded-full border border-foreground/15 px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-muted">
              Home
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}