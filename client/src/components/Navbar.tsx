import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/ta-mowing-logo_4ca1faa5.jpeg";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#gallery" },
  { label: "Estimates", href: "#estimates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-turf-dark/95 backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={LOGO}
              alt="TA Mowing"
              className="h-11 w-11 md:h-14 md:w-14 rounded-full object-cover border-2 border-grass/30 group-hover:border-grass transition-colors"
            />
            <div className="hidden sm:block">
              <span className="font-display text-lg md:text-xl font-bold tracking-wider text-white leading-tight block">
                TA MOWING
              </span>
              <span className="text-grass text-[10px] md:text-xs tracking-[0.2em] font-medium block -mt-0.5">
                LAWNCARE SERVICES
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm uppercase tracking-[0.15em] text-white/80 hover:text-grass transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-grass hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a href="tel:5157213875" className="flex items-center gap-2 text-white/70 hover:text-grass transition-colors text-sm">
              <Phone className="w-4 h-4" />
              <span className="font-medium">(515) 721-3875</span>
            </a>
            <a
              href="#estimates"
              className="font-display text-sm tracking-wider bg-grass hover:bg-grass-light text-turf-dark font-bold px-6 py-2.5 rounded transition-all hover:shadow-lg hover:shadow-grass/20"
            >
              GET FREE ESTIMATE
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-turf-dark z-50 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <span className="font-display text-lg font-bold text-white tracking-wider">MENU</span>
                <button onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex flex-col p-5 gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-base tracking-[0.15em] uppercase text-white/80 hover:text-grass hover:bg-white/5 py-3 px-4 rounded transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-auto p-5 border-t border-white/10 space-y-3">
                <a href="tel:5157213875" className="flex items-center gap-2 text-white/70 hover:text-grass text-sm">
                  <Phone className="w-4 h-4" />
                  <span>(515) 721-3875</span>
                </a>
                <a
                  href="#estimates"
                  onClick={() => setMobileOpen(false)}
                  className="block text-center font-display text-sm tracking-wider bg-grass hover:bg-grass-light text-turf-dark font-bold px-6 py-3 rounded transition-all"
                >
                  FREE ESTIMATE
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
