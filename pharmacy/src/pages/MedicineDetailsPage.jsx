import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  ShieldAlert,
  CheckCircle2,
  ShoppingCart,
  Plus,
  Minus,
  AlertTriangle,
  Info,
  ThermometerSnowflake,
  Pill,
  Scale,
  ChevronDown,
} from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { Footer } from '../components/Footer';
import { MedicineCard } from '../components/MedicineCard';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MEDICINES } from '../data/medicines';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import { getFallbackPackshot } from '../assets/packshots';

export function MedicineDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, openDrawer } = useCart();
  const { showToast } = useToast();

  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);

  const medicine = useMemo(() => MEDICINES.find((m) => m.id === id), [id]);

  // Alternatives sharing generic salt or same category for Price Compare
  const alternatives = useMemo(() => {
    if (!medicine) return [];
    const primarySalt = medicine.generic.split('+')[0].trim().toLowerCase();
    return MEDICINES.filter(
      (m) =>
        m.id !== medicine.id &&
        (m.generic.toLowerCase().includes(primarySalt) || m.category === medicine.category)
    ).slice(0, 4);
  }, [medicine]);

  const relatedMedicines = useMemo(() => {
    if (!medicine) return [];
    return MEDICINES.filter(
      (m) =>
        m.id !== medicine.id &&
        (m.category === medicine.category ||
          m.diseases.some((d) => medicine.diseases.includes(d)))
    ).slice(0, 4);
  }, [medicine]);

  if (!medicine) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <AppNavbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="font-display font-bold text-2xl text-slate-900">Medicine Not Found</h1>
          <p className="text-sm text-slate-600">
            The requested formulation could not be found in our static catalogue.
          </p>
          <Button onClick={() => navigate('/app')}>Back to Catalogue</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAdd = () => {
    addToCart(medicine, qty);
    showToast(`Added ${qty} × ${medicine.name} to cart`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(medicine, qty);
    openDrawer();
  };

  const medFaqs = [
    {
      q: `Is ${medicine.name} safe to take without a prescription?`,
      a: medicine.prescriptionRequired
        ? `No. ${medicine.name} (${medicine.generic}) is an Rx-only medication and requires a valid prescription and pharmacist verification before dispensing.`
        : `Yes, ${medicine.name} is generally dispensed over-the-counter (OTC) for short-term symptom relief, though consulting a pharmacist is always recommended.`,
    },
    {
      q: `How should I store ${medicine.name}?`,
      a: medicine.storage,
    },
    {
      q: `What if I miss a dose of ${medicine.name}?`,
      a: 'Take the missed dose as soon as you remember unless it is nearly time for your next scheduled dose. Never double-dose to catch up.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link
            to="/app"
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalogue
          </Link>
          <span>/</span>
          <span>{medicine.category}</span>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate">{medicine.name}</span>
        </div>

        {/* Disclaimer Banner */}
        <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-2.5 text-xs sm:text-sm text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Medical Disclaimer:</strong> For information only; consult a doctor or
            licensed pharmacist before starting or changing any medication.
          </span>
        </div>

        {/* Hero Product Card */}
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Image */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-emerald-50/40 rounded-2xl border border-slate-100 p-6 flex items-center justify-center min-h-[280px]">
            <img
              src={medicine.image}
              alt={`${medicine.name} ${medicine.packSize}`}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = getFallbackPackshot(medicine.form);
              }}
              className="w-full max-w-[280px] h-auto object-contain"
            />
          </div>

          {/* Info + Purchase */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {medicine.prescriptionRequired ? (
                  <Badge variant="red">
                    <ShieldAlert className="w-3.5 h-3.5" /> Rx Required
                  </Badge>
                ) : (
                  <Badge variant="green">
                    <CheckCircle2 className="w-3.5 h-3.5" /> OTC Medicine
                  </Badge>
                )}
                <Badge variant="teal">{medicine.form}</Badge>
                <Badge variant="blue">GST {medicine.gstPercent}%</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 ml-auto">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {medicine.rating} ({medicine.reviewsCount} reviews)
                </span>
              </div>

              <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                {medicine.name}
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div>
                  <span className="text-slate-500">Composition (Salt):</span>
                  <p className="font-semibold text-slate-900">{medicine.generic}</p>
                </div>
                <div>
                  <span className="text-slate-500">Strength &amp; Pack:</span>
                  <p className="font-semibold text-slate-900">
                    {medicine.strength} · {medicine.packSize}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Manufacturer:</span>
                  <p className="font-semibold text-slate-900">{medicine.manufacturer}</p>
                </div>
                <div>
                  <span className="text-slate-500">Batch / Expiry:</span>
                  <p className="font-semibold text-slate-900">
                    {medicine.batchNo} · Exp {medicine.expiryDate}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {medicine.diseases.map((dis) => (
                  <Link
                    key={dis}
                    to={`/app?disease=${encodeURIComponent(dis)}`}
                    className="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold transition-colors"
                  >
                    {dis}
                  </Link>
                ))}
              </div>
            </div>

            {/* Pricing + Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display font-extrabold text-3xl text-slate-900">
                    {formatCurrency(medicine.price)}
                  </span>
                  {medicine.mrp > medicine.price && (
                    <span className="text-sm text-slate-400 line-through">
                      MRP {formatCurrency(medicine.mrp)}
                    </span>
                  )}
                  {medicine.discount > 0 && (
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                      Save {medicine.discount}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-emerald-600 font-semibold mt-1">
                  In stock ({medicine.stock} packs available) · Inclusive of billing summary GST
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 h-11">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 h-full text-slate-600 hover:text-slate-900"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-bold text-slate-900">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(medicine.stock || 20, q + 1))}
                    className="px-3 h-full text-slate-600 hover:text-slate-900"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button size="lg" onClick={handleAdd}>
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </Button>
                <Button size="lg" variant="secondary" onClick={handleBuyNow}>
                  Quick Bill
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Clinical Information Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
                <Info className="w-5 h-5 text-emerald-600" /> Uses &amp; Indications
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">{medicine.uses}</p>

              <div className="pt-3 border-t border-slate-100">
                <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2 mb-2">
                  <Pill className="w-4 h-4 text-teal-600" /> How to Use &amp; General Dosage Guidance
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{medicine.howToUse}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
                <h3 className="font-display font-bold text-base text-slate-900 mb-3">
                  Possible Side Effects
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
                  {medicine.sideEffects.map((se) => (
                    <li key={se}>{se}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
                <h3 className="font-display font-bold text-base text-slate-900 mb-3">
                  Safety Precautions
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 list-disc pl-4">
                  {medicine.precautions.map((pr) => (
                    <li key={pr}>{pr}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Drug Interactions + Storage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
                <h3 className="font-display font-bold text-base text-slate-900 mb-3">
                  Known Drug Interactions
                </h3>
                <div className="flex flex-wrap gap-2">
                  {medicine.interactions.map((inter) => (
                    <span
                      key={inter}
                      className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {inter}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
                <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2 mb-2">
                  <ThermometerSnowflake className="w-4 h-4 text-blue-600" /> Storage Guidelines
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{medicine.storage}</p>
              </div>
            </div>

            {/* Medicine FAQs */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-card">
              <h3 className="font-display font-bold text-lg text-slate-900 mb-4">
                Patient FAQs for {medicine.name}
              </h3>
              <div className="space-y-2.5">
                {medFaqs.map((f, idx) => {
                  const open = openFaq === idx;
                  return (
                    <div key={f.q} className="border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? -1 : idx)}
                        className="w-full px-4 py-3 text-left text-sm font-semibold text-slate-800 flex justify-between items-center hover:bg-slate-50"
                      >
                        <span>{f.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${open ? 'rotate-180 text-emerald-600' : ''}`}
                        />
                      </button>
                      {open && <p className="px-4 pb-3 text-xs sm:text-sm text-slate-600">{f.a}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Price Compare & Salt Alternatives */}
          <aside className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
              <h3 className="font-display font-bold text-base text-slate-900 flex items-center gap-2 mb-1">
                <Scale className="w-4 h-4 text-blue-600" /> Price Compare &amp; Alternatives
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Compare comparable formulations in {medicine.category} or similar composition:
              </p>

              <div className="space-y-3">
                {alternatives.map((alt) => {
                  const diff = alt.price - medicine.price;
                  return (
                    <Link
                      key={alt.id}
                      to={`/app/medicine/${alt.id}`}
                      className="block p-3 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{alt.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{alt.generic}</p>
                          <p className="text-[11px] text-slate-400">{alt.manufacturer}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-slate-900">
                            {formatCurrency(alt.price)}
                          </p>
                          <span
                            className={`text-[10px] font-bold ${
                              diff < 0 ? 'text-emerald-600' : 'text-slate-500'
                            }`}
                          >
                            {diff < 0
                              ? `${formatCurrency(Math.abs(diff))} cheaper`
                              : diff > 0
                              ? `+${formatCurrency(diff)}`
                              : 'Same price'}
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </section>

        {/* Related Medicines */}
        {relatedMedicines.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display font-bold text-xl text-slate-900">
              Related Medicines
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedMedicines.map((rel) => (
                <MedicineCard key={rel.id} medicine={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MedicineDetailsPage;
