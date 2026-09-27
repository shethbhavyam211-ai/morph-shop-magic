import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "./products";

export type CartLine = {
  handle: string;
  title: string;
  emoji: string;
  price: number;
  currency: string;
  variant: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  drawerOpen: boolean;
  add: (product: Product, variant: string) => void;
  remove: (handle: string, variant: string) => void;
  setQty: (handle: string, variant: string, qty: number) => void;
  clear: () => void;
  setDrawer: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      drawerOpen: false,
      add: (product, variant) =>
        set((s) => {
          const existing = s.lines.find((l) => l.handle === product.handle && l.variant === variant);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l === existing ? { ...l, qty: l.qty + 1 } : l
              ),
              drawerOpen: true,
            };
          }
          return {
            lines: [
              ...s.lines,
              {
                handle: product.handle,
                title: product.title,
                emoji: product.emoji,
                price: product.price,
                currency: product.currency,
                variant,
                qty: 1,
              },
            ],
            drawerOpen: true,
          };
        }),
      remove: (handle, variant) =>
        set((s) => ({ lines: s.lines.filter((l) => !(l.handle === handle && l.variant === variant)) })),
      setQty: (handle, variant, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.handle === handle && l.variant === variant ? { ...l, qty } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      setDrawer: (open) => set({ drawerOpen: open }),
    }),
    {
      name: "quirky-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ lines: s.lines }),
    }
  )
);

export const cartTotal = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.price * l.qty, 0);
export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0);