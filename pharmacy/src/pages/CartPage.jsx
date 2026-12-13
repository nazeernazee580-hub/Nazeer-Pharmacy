import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Bookmark,
  Tag,
  ArrowRight,
  ArrowLeft,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import { DUMMY_COUPONS } from '../data/landingData';

export function CartPage() {
  const {
    items,
    savedForLater,
    couponCode,
    bill,
    updateQuantity,
    removeFromCart,
    saveItemForLater,
    moveSavedToCart,
    removeSavedItem,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState(couponCode || '');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    showToast(res.message, res.ok ? 'success' : 'error');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              to="/app"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Continue Adding Medicines
            </Link>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Pharmacy Cart ({bill.itemCount} {bill.itemCount === 1 ? 'item' : 'items'})
            </h1>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-card">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-display font-bold text-xl text-slate-900">Your cart is empty</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Search our catalogue of 90+ medicines or click quick condition chips to begin billing.
            </p>
            <Button onClick={() => navigate('/app')}>Browse Medicines</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {bill.hasRxItems && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-start gap-3 text-xs sm:text-sm text-red-800">
                  <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Prescription (Rx) Items Detected</p>
                    <p className="text-red-700 mt-0.5">
                      One or more medicines require a valid prescription. You will be asked to
                      confirm prescription verification during billing.
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card divide-y divide-slate-100">
                {items.map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/app/medicine/${item.id}`}
                      className="w-24 h-24 rounded-2xl bg-slate-50 border border-slate-100 p-2 shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {item.prescriptionRequired ? (
                          <Badge variant="red">Rx Required</Badge>
                        ) : (
                          <Badge variant="green">OTC</Badge>
                        )}
                        <Badge variant="slate">GST {item.gstPercent}%</Badge>
                        <span className="text-xs text-slate-400">Batch: {item.batchNo}</span>
                      </div>

                      <Link
                        to={`/app/medicine/${item.id}`}
                        className="font-display font-bold text-base sm:text-lg text-slate-900 hover:text-emerald-600"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {item.generic} · {item.packSize}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 h-9">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2.5 h-full text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2.5 h-full text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            saveItemForLater(item.id);
                            showToast(`${item.name} moved to Saved for Later`, 'info');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-teal-700"
                        >
                          <Bookmark className="w-3.5 h-3.5" /> Save for later
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            removeFromCart(item.id);
                            showToast(`Removed ${item.name}`, 'info');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0 flex sm:flex-col justify-between items-baseline sm:items-end">
                      <div>
                        <p className="font-display font-bold text-lg text-slate-900">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                        {item.mrp > item.price && (
                          <p className="text-xs text-slate-400 line-through">
                            {formatCurrency(item.mrp * item.quantity)}
                          </p>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">
                        {formatCurrency(item.price)} / pack
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Bill Summary + Coupon */}
            <aside className="lg:col-span-4 space-y-4 sticky top-24">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Apply Coupon
                </h2>
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-xs font-bold uppercase outline-none focus:border-emerald-500"
                    />
                  </div>
                  <Button type="submit" size="sm" variant="secondary">
                    Apply
                  </Button>
                </form>
                <div className="space-y-1.5">
                  {DUMMY_COUPONS.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCouponInput(c.code);
                        const res = applyCoupon(c.code);
                        showToast(res.message, res.ok ? 'success' : 'error');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition-colors ${
                        couponCode === c.code
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-emerald-50/50'
                      }`}
                    >
                      <span className="font-bold">{c.code}</span>
                      <span>{c.label}</span>
                    </button>
                  ))}
                  {couponCode && (
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setCouponInput('');
                      }}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove applied coupon
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Bill Breakdown
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Total MRP</span>
                    <span>{formatCurrency(bill.mrpTotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Catalogue Discount</span>
                    <span>−{formatCurrency(bill.productSavings)}</span>
                  </div>
                  <div className="flex justify-between text-slate-800 font-medium pt-1 border-t border-slate-100">
                    <span>Subtotal</span>
                    <span>{formatCurrency(bill.subtotal)}</span>
                  </div>
                  {bill.couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Coupon ({bill.appliedCoupon?.code})</span>
                      <span>−{formatCurrency(bill.couponDiscount)}</span>
                    </div>
                  )}
                  {bill.gst5Amount > 0 && (
                    <div className="flex justify-between text-slate-600 text-xs">
                      <span>GST (5% on essential meds)</span>
                      <span>{formatCurrency(bill.gst5Amount)}</span>
                    </div>
                  )}
                  {bill.gst12Amount > 0 && (
                    <div className="flex justify-between text-slate-600 text-xs">
                      <span>GST (12% on OTC/wellness)</span>
                      <span>{formatCurrency(bill.gst12Amount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery / Handling Fee</span>
                    <span>
                      {bill.deliveryFee === 0 ? (
                        <span className="text-emerald-600 font-semibold">FREE</span>
                      ) : (
                        formatCurrency(bill.deliveryFee)
                      )}
                    </span>
                  </div>
                  {bill.deliveryFee > 0 && (
                    <p className="text-[11px] text-slate-400">
                      Add {formatCurrency(499 - bill.subtotal)} more for free handling.
                    </p>
                  )}

                  <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="font-display font-bold text-base text-slate-900">
                      Grand Total
                    </span>
                    <span className="font-display font-extrabold text-2xl text-emerald-700">
                      {formatCurrency(bill.grandTotal)}
                    </span>
                  </div>

                  {bill.totalSavings > 0 && (
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                      Total savings on this bill: {formatCurrency(bill.totalSavings)}
                    </div>
                  )}
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => navigate('/app/checkout')}
                >
                  Proceed to Billing <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </aside>
          </div>
        )}

        {/* Saved For Later Section */}
        {savedForLater.length > 0 && (
          <section className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card space-y-4">
            <h2 className="font-display font-bold text-lg text-slate-900">
              Saved For Later ({savedForLater.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedForLater.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-200 flex items-center gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl bg-slate-50 object-contain shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">{formatCurrency(item.price)}</p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => moveSavedToCart(item.id)}>
                        Move to Cart
                      </Button>
                      <button
                        type="button"
                        onClick={() => removeSavedItem(item.id)}
                        className="text-xs text-red-600 font-medium px-2"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CartPage;
