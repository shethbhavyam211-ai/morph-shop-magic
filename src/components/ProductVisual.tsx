import { motion } from "framer-motion";
import type { Product } from "@/lib/products";

/** Blob-shaped poster for a product. Pure CSS — no image assets needed. */
export function ProductVisual({ product, size = "md" }: { product: Product; size?: "sm" | "md" | "lg" }) {
  const [a, b, c] = product.palette;
  const dims =
    size === "lg" ? "aspect-square" : size === "sm" ? "aspect-square" : "aspect-[4/5]";
  return (
    <div className={`relative w-full ${dims} overflow-hidden liquid-card`}
      style={{
        background: `radial-gradient(120% 90% at 30% 20%, ${a}, transparent 60%), radial-gradient(120% 90% at 80% 90%, ${b}, transparent 55%), ${c}`,
      }}
    >
      {/* drifting blobs */}
      <div
        className="absolute -top-10 -left-10 w-2/3 h-2/3 rounded-full opacity-70 mix-blend-screen blur-2xl animate-drift"
        style={{ background: a }}
      />
      <div
        className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-full opacity-60 mix-blend-screen blur-3xl animate-drift"
        style={{ background: b, animationDelay: "-6s" }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          className="text-7xl md:text-8xl drop-shadow-2xl select-none"
          style={{ filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.45))" }}
          animate={{ y: [0, -12, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        >
          {product.emoji}
        </motion.div>
      </div>
      {/* category label */}
      <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/90 px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm">
        {product.category}
      </div>
    </div>
  );
}