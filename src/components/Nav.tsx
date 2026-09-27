import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useCart, cartCount } from "@/lib/cart-store";

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const lines = useCart((s) => s.lines);
  const setDrawer = useCart((s) => s.setDrawer);
  const count = cartCount(lines);

  const isHome = pathname === "/";

  return (
    <header className={`fixed top-0 inset-x-0 z-50`}>
      <div className="mx-auto max-w-7xl px-4 md:px-8 pt-4 md:pt-6">
        <div className="flex items-center justify-between gap-2 rounded-full border border-foreground/10 bg-background/60 backdrop-blur-xl px-4 md:px-6 py-2.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.2)]">
          <Link to="/" className="flex items-center gap-2 group" data-hover>
            <span className="relative grid place-items-center w-8 h-8 rounded-full grad-sun overflow-hidden">
              <span className="absolute inset-0 animate-blob grad-dusk opacity-80" />
              <span className="relative font-display text-sm font-black text-foreground">Q</span>
            </span>
            <span className="font-display font-extrabold text-lg md:text-xl tracking-tight">
              quirk<span className="text-primary">.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm font-mono uppercase tracking-wider">
            <NavLink to="/" label="Home" active={pathname === "/"} />
            <NavLink to="/shop" label="Shop" active={pathname.startsWith("/shop")} />
            <NavLink to="/about" label="About" active={pathname === "/about"} />
          </nav>

          <button
            data-hover
            onClick={() => setDrawer(true)}
            className="relative inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-xs md:text-sm font-mono uppercase tracking-wider hover:bg-primary transition-colors"
          >
            <span>Cart</span>
            <motion.span
              key={count}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-grid place-items-center min-w-5 h-5 px-1.5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold"
            >
              {count}
            </motion.span>
          </button>
        </div>
      </div>
      {!isHome && <div className="h-2" />}
    </header>
  );
}

function NavLink({ to, label, active }: { to: string; label: string; active: boolean }) {
  return (
    <Link
      to={to}
      data-hover
      className={`relative px-3 py-1.5 rounded-full transition-colors ${
        active ? "text-background" : "text-foreground/70 hover:text-foreground"
      }`}
    >
      {active && (
        <motion.span
          layoutId="nav-pill"
          className="absolute inset-0 bg-foreground rounded-full -z-0"
          transition={{ type: "spring", stiffness: 400, damping: 32 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </Link>
  );
}