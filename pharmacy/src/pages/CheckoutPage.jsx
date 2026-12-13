import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Stethoscope,
  FileText,
  ShieldAlert,
  Banknote,
  Smartphone,
  CreditCard,
  Landmark,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Lock,
} from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { Footer } from '../components/Footer';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';

const PAYMENT_METHODS = [
  { id: 'UPI', label: 'UPI / QR Pay', icon: Smartphone, desc: 'GPay, PhonePe, Paytm (Dummy QR)' },
  { id: 'Card', label: 'Credit / Debit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
  { id: 'Cash', label: 'Cash at Counter', icon: Banknote, desc: 'Pay cash on pickup/delivery' },
  { id: 'NetBanking', label: 'Net Banking', icon: Landmark, desc: 'HDFC, ICICI, SBI, Axis' },
];

function ConfettiBurst() {
  const pieces = Array.from({ length: 24 }).map((_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    const distance = 65 + (i % 3) * 35;
    const colors = ['#10B981', '#0D9488', '#2563EB', '#F59E0B', '#EC4899'];
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      color: colors[i % colors.length],
      rotate: i * 35,
    };
  });

  return (
    <div className="relative flex items-center justify-center">
      {pieces.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: 1, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          style={{ backgroundColor: p.color }}
          className="absolute w-2.5 h-2.5 rounded-sm pointer-events-none"
        />
      ))}
    </div>
  );
}

function DummyUpiQR() {
  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      if (corner || (r * 5 + c * 3) % 2 === 0) {
        cells.push({ r, c });
      }
    }
  }
  return (
    <svg viewBox="0 0 90 90" className="w-32 h-32 mx-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-sm" aria-label="Dummy UPI QR code">
      {cells.map((cell, idx) => (
        <rect key={idx} x={cell.c * 10} y={cell.r * 10} width={8.5} height={8.5} rx={1.5} fill="#0F172A" />
      ))}
    </svg>
  );
}

export function CheckoutPage() {
  const { items, bill, createOrder, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    age: '',
    doctorName: '',
    prescriptionNumber: '',
    notes: '',
  });
  const [rxVerified, setRxVerified] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', holder: '' });
  const [bank, setBank] = useState('HDFC Bank');
  const [errors, setErrors] = useState({});
  const [payStage, setPayStage] = useState('idle'); // 'idle' | 'processing' | 'success'

  if (items.length === 0 && payStage === 'idle') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <AppNavbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
          <h1 className="font-display font-bold text-2xl text-slate-900">
            No items to bill
          </h1>
          <p className="text-sm text-slate-600">
            Add medicines to your cart before proceeding to checkout.
          </p>
          <Button onClick={() => navigate('/app')}>Back to Medicines</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const validate = () => {
    const next = {};
    if (!customer.name.trim()) next.name = 'Patient / Customer name is required.';
    if (!customer.phone.trim() || customer.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Enter a valid phone number.';
    }
    if (bill.hasRxItems && !rxVerified) {
      next.rxVerified = 'Pharmacist must verify the prescription before dispensing Rx medicines.';
    }
    if (paymentMethod === 'Card') {
      if (card.number.replace(/\s/g, '').length < 12) next.cardNumber = 'Enter valid card digits.';
      if (card.expiry.length < 5) next.cardExpiry = 'MM/YY required.';
      if (card.cvv.length < 3) next.cardCvv = '3-digit CVV required.';
      if (!card.holder.trim()) next.cardHolder = 'Cardholder name required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePayNow = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix highlighted billing details.', 'error');
      return;
    }

    setPayStage('processing');

    setTimeout(() => {
      const order = createOrder({
        customer,
        paymentMethod,
        rxVerified,
        pharmacistName: user?.name || 'Chief Pharmacist',
        items,
        bill,
      });

      setPayStage('success');

      setTimeout(() => {
        clearCart();
        showToast(`Payment successful! Invoice ${order.invoiceNo} generated.`, 'success');
        navigate(`/app/receipt/${order.orderId}`, { replace: true });
      }, 1250);
    }, 1850);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <Link
            to="/app/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
          </Link>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Clinical Billing &amp; Checkout
          </h1>
        </div>

        <form onSubmit={handlePayNow} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" noValidate>
          {/* Left: Patient Details + Rx Verification + Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer & Doctor Form */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-900">
                Patient &amp; Prescriber Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Patient / Customer Name"
                  icon={User}
                  value={customer.name}
                  onChange={(e) => setCustomer((c) => ({ ...c, name: e.target.value }))}
                  error={errors.name}
                  placeholder="Rohan Verma"
                  required
                />
                <Input
                  label="Mobile Number"
                  type="tel"
                  icon={Phone}
                  value={customer.phone}
                  onChange={(e) => setCustomer((c) => ({ ...c, phone: e.target.value }))}
                  error={errors.phone}
                  placeholder="+91 98200 11223"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  label="Age (Years)"
                  type="number"
                  min={0}
                  max={120}
                  value={customer.age}
                  onChange={(e) => setCustomer((c) => ({ ...c, age: e.target.value }))}
                  placeholder="34"
                />
                <Input
                  label="Doctor Name"
                  icon={Stethoscope}
                  value={customer.doctorName}
                  onChange={(e) => setCustomer((c) => ({ ...c, doctorName: e.target.value }))}
                  placeholder="Dr. K. Nair"
                />
                <Input
                  label="Prescription No."
                  icon={FileText}
                  value={customer.prescriptionNumber}
                  onChange={(e) =>
                    setCustomer((c) => ({ ...c, prescriptionNumber: e.target.value }))
                  }
                  placeholder="RX-2026-104"
                />
              </div>

              <div>
                <label htmlFor="billing-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Dosage / Counter Notes (Optional)
                </label>
                <textarea
                  id="billing-notes"
                  rows={2}
                  value={customer.notes}
                  onChange={(e) => setCustomer((c) => ({ ...c, notes: e.target.value }))}
                  placeholder="e.g., Patient advised to take Pantoprazole before breakfast"
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* Rx Verification Gate */}
            {bill.hasRxItems && (
              <div className="bg-red-50 rounded-3xl border border-red-200 p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-base text-red-900">
                      Mandatory Rx Compliance Check
                    </h3>
                    <p className="text-xs sm:text-sm text-red-800 mt-0.5">
                      Your order includes Schedule H / Rx medicines. Confirm that a valid physical
                      or digital prescription has been inspected before payment.
                    </p>
                  </div>
                </div>

                <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-red-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rxVerified}
                    onChange={(e) => {
                      setRxVerified(e.target.checked);
                      if (errors.rxVerified) setErrors((er) => ({ ...er, rxVerified: '' }));
                    }}
                    className="w-4 h-4 rounded accent-red-600"
                  />
                  <span className="text-sm font-semibold text-slate-900">
                    Prescription verified by licensed pharmacist ({user?.name || 'Pharmacist'})
                  </span>
                </label>
                {errors.rxVerified && (
                  <p className="text-xs font-bold text-red-700">{errors.rxVerified}</p>
                )}
              </div>
            )}

            {/* Payment Method */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-900">
                Payment Method (Dummy)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((pm) => {
                  const selected = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                        selected
                          ? 'bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          selected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <pm.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{pm.label}</p>
                        <p className="text-[11px] text-slate-500">{pm.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Conditional Payment Details */}
              {paymentMethod === 'UPI' && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-2.5">
                  <DummyUpiQR />
                  <p className="text-xs font-bold text-slate-800">
                    UPI ID: nazeerpharmacy.demo@okaxis
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Dummy QR preview — click &ldquo;Pay Now&rdquo; below to simulate instant UPI confirmation.
                  </p>
                </div>
              )}

              {paymentMethod === 'Card' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <Input
                    label="Card Number"
                    value={card.number}
                    onChange={(e) => setCard((c) => ({ ...c, number: formatCardNumber(e.target.value) }))}
                    error={errors.cardNumber}
                    placeholder="4532 8810 2290 1124"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label="Expiry (MM/YY)"
                      value={card.expiry}
                      onChange={(e) => setCard((c) => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                      error={errors.cardExpiry}
                      placeholder="08/28"
                    />
                    <Input
                      label="CVV"
                      type="password"
                      maxLength={4}
                      value={card.cvv}
                      onChange={(e) => setCard((c) => ({ ...c, cvv: e.target.value.replace(/\D/g, '') }))}
                      error={errors.cardCvv}
                      placeholder="123"
                    />
                  </div>
                  <Input
                    label="Cardholder Name"
                    value={card.holder}
                    onChange={(e) => setCard((c) => ({ ...c, holder: e.target.value }))}
                    error={errors.cardHolder}
                    placeholder="ROHAN VERMA"
                  />
                </div>
              )}

              {paymentMethod === 'NetBanking' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <label htmlFor="bank-select" className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                    Select Bank (Dummy)
                  </label>
                  <select
                    id="bank-select"
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm"
                  >
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {paymentMethod === 'Cash' && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900">
                  Collect <strong>{formatCurrency(bill.grandTotal)}</strong> in cash at the
                  dispensing counter and hand over the printed GST receipt.
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5 sticky top-24 bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-slate-900">
              Order Summary ({bill.itemCount} items)
            </h2>

            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 pr-1">
              {items.map((item) => (
                <div key={item.id} className="py-2.5 flex justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 truncate">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-slate-500">
                      GST {item.gstPercent}% · {item.packSize}
                    </p>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatCurrency(bill.subtotal)}</span>
              </div>
              {bill.couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon ({bill.appliedCoupon?.code})</span>
                  <span>−{formatCurrency(bill.couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Total GST (5% &amp; 12%)</span>
                <span>{formatCurrency(bill.totalGst)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Handling Fee</span>
                <span>{bill.deliveryFee === 0 ? 'FREE' : formatCurrency(bill.deliveryFee)}</span>
              </div>
              <div className="pt-2.5 border-t border-slate-200 flex justify-between items-baseline">
                <span className="font-display font-bold text-base text-slate-900">Payable</span>
                <span className="font-display font-extrabold text-2xl text-emerald-700">
                  {formatCurrency(bill.grandTotal)}
                </span>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full">
              <Lock className="w-4 h-4" /> Pay Now {formatCurrency(bill.grandTotal)}
            </Button>
          </aside>
        </form>
      </main>

      {/* Payment Processing & Success Overlay */}
      <AnimatePresence>
        {payStage !== 'idle' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl space-y-4"
            >
              {payStage === 'processing' ? (
                <>
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    Processing {paymentMethod} Payment...
                  </h3>
                  <p className="text-xs text-slate-500">
                    Generating GST invoice, batch allocation, and transaction ID.
                  </p>
                </>
              ) : (
                <>
                  <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                    <ConfettiBurst />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-glow"
                    >
                      <CheckCircle2 className="w-9 h-9" />
                    </motion.div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    Payment Confirmed!
                  </h3>
                  <p className="text-xs text-slate-600">
                    Redirecting to your printable A4 GST pharmacy receipt...
                  </p>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default CheckoutPage;
