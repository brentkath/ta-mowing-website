import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Shield, ThumbsUp, Clock } from "lucide-react";

const TRUCK_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/truck-sunset_80626684.jpeg";
const STRIPES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/stripes-truck_f306983e.jpeg";

const highlights = [
  { icon: MapPin, label: "Central Iowa Based", detail: "We live and work in the same communities we serve." },
  { icon: Shield, label: "Fully Insured", detail: "Your property is protected on every visit." },
  { icon: ThumbsUp, label: "Satisfaction First", detail: "We don't leave until the job looks right." },
  { icon: Clock, label: "Reliable & On-Time", detail: "We show up when we say we will, every time." },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-turf"
      ref={ref}
      style={{
        clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
        marginTop: "-3rem",
        paddingTop: "6rem",
        paddingBottom: "6rem",
        marginBottom: "-3rem",
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={STRIPES_IMG}
                alt="TA Mowing truck and freshly striped lawn"
                className="w-full h-72 md:h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 right-4 md:right-8 w-44 md:w-56 h-32 md:h-44 border-4 border-grass shadow-2xl shadow-black/40 rounded-lg overflow-hidden">
                <img src={TRUCK_IMG} alt="Work truck at sunset" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-grass/30 rounded-lg -z-0" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="font-display text-grass text-sm uppercase tracking-[0.3em] font-semibold">
              Who We Are
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white uppercase mt-3 leading-tight">
              Local. Reliable. <span className="text-grass">Detail-Obsessed.</span>
            </h2>
            <div className="w-16 h-1 bg-grass mt-4 mb-6" />

            <p className="text-white/70 leading-relaxed mb-4">
              TA Mowing & Lawncare Services was founded in 2023 right here in Central Iowa. We&apos;re not a franchise, not a call center, and not a crew that rushes through your yard to get to the next job. We&apos;re a local operation that takes real pride in the work we put out.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              What sets us apart is simple: we actually care how your lawn looks when we leave. We pay attention to the details — clean edges, consistent lines, no missed spots — because we know that&apos;s what makes the difference between a yard that looks okay and one that makes your neighbors stop and stare.
            </p>

            {/* Why Choose Us grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 bg-turf-dark/50 p-4 rounded-lg border border-white/5"
                >
                  <h.icon className="w-5 h-5 text-grass shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white text-sm font-semibold">{h.label}</p>
                    <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{h.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
