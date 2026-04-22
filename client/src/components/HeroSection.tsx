import { motion } from "framer-motion";
import { ChevronDown, CheckCircle, Star } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/ta-hero-lawn-jUJNubhQMTbS35xePSc6Sc.webp";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Perfectly striped lawn in Central Iowa" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container pt-32 pb-20">
        <div className="max-w-2xl">
          {/* Social proof badge */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-grass/15 border border-grass/30 rounded-full px-4 py-2 mb-6"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="text-grass fill-grass" />
              ))}
            </div>
            <span className="font-display text-grass text-xs uppercase tracking-widest font-semibold">Trusted by Central Iowa Homeowners</span>
          </motion.div>

          {/* Main headline — result-focused */}
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase leading-[0.9]"
          >
            The Best-Looking
            <br />
            <span className="text-grass">Lawn on the Block.</span>
          </motion.h1>

          {/* Subheadline — specific, believable, benefit-driven */}
          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-white/75 text-lg md:text-xl mt-6 max-w-lg leading-relaxed"
          >
            Reliable mowing, landscaping, and seasonal cleanup for Central Iowa homeowners who want their property to stand out — without lifting a finger.
          </motion.p>

          {/* Quick trust bullets */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row gap-3 mt-6"
          >
            {[
              "Free estimates — no obligation",
              "Locally owned & operated",
              "Consistent, detail-oriented service",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle size={15} className="text-grass shrink-0" />
                <span className="text-white/70 text-sm">{item}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <a
              href="#contact"
              className="font-display text-base uppercase tracking-widest bg-grass text-turf-dark px-8 py-4 hover:bg-grass-light transition-all duration-200 font-bold text-center hover:translate-y-[-2px] hover:shadow-lg hover:shadow-grass/30 rounded-sm"
            >
              Get My Free Estimate
            </a>
            <a
              href="#services"
              className="font-display text-base uppercase tracking-widest border-2 border-white/30 text-white px-8 py-4 hover:border-grass hover:text-grass transition-all duration-200 font-semibold text-center rounded-sm"
            >
              See Our Services
            </a>
          </motion.div>

          {/* Urgency nudge */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="text-white/40 text-xs mt-4 font-display uppercase tracking-wider"
          >
            No contracts. No hassle. Just a great-looking lawn.
          </motion.p>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#services" aria-label="Scroll down">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="cursor-pointer">
            <ChevronDown className="text-white/50 hover:text-grass transition-colors" size={28} />
          </motion.div>
        </a>
      </motion.div>

      {/* Bottom diagonal cut */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-background" style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }} />
    </section>
  );
}
