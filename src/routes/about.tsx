import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — quirk." },
      { name: "description", content: "A small studio between Mumbai and the moon." },
      { property: "og:title", content: "About — quirk." },
      { property: "og:description", content: "A small studio between Mumbai and the moon." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout>
      <section className="relative pt-32 md:pt-44 pb-24 overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-50 goo">
          <div className="absolute top-10 left-10 w-[40vw] h-[40vw] rounded-full grad-dusk blur-3xl animate-drift" />
          <div className="absolute bottom-10 right-10 w-[35vw] h-[35vw] rounded-full grad-sun blur-3xl animate-drift" style={{ animationDelay: "-7s" }} />
        </div>
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">A small studio</p>
          <h1 className="font-display font-black text-7xl md:text-[12vw] leading-[0.82] tracking-tighter mt-4">
            We make <em className="font-serif font-normal text-primary">strange things</em> on purpose.
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 grid md:grid-cols-2 gap-8 font-serif text-lg md:text-xl text-foreground/80 leading-relaxed"
          >
            <p>
              Quirk began with a single question: <em>why does everything online look the same?</em>
              We're three people in a courtyard in Bandra who got tired of identical product pages
              selling identical things to identical algorithms.
            </p>
            <p>
              So we hunt instead. We find the cooperative pressing A2 ghee from one cow named Suman,
              the calligrapher in Pondicherry whose ink smells like petrichor, the mushroom farmer
              in Coorg who whispers to her mycelium. We pay them properly. We tell their stories.
            </p>
          </motion.div>

          <div className="mt-20 grid sm:grid-cols-3 gap-8 text-center">
            {[
              { n: "10", l: "Goods in our drops" },
              { n: "37", l: "Makers we work with" },
              { n: "∞", l: "Algorithms used" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display font-black text-7xl md:text-8xl text-primary">{s.n}</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link to="/shop" data-hover className="inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-6 pr-2 py-2">
              <span className="font-mono text-sm uppercase tracking-widest">Visit the shop</span>
              <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-primary-foreground">→</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}