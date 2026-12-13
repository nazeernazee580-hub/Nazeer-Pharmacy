import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  Receipt as ReceiptIcon,
  Search,
  SlidersHorizontal,
  Scale,
  ShoppingCart,
  CreditCard,
  Printer,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
  CheckCircle2,
  Pill,
  HeartPulse,
  Sparkles,
  Mail,
} from 'lucide-react';
import { LandingNavbar } from '../components/LandingNavbar';
import { Footer } from '../components/Footer';
import { SearchBar } from '../components/SearchBar';
import { Button } from '../components/ui/Button';
import {
  HERO_IMAGE,
  LANDING_CATEGORIES,
  FEATURES,
  HOW_IT_WORKS,
  TESTIMONIALS,
  FAQS,
} from '../data/landingData';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function AnimatedCounter({ target, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    let rafId;
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-card text-center"
    >
      <p className="font-display font-extrabold text-3xl sm:text-4xl text-emerald-600">
        {count.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="text-sm font-medium text-slate-600 mt-1.5">{label}</p>
    </div>
  );
}

const FEATURE_ICONS = {
  'smart-search': Search,
  filters: SlidersHorizontal,
  'price-compare': Scale,
  'one-click-cart': ShoppingCart,
  'instant-billing': CreditCard,
  'printable-receipt': Printer,
};

const STEP_ICONS = [Search, ShoppingCart, CreditCard, Printer];

export function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  const handleCategoryClick = (categoryName) => {
    const dest = `/app?category=${encodeURIComponent(categoryName)}`;
    navigate(isAuthenticated ? dest : '/login', { state: { from: { pathname: '/app', search: `?category=${encodeURIComponent(categoryName)}` } } });
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Subscribed! Monthly health & pharmacy updates will arrive soon (demo).', 'success');
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <LandingNavbar />

      <main className="flex-1">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          ref={heroRef}
          className="relative overflow-hidden bg-white pt-10 pb-20 sm:pt-16 sm:pb-28"
        >
          {/* Gradient Blobs */}
          <motion.div
            style={{ y: blobY }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-100/70 blur-3xl"
          />
          <motion.div
            style={{ y: blobY }}
            aria-hidden="true"
            className="pointer-events-none absolute top-20 -right-24 w-[420px] h-[420px] rounded-full bg-teal-100/60 blur-3xl"
          />

          {/* Floating Animated Medical Shapes */}
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden lg:flex absolute top-24 left-12 w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 items-center justify-center shadow-sm"
          >
            <Pill className="w-6 h-6" />
          </motion.div>

          <motion.div
            animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden lg:flex absolute bottom-16 left-20 w-10 h-10 rounded-full bg-blue-50 border border-blue-200 text-blue-600 items-center justify-center shadow-sm"
          >
            <HeartPulse className="w-5 h-5" />
          </motion.div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7 space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Trusted Clinical Dispensing &amp; Billing Platform
                </div>

                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight text-slate-900 leading-[1.1]">
                  Your Trusted Pharmacy,{' '}
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
                    Powered by Care
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                  Search 90+ curated Indian medicines by generic salt, brand, or disease—verify
                  prescriptions, compare prices, and print GST-ready A4 receipts in seconds.
                </p>

                {/* Hero Search Preview */}
                <div className="max-w-xl">
                  <SearchBar
                    redirectOnSubmit
                    placeholder='Try searching "fever", "paracetamol", "diabetes", or "asthma"...'
                  />
                  <p className="text-xs text-slate-400 mt-2">
                    Popular:{' '}
                    {['Fever', 'Paracetamol', 'Diabetes', 'Pantoprazole'].map((term) => (
                      <Link
                        key={term}
                        to={isAuthenticated ? `/app?q=${term}` : '/login'}
                        className="text-emerald-700 hover:underline font-medium mr-2.5"
                      >
                        {term}
                      </Link>
                    ))}
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <Link to={isAuthenticated ? '/app' : '/signup'}>
                    <Button size="lg">
                      Get Started Free <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link to={isAuthenticated ? '/app' : '/login'}>
                    <Button variant="outline" size="lg">
                      Explore Medicines
                    </Button>
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
                  {[
                    { icon: ShieldCheck, text: '100% Genuine Formulations' },
                    { icon: Clock, text: '24/7 Pharmacist Support' },
                    { icon: ReceiptIcon, text: 'Instant GST Billing' },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700"
                    >
                      <item.icon className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Right Column: Hero Image + Parallax Floating Card */}
              <motion.div
                style={{ y: heroImageY }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-5 relative"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-emerald-50 aspect-[4/4.3]">
                  <img
                    src={HERO_IMAGE}
                    alt="Licensed pharmacist organizing genuine medicines at Nazeer Pharmacy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-emerald-100 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                        Live Dispensary Ready
                      </p>
                      <p className="text-sm font-display font-bold text-slate-900">
                        90+ Medicines · 28 Conditions
                      </p>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">
                      Rx &amp; OTC
                    </span>
                  </div>
                </div>

                {/* Floating Capsule Pill Badge */}
                <motion.div
                  animate={{ y: [-6, 6, -6] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -top-5 -right-4 bg-white rounded-2xl px-4 py-3 shadow-soft border border-slate-100 items-center gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Batch &amp; Expiry</p>
                    <p className="text-[11px] text-slate-500">Auto-tracked on Invoice</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= ANIMATED STATS COUNTER ================= */}
        <section className="py-12 bg-[#ECFDF5] border-y border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <AnimatedCounter target={5000} suffix="+" label="Curated Medicines & Salts" />
              <AnimatedCounter target={200} suffix="+" label="Diseases & Conditions" />
              <AnimatedCounter target={50} suffix="k+" label="Patients & Clinics Served" />
              <AnimatedCounter target={99} suffix="%" label="Dispensing Satisfaction" />
            </div>
          </div>
        </section>

        {/* ================= CATEGORIES SECTION ================= */}
        <section id="categories" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Comprehensive Catalogue
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mt-2">
                Shop &amp; Dispense by Therapy Category
              </h2>
              <p className="text-slate-600 mt-3 text-sm sm:text-base">
                Browse 12 specialized medical categories covering everyday OTC wellness and chronic
                prescription care.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {LANDING_CATEGORIES.map((cat, idx) => (
                <motion.button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategoryClick(cat.name)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.03 }}
                  whileHover={{ y: -4 }}
                  className={`group text-left rounded-2xl border bg-gradient-to-br ${cat.color} p-4 shadow-card hover:shadow-soft transition-all`}
                >
                  <div className="h-24 w-full rounded-xl overflow-hidden bg-white/80 mb-3 border border-white">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">
                      {cat.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-1">{cat.subtitle}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section id="features" className="py-20 bg-[#ECFDF5]/65 border-y border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Built for Speed &amp; Accuracy
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mt-2">
                Everything a Modern Pharmacy Counter Needs
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((feat, idx) => {
                const Icon = FEATURE_ICONS[feat.id] || Pill;
                return (
                  <motion.div
                    key={feat.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-2xl border border-emerald-100 p-6 shadow-card hover:shadow-soft transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900">{feat.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{feat.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS (4 STEPS) ================= */}
        <section id="how-it-works" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Simple 4-Step Workflow
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mt-2">
                From Prescription Lookup to Printed GST Receipt
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS.map((item, idx) => {
                const Icon = STEP_ICONS[idx] || Search;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="relative p-6 rounded-2xl border border-slate-200/80 bg-white shadow-card"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-glow">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-extrabold text-2xl text-slate-200">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= TESTIMONIALS CAROUSEL ================= */}
        <section className="py-20 bg-[#ECFDF5]/60 border-y border-emerald-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Pharmacist &amp; Doctor Reviews
              </span>
              <h2 className="font-display font-bold text-3xl text-slate-900 mt-2">
                Trusted Across Clinical Dispensaries
              </h2>
            </div>

            <div className="relative bg-white rounded-3xl border border-emerald-100 shadow-soft p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonialIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="text-center space-y-4"
                >
                  <div className="flex justify-center gap-1 text-amber-400">
                    {Array.from({ length: TESTIMONIALS[testimonialIdx].rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-base sm:text-xl font-medium text-slate-800 leading-relaxed">
                    &ldquo;{TESTIMONIALS[testimonialIdx].quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-display font-bold text-slate-900">
                      {TESTIMONIALS[testimonialIdx].name}
                    </p>
                    <p className="text-xs text-teal-700 font-medium">
                      {TESTIMONIALS[testimonialIdx].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="p-2 rounded-xl border border-slate-200 hover:border-emerald-400 text-slate-600 hover:text-emerald-700"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex gap-2">
                  {TESTIMONIALS.map((t, i) => (
                    <button
                      key={t.name}
                      type="button"
                      aria-label={`View testimonial ${i + 1}`}
                      onClick={() => setTestimonialIdx(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === testimonialIdx ? 'w-7 bg-emerald-600' : 'w-2 bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                  className="p-2 rounded-xl border border-slate-200 hover:border-emerald-400 text-slate-600 hover:text-emerald-700"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FAQ ACCORDION & NEWSLETTER ================= */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* FAQ */}
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Common Questions
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mt-1 mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm text-slate-900 hover:bg-slate-50"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-emerald-600' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-700 p-7 text-white shadow-xl h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-2xl">
                    Stay Updated on Clinical Formulary Releases
                  </h3>
                  <p className="text-sm text-emerald-50/90 leading-relaxed">
                    Subscribe for quarterly generic drug updates, GST pharmacy checklists, and
                    product tips (demo newsletter).
                  </p>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="pharmacist@clinic.com"
                    aria-label="Newsletter email address"
                    className="w-full h-11 px-4 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm outline-none focus:ring-2 focus:ring-emerald-300"
                  />
                  <Button
                    type="submit"
                    variant="secondary"
                    className="w-full bg-white text-emerald-800 hover:bg-emerald-50 border-0"
                  >
                    Subscribe Now
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;
