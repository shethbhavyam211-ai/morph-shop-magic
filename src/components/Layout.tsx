import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { CartDrawer } from "./CartDrawer";
import { LiquidCursor } from "./LiquidCursor";
import { SmoothScroll } from "./SmoothScroll";
import { GooFilter } from "./GooFilter";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen grain">
      <GooFilter />
      <SmoothScroll />
      <LiquidCursor />
      <Nav />
      <main className="relative">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  );
}