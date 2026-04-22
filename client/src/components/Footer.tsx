import { Instagram, Facebook, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663357755248/DSNLr3r4oMktdJc4JEdMHP/ta-mowing-logo_4ca1faa5.jpeg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-turf-dark border-t border-white/5">
      {/* Top CTA strip */}
      <div className="bg-grass/10 border-b border-grass/15">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/70 text-sm font-display uppercase tracking-wider">
            Ready for a lawn you&apos;re proud of?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest bg-grass text-turf-dark px-6 py-2.5 hover:bg-grass-light transition-all font-bold rounded-sm"
          >
            Get a Free Estimate <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO} alt="TA Mowing" className="h-12 w-12 rounded-full object-cover border-2 border-grass/30" />
              <div>
                <span className="font-display text-xl font-bold tracking-wider text-white block">TA MOWING</span>
                <span className="text-grass text-[10px] tracking-[0.2em] font-medium block -mt-0.5">& LAWNCARE SERVICES · EST. 2023</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-5">
              Locally owned and operated in Central Iowa. We take pride in every property we touch — from weekly mowing to full seasonal cleanups and landscaping projects.
            </p>
            <div className="space-y-2">
              <a href="tel:5157213875" className="flex items-center gap-2 text-white/50 hover:text-grass transition-colors text-sm">
                <Phone size={14} className="text-grass" />
                (515) 721-3875
              </a>
              <a href="mailto:tamowing28@gmail.com" className="flex items-center gap-2 text-white/50 hover:text-grass transition-colors text-sm">
                <Mail size={14} className="text-grass" />
                tamowing28@gmail.com
              </a>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <MapPin size={14} className="text-grass" />
                Central Iowa & Surrounding Areas
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-grass font-semibold mb-4">
              Services
            </h4>
            <div className="space-y-2">
              {[
                "Lawn Maintenance",
                "Landscaping",
                "Spring Cleanup",
                "Fall Cleanup",
              ].map((service) => (
                <a key={service} href="#services" className="block text-white/50 hover:text-grass transition-colors text-sm">
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links & Social */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-widest text-grass font-semibold mb-4">
              Quick Links
            </h4>
            <div className="space-y-2 mb-6">
              {[
                { label: "About Us", href: "#about" },
                { label: "Our Work", href: "#gallery" },
                { label: "Get an Estimate", href: "#estimates" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a key={link.href} href={link.href} className="block text-white/50 hover:text-grass transition-colors text-sm">
                  {link.label}
                </a>
              ))}
            </div>
            <h4 className="font-display text-sm uppercase tracking-widest text-grass font-semibold mb-3">
              Follow Us
            </h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-grass hover:border-grass transition-all group" aria-label="Instagram">
                <Instagram size={18} className="text-white/60 group-hover:text-turf-dark" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-grass hover:border-grass transition-all group" aria-label="Facebook">
                <Facebook size={18} className="text-white/60 group-hover:text-turf-dark" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {currentYear} TA Mowing & Lawncare Services. All rights reserved.
          </p>
          <p className="text-white/20 text-xs font-display uppercase tracking-wider">
            Locally Owned · Central Iowa · Est. 2023
          </p>
        </div>
      </div>
    </footer>
  );
}
