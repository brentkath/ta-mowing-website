import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Send, MapPin, Phone, Mail, CheckCircle, AlertCircle, Loader2, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function ContactSection() {
  const sectionRef = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const submitContact = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      formRef.current?.reset();
      setTimeout(() => setSubmitted(false), 8000);
    },
    onError: (err) => {
      setServerError("Something went wrong. Please try calling us directly at (515) 721-3875.");
      console.error("Contact form error:", err);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const fd = new FormData(formRef.current);
    const firstName = (fd.get("firstName") as string || "").trim();
    const lastName = (fd.get("lastName") as string || "").trim();
    const email = (fd.get("email") as string || "").trim();
    const phone = (fd.get("phone") as string || "").trim();
    const service = (fd.get("service") as string || "").trim();
    const message = (fd.get("message") as string || "").trim();

    const newErrors: Record<string, string> = {};
    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setServerError("");
    submitContact.mutate({ firstName, lastName, email, phone, service, message });
  };

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => { const next = { ...prev }; delete next[field]; return next; });
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-turf-dark/50 border px-4 py-3 rounded-lg text-white placeholder:text-white/30 focus:border-grass focus:outline-none transition-colors ${
      errors[field] ? "border-red-500" : "border-white/10"
    }`;

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-turf"
      ref={sectionRef}
      style={{ clipPath: "polygon(0 3%, 100% 0, 100% 100%, 0 100%)", marginTop: "-2rem", paddingTop: "5rem" }}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-grass text-sm uppercase tracking-[0.3em] font-semibold">Request a Free Estimate</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase mt-3 leading-tight">
              Let&apos;s Get Your<br /><span className="text-grass">Lawn Looking Right</span>
            </h2>
            <div className="w-16 h-1 bg-grass mt-4 mb-6" />

            <p className="text-white/65 leading-relaxed mb-4 max-w-md">
              Fill out the form and we&apos;ll get back to you quickly with a free, no-obligation estimate. There&apos;s no commitment required — just honest pricing and straightforward service.
            </p>
            <p className="text-white/50 leading-relaxed mb-10 max-w-md text-sm">
              Prefer to talk? Give us a call directly. We&apos;re real people, not a call center, and we&apos;re happy to answer any questions you have before you decide.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-grass/10 border border-grass/20 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="text-grass" size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider font-display">Call or Text</p>
                  <a href="tel:5157213875" className="text-white hover:text-grass transition-colors font-medium">(515) 721-3875</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-grass/10 border border-grass/20 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="text-grass" size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider font-display">Email</p>
                  <a href="mailto:tamowing28@gmail.com" className="text-white hover:text-grass transition-colors">tamowing28@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-grass/10 border border-grass/20 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="text-grass" size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider font-display">Service Area</p>
                  <p className="text-white">Central Iowa & Surrounding Areas</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-grass/10 border border-grass/20 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="text-grass" size={20} />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider font-display">Response Time</p>
                  <p className="text-white">We typically respond within 24 hours</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center h-full min-h-[400px] border border-grass/30 bg-grass/5 rounded-xl p-8 text-center"
                >
                  <CheckCircle className="text-grass mb-4" size={56} />
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase mb-3">You&apos;re All Set!</h3>
                  <p className="text-white/60 max-w-sm leading-relaxed">
                    We&apos;ve received your request and will be in touch shortly with your free estimate. We appreciate you reaching out!
                  </p>
                  <p className="text-white/35 text-xs mt-4 font-display uppercase tracking-wider">
                    Questions? Call (515) 721-3875
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 bg-turf-dark/30 border border-white/5 rounded-xl p-6 md:p-8"
                >
                  <p className="text-white/40 text-xs font-display uppercase tracking-wider mb-2">All fields marked * are required</p>

                  {serverError && (
                    <div className="flex items-start gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                      <AlertCircle className="text-red-400 shrink-0 mt-0.5" size={16} />
                      <p className="text-red-400 text-sm">{serverError}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">First Name *</label>
                      <input type="text" name="firstName" onChange={() => clearError("firstName")} className={inputClass("firstName")} placeholder="First name" />
                      {errors.firstName && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">Last Name *</label>
                      <input type="text" name="lastName" onChange={() => clearError("lastName")} className={inputClass("lastName")} placeholder="Last name" />
                      {errors.lastName && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.lastName}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">Email *</label>
                      <input type="email" name="email" onChange={() => clearError("email")} className={inputClass("email")} placeholder="your@email.com" />
                      {errors.email && <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>}
                    </div>
                    <div>
                      <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">Phone <span className="text-white/25 normal-case font-sans tracking-normal">(optional)</span></label>
                      <input type="tel" name="phone" className="w-full bg-turf-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-grass focus:outline-none transition-colors" placeholder="(___) ___-____" />
                    </div>
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">What Service Do You Need?</label>
                    <select name="service" className="w-full bg-turf-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-grass focus:outline-none transition-colors appearance-none">
                      <option value="">Select a service (optional)</option>
                      <option value="Landscaping">Landscaping</option>
                      <option value="Lawn Maintenance">Lawn Maintenance</option>
                      <option value="Spring & Fall Cleanup">Spring &amp; Fall Cleanup</option>
                      <option value="Other / Not Sure">Other / Not Sure</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-display text-xs uppercase tracking-wider text-white/50 mb-1.5 block">Tell Us About Your Property</label>
                    <textarea name="message" rows={4} className="w-full bg-turf-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:border-grass focus:outline-none transition-colors resize-none" placeholder="Property size, current condition, any specific concerns or requests..." />
                  </div>

                  <button
                    type="submit"
                    disabled={submitContact.isPending}
                    className="w-full font-display text-base uppercase tracking-widest bg-grass text-turf-dark px-8 py-4 rounded-lg hover:bg-grass-light transition-all duration-200 font-bold flex items-center justify-center gap-3 hover:translate-y-[-2px] hover:shadow-lg hover:shadow-grass/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {submitContact.isPending ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Sending Your Request...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Request My Free Estimate
                      </>
                    )}
                  </button>
                  <p className="text-white/25 text-xs text-center font-display uppercase tracking-wider">No obligation · We respond within 24 hours</p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
