import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, ClipboardCheck, CalendarCheck, Smile, Phone } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Tell Us About Your Property",
    desc: "Fill out the short form below or give us a call. Takes less than 2 minutes — just your address and what you need.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Get a Free, No-Pressure Quote",
    desc: "We'll review your property and send back a clear, honest estimate. No hidden fees. No obligation to book.",
  },
  {
    icon: CalendarCheck,
    number: "03",
    title: "Pick a Time That Works for You",
    desc: "We work around your schedule. Once you're ready, we'll lock in a date and show up on time.",
  },
  {
    icon: Smile,
    number: "04",
    title: "Enjoy a Lawn You're Proud Of",
    desc: "We do the work, you get the results. It really is that simple.",
  },
];

export default function EstimateSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="estimates" className="py-24 md:py-32 bg-background relative" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <span className="font-display text-grass text-sm tracking-[0.3em] uppercase font-semibold">
            It's Easier Than You Think
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase mt-3">
            From Estimate to<br /><span className="text-grass">Done in 4 Steps</span>
          </h2>
          <div className="w-16 h-1 bg-grass mx-auto mt-4 mb-4" />
          <p className="text-white/60 max-w-xl mx-auto text-base leading-relaxed">
            Getting a great-looking lawn shouldn&apos;t require a lot of effort on your end. Here&apos;s how simple it is to get started with TA Mowing.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-turf-light rounded-lg p-6 group hover:bg-turf transition-colors border border-white/5 hover:border-grass/20"
            >
              {/* Step number badge */}
              <div className="font-display text-5xl font-bold text-grass/10 absolute top-4 right-4 select-none">
                {step.number}
              </div>
              <step.icon className="w-9 h-9 text-grass mb-4" />
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-2 pr-8">
                {step.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center bg-grass/10 border border-grass/20 rounded-xl p-8 md:p-12"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase mb-3">
            Ready for a Lawn You&apos;ll Love?
          </h3>
          <p className="text-white/55 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            There&apos;s no risk and no commitment. Just reach out, get your free quote, and decide from there. We make it easy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:5157213875"
              className="font-display text-sm tracking-wider bg-grass hover:bg-grass-light text-turf-dark font-bold px-8 py-4 rounded-sm transition-all hover:shadow-lg hover:shadow-grass/20 uppercase inline-flex items-center justify-center gap-2 hover:translate-y-[-2px]"
            >
              <Phone className="w-4 h-4" />
              Call (515) 721-3875
            </a>
            <a
              href="#contact"
              className="font-display text-sm tracking-wider border-2 border-white/30 hover:border-grass text-white hover:text-grass font-bold px-8 py-4 rounded-sm transition-all uppercase"
            >
              Request a Free Estimate Online
            </a>
          </div>
          <p className="text-white/30 text-xs mt-5 font-display uppercase tracking-wider">Free estimates · No contracts · No pressure</p>
        </motion.div>
      </div>
    </section>
  );
}
