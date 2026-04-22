import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trees, Scissors, Leaf, ArrowRight } from "lucide-react";

const LANDSCAPING_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/ta-landscaping-DvTKfHmnhyUnndBddSkRcQ.webp";
const LAWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/hero_cb903875.jpeg";
const FALL_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/ta-fall-cleanup-TocJxzVV2sANSbDEZJnopb.webp";

const services = [
  {
    title: "Landscaping",
    icon: Trees,
    image: LANDSCAPING_IMG,
    outcome: "A yard that turns heads — and adds real curb appeal.",
    description: "We design and install landscapes that look intentional, not accidental. From clean garden beds to trimmed shrubs and fresh mulch, we make your property look like it belongs in a magazine — without the magazine price tag.",
    items: ["Garden Design & Installation", "Mulching & Edging", "Shrub & Tree Trimming", "Flower Bed Maintenance"],
  },
  {
    title: "Lawn Maintenance",
    icon: Scissors,
    image: LAWN_IMG,
    outcome: "A consistently perfect lawn — every single week.",
    description: "No more worrying about when to mow, whether it looks even, or if the edges are clean. We show up on schedule, do the job right, and leave your lawn looking sharp every time. You get the results without the work.",
    items: ["Weekly / Bi-Weekly Mowing", "Precision Edging & Trimming", "Fertilization Programs", "Weed Control"],
  },
  {
    title: "Spring & Fall Cleanup",
    icon: Leaf,
    image: FALL_IMG,
    outcome: "Start and end every season with a property you're proud of.",
    description: "Leaves, debris, and dead growth pile up fast. Our seasonal cleanup service gets your yard ready for spring or battened down for winter — so your property always looks taken care of, not neglected.",
    items: ["Leaf Removal & Disposal", "Gutter Cleaning", "Debris Hauling", "Seasonal Bed Prep"],
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-20 md:py-28 bg-background" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <span className="font-display text-grass text-sm uppercase tracking-[0.3em] font-semibold">
            What We Offer
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase mt-3 leading-tight">
            Services Built for<br /><span className="text-grass">Real Results</span>
          </h2>
          <div className="w-16 h-1 bg-grass mt-4 mb-4" />
          <p className="text-white/50 max-w-xl text-base leading-relaxed">
            Every service we offer is designed around one goal: making your property look its absolute best with zero hassle on your end.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden bg-turf-light rounded-lg border border-white/5 hover:border-grass/30 transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative h-56 md:h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-turf-dark via-turf-dark/40 to-transparent" />
                <div className="absolute bottom-4 left-5 flex items-center gap-3">
                  <service.icon className="text-grass" size={28} />
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                {/* Outcome statement */}
                <p className="text-grass font-display text-sm uppercase tracking-wider font-semibold mb-3">
                  {service.outcome}
                </p>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="grid grid-cols-2 gap-2 mb-5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-grass rounded-full shrink-0" />
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-grass font-display text-xs uppercase tracking-widest font-semibold hover:gap-3 transition-all duration-200"
                >
                  Get a Free Estimate <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
