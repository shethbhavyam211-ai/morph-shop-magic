import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function LiquidCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
        setVisible(true);
        const el = e.target as HTMLElement;
        setHover(
          !!el?.closest?.('a, button, [data-hover], input, textarea, select')
        );
      });
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference hidden md:block"
        animate={{
          x: pos.x - (hover ? 28 : 10),
          y: pos.y - (hover ? 28 : 10),
          scale: hover ? 1 : 0.9,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", mass: 0.4, stiffness: 350, damping: 28 }}
      >
        <div
          className="rounded-full bg-white"
          style={{
            width: hover ? 56 : 20,
            height: hover ? 56 : 20,
            transition: "width 280ms cubic-bezier(0.19,1,0.22,1), height 280ms cubic-bezier(0.19,1,0.22,1)",
          }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden md:block"
        animate={{ x: pos.x - 4, y: pos.y - 4, opacity: visible ? 0.6 : 0 }}
        transition={{ type: "spring", mass: 0.1, stiffness: 800, damping: 30 }}
      >
        <div className="w-2 h-2 rounded-full bg-primary" />
      </motion.div>
    </>
  );
}