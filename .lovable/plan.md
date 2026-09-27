# Quirky Goods — Liquid Morphing eCommerce

A bold, unique storefront for your unusual product line (Glow Rangoli Kits, Spice Boxes, Mushroom Kits, Resin Coasters, Adopt-a-Cow, Handwritten Letters, etc.), powered by a real Shopify store. The vibe: **liquid/morphing** — WebGL gooey hovers, fluid transitions between routes, blob-shaped product cards, and a custom cursor that distorts as it moves over interactive elements.

## Tech Stack

- **TanStack Start** (existing) + Tailwind for layout
- **Shopify** (new development store) for products, cart, checkout
- **OGL / custom GLSL shaders** for the liquid hover effect on the hero and product cards (lightweight, no full Three.js scene needed)
- **Framer Motion** for page/route transitions and morphing SVG blobs
- **Lenis** for buttery smooth scroll

## Step 1 — Enable Shopify (new development store)

First action after plan approval. This provisions a free dev store, then offers a "claim" option (no Shopify subscription needed while building; 30-day trial starts only when you claim; paid plan required to actually sell).

## Step 2 — Seed catalog

Create the 10 products in Shopify with descriptions, prices, images, and one or two variants each (e.g. Spice Box: Small/Large; Cow Subscription: Monthly/Yearly). I'll generate matching product imagery.

## Step 3 — Routes (separate route files, each with own SEO meta)

```
src/routes/
  index.tsx                       → / (liquid hero, featured products, brand story)
  shop.tsx                        → /shop (PLP — all products, filter by collection)
  shop.$handle.tsx                → /shop/:handle (PDP — gallery, variants, add to cart)
  cart.tsx                        → /cart (line items, qty, totals)
  checkout.tsx                    → /checkout (redirects to Shopify-hosted checkout)
  order.$id.tsx                   → /order/:id (confirmation)
```

## Step 4 — Signature visual moments

1. **Liquid hero** — fragment shader displacing the hero imagery; mouse position drives the distortion. Headline morphs between product categories using SVG path morphing.
2. **Blob product cards** — each card is a morphing SVG blob mask over the product image; hover bulges and ripples toward the cursor.
3. **Goo cursor** — custom cursor that smears/elongates when moving fast, snaps into circles on hover targets.
4. **Liquid route transitions** — page exits with an ink-blot wipe, next page reveals from the same blob.
5. **Add-to-cart** — product image fluid-morphs into the cart icon (Framer Motion `layoutId`).
6. **Sticky scroll sections** on the home page introducing the brand pillars (handmade, regional, weird-in-a-good-way).

## Step 5 — Cart + checkout wiring

- Cart state in localStorage + React context, synced with Shopify Cart API server functions
- "Checkout" button creates a Shopify checkout and redirects to Shopify's hosted checkout (PCI-safe, handles payment + shipping)
- After payment, Shopify redirects back to `/order/:id` confirmation

## Technical details

- `src/lib/shopify.functions.ts` — `createServerFn` wrappers for products, cart, checkout (Storefront API)
- Shaders kept small and inline; OGL preferred over three.js for bundle size
- Liquid effects gracefully degrade on mobile (static gradient + Framer Motion blob morph, no WebGL)
- Each route has unique `head()` meta (title, description, og:image from product/category image)
- Design tokens in `src/styles.css` — earthy/quirky palette (terracotta, deep indigo, cream) with oklch values

## Out of scope for v1

- Account/login pages (Shopify handles guest checkout)
- Search, reviews, wishlist
- Blog/CMS content

---

**On approval I will:** call `shopify--enable` with `store_type: "new"`, then walk you through claiming (optional), then seed the 10 products, then build the routes and liquid effects.

make the website engaging and add cool backgrounds whereever it makes website beatiful