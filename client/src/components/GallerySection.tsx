import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const galleryImages = [
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/lawn-fence_783c3c97.jpeg", alt: "Freshly mowed lawn with clean stripes and fence line" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/modern-home_b5403959.jpeg", alt: "Striped lawn in front of modern home" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/commercial-warehouse_5940c5cf.jpeg", alt: "Commercial property lawn maintenance" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/wooded-lot_2e1dadd7.jpeg", alt: "Mowed lawn weaving through mature trees" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/tree-grove_6bf56116.jpeg", alt: "Beautifully striped lawn leading into tree grove" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/commercial-hydrant_52e231a3.jpeg", alt: "Wide commercial lawn with precision stripes" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/truck-trailer_06d7b741.jpg", alt: "TA Mowing truck and trailer setup" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/backyard-stripes_75ec210d.jpeg", alt: "Backyard with beautiful diagonal stripes" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/stripes-truck_f306983e.jpeg", alt: "TA Mowing truck on freshly striped lawn" },
];

export default function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const navigateLightbox = (direction: number) => {
    if (lightbox === null) return;
    const next = (lightbox + direction + galleryImages.length) % galleryImages.length;
    setLightbox(next);
  };

  return (
    <>
      <section id="gallery" className="relative py-24 md:py-32 bg-turf" ref={ref}
        style={{ clipPath: "polygon(0 3%, 100% 0, 100% 100%, 0 100%)", marginTop: "-2rem", paddingTop: "5rem" }}
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 text-center"
          >
            <span className="font-display text-grass text-sm uppercase tracking-[0.3em] font-semibold">Real Properties. Real Results.</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase mt-3">Our Work Speaks<br /><span className="text-grass">For Itself</span></h2>
            <div className="w-16 h-1 bg-grass mt-4 mx-auto mb-4" />
            <p className="text-white/50 max-w-lg mx-auto text-base leading-relaxed">
              Every photo below is a real lawn we&apos;ve serviced in Central Iowa. No stock photos, no filters — just the quality we bring to every job.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3 mt-10">
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative overflow-hidden group cursor-pointer aspect-[4/3] rounded-lg"
                onClick={() => setLightbox(index)}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110" />
                <div className="absolute inset-0 bg-grass/0 group-hover:bg-grass/10 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>

          {/* Gallery CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-12"
          >
            <p className="text-white/50 mb-4 text-sm">Like what you see? Your lawn could look like this too.</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest bg-grass text-turf-dark px-8 py-4 hover:bg-grass-light transition-all duration-200 font-bold hover:translate-y-[-2px] hover:shadow-lg hover:shadow-grass/20 rounded-sm"
            >
              Get a Free Estimate <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10">
            <X size={32} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-grass/30 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <ChevronLeft className="text-white" size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-grass/30 rounded-full flex items-center justify-center transition-colors z-10"
          >
            <ChevronRight className="text-white" size={24} />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-display text-sm text-white/50 tracking-widest">
            {lightbox + 1} / {galleryImages.length}
          </div>
        </motion.div>
      )}
    </>
  );
}
