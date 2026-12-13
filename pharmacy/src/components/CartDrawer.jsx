import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Bookmark,
  Tag,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import { Button } from './ui/Button';
import { DUMMY_COUPONS } from '../data/landingData';

export function CartDrawer() {
  const {
    items,
    savedForLater,
    couponCode,
    bill,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
    saveItemForLater,
    moveSavedToCart,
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

  const handleNavigate = (path) => {
    closeDrawer();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Cart Drawer">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-slate-900 text-base">
                    Pharmacy Cart
                  </h2>
                  <p className="text-xs text-slate-500">{bill.itemCount} items selected</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {bill.hasRxItems && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Contains <strong>Rx (Prescription)</strong> medicines. Pharmacist verification
                    will be required at billing.
                  </span>
                </div>
              )}

              {items.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-display font-bold text-slate-900">Your cart is empty</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Add medicines from the catalogue to start billing and generate a GST receipt.
                  </p>
                  <Button size="sm" onClick={() => handleNavigate('/app')}>
                    Explore Medicines
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl bg-white border border-slate-100 object-contain shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate flex items-center gap-1.5">
                              {item.name}
                              {item.prescriptionRequired && (
                                <span className="px-1.5 rounded bg-red-50 text-red-600 text-[10px] font-bold border border-red-200">
                                  Rx
                                </span>
                              )}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {item.packSize} · GST {item.gstPercent}%
                            </p>
                          </div>
                          <p className="text-sm font-bold text-slate-900 shrink-0">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white h-7">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2 h-full text-slate-600 hover:text-slate-900"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2 h-full text-slate-600 hover:text-slate-900"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                saveItemForLater(item.id);
                                showToast(`${item.name} saved for later`, 'info');
                              }}
                              className="text-[11px] font-medium text-slate-500 hover:text-teal-700 inline-flex items-center gap-1"
                            >
                              <Bookmark className="w-3 h-3" /> Save
                            </button>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeFromCart(item.id)}
                              className="p-1 text-slate-400 hover:text-red-600"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Coupon Box */}
              {items.length > 0 && (
                <div className="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-2.5">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Coupon code (HEALTH10)"
                        className="w-full h-9 pl-8 pr-3 rounded-xl border border-slate-200 text-xs font-semibold uppercase outline-none focus:border-emerald-500"
                      />
                    </div>
                    <Button type="submit" size="sm" variant="secondary">
                      Apply
                    </Button>
                  </form>
                  <div className="flex flex-wrap gap-1.5">
                    {DUMMY_COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          setCouponInput(c.code);
                          const res = applyCoupon(c.code);
                          showToast(res.message, res.ok ? 'success' : 'error');
                        }}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                          couponCode === c.code
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-emerald-50/60'
                        }`}
                      >
                        {c.code}
                      </button>
                    ))}
                    {couponCode && (
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon();
                          setCouponInput('');
                        }}
                        className="text-[11px] text-red-600 font-semibold ml-auto"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Saved For Later */}
              {savedForLater.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Saved For Later ({savedForLater.length})
                  </p>
                  <div className="space-y-2">
                    {savedForLater.map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-800 truncate">{s.name}</p>
                          <p className="text-[11px] text-slate-500">{formatCurrency(s.price)}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => moveSavedToCart(s.id)}
                          className="h-7 px-2.5 text-[11px]"
                        >
                          Move to Cart
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50/80 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(bill.subtotal)}</span>
                  </div>
                  {bill.couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Coupon ({bill.appliedCoupon?.code})</span>
                      <span>−{formatCurrency(bill.couponDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Total GST (5% &amp; 12%)</span>
                    <span className="font-medium text-slate-800">{formatCurrency(bill.totalGst)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Handling / Delivery</span>
                    <span className="font-medium text-slate-800">
                      {bill.deliveryFee === 0 ? 'FREE' : formatCurrency(bill.deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-base font-display font-bold text-slate-900">
                    <span>Grand Total</span>
                    <span>{formatCurrency(bill.grandTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Button variant="outline" onClick={() => handleNavigate('/app/cart')}>
                    View Cart
                  </Button>
                  <Button onClick={() => handleNavigate('/app/checkout')}>
                    Billing <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default CartDrawer;
