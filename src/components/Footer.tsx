import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="relative mt-32 bg-foreground text-background overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full grad-dusk blur-3xl animate-drift" />
        <div className="absolute -bottom-40 right-0 w-[400px] h-[400px] rounded-full grad-sun blur-3xl animate-drift" style={{ animationDelay: "-6s" }} />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20">
        <h2 className="font-display text-[20vw] md:text-[14vw] leading-[0.85] font-black tracking-tighter">
          quirk<span className="text-primary">.</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-xs uppercase tracking-widest">
          <div>
            <p className="text-background/50 mb-3">Shop</p>
            <ul className="space-y-2">
              <li><Link to="/shop" data-hover>All goods</Link></li>
              <li><Link to="/shop" data-hover>Pantry</Link></li>
              <li><Link to="/shop" data-hover>Ritual</Link></li>
              <li><Link to="/shop" data-hover>Bespoke</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-background/50 mb-3">Studio</p>
            <ul className="space-y-2">
              <li><Link to="/about" data-hover>About</Link></li>
              <li><a href="#" data-hover>Journal</a></li>
              <li><a href="#" data-hover>Makers</a></li>
            </ul>
          </div>
          <div>
            <p className="text-background/50 mb-3">Help</p>
            <ul className="space-y-2">
              <li><a href="#" data-hover>Shipping</a></li>
              <li><a href="#" data-hover>Returns</a></li>
              <li><a href="#" data-hover>Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-background/50 mb-3">Whisper</p>
            <ul className="space-y-2">
              <li><a href="#" data-hover>Instagram</a></li>
              <li><a href="#" data-hover>Substack</a></li>
              <li><a href="#" data-hover>Spotify</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-background/50">
          <p>© 2026 quirk goods, made between Mumbai and the moon</p>
          <p>Visual demo · payments simulated</p>
        </div>
      </div>
    </footer>
  );
}