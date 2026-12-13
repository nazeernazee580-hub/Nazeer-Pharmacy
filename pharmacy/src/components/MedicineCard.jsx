import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Star, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import { getFallbackPackshot } from '../assets/packshots';

export function MedicineCard({ medicine, viewMode = 'grid' }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const outOfStock = medicine.stock <= 0;
  const lowStock = medicine.stock > 0 && medicine.stock < 40;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addToCart(medicine, qty);
    showToast(`Added ${qty} × ${medicine.name} to cart`, 'success');
    setQty(1);
  };

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = getFallbackPackshot(medicine.form);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-soft hover:border-emerald-200 transition-all p-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
      >
        <Link
          to={`/app/medicine/${medicine.id}`}
          className="w-full sm:w-32 h-32 rounded-xl bg-slate-50 border border-slate-100 overflow-hidden shrink-0 flex items-center justify-center"
        >
          <img
            src={medicine.image}
            alt={`${medicine.name} ${medicine.packSize}`}
            loading="lazy"
            onError={handleImgError}
            className="w-full h-full object-contain p-1.5"
          />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {medicine.prescriptionRequired ? (
              <Badge variant="red">
                <ShieldAlert className="w-3 h-3" /> Rx Required
              </Badge>
            ) : (
              <Badge variant="green">
                <CheckCircle2 className="w-3 h-3" /> OTC
              </Badge>
            )}
            <Badge variant="slate">{medicine.category}</Badge>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {medicine.rating} ({medicine.reviewsCount})
            </span>
          </div>

          <Link to={`/app/medicine/${medicine.id}`} className="group">
            <h3 className="font-display font-bold text-slate-900 text-base group-hover:text-emerald-600 transition-colors truncate">
              {medicine.name}{' '}
              <span className="text-xs font-medium text-slate-500">({medicine.packSize})</span>
            </h3>
          </Link>
          <p className="text-xs text-slate-600 mt-0.5 truncate">
            Salt: <span className="font-medium text-slate-800">{medicine.generic}</span> · {medicine.strength}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Mfr: {medicine.manufacturer} ·{' '}
            <span className={outOfStock ? 'text-red-600 font-semibold' : lowStock ? 'text-amber-600 font-semibold' : 'text-emerald-600 font-semibold'}>
              {outOfStock ? 'Out of Stock' : lowStock ? `Low Stock (${medicine.stock})` : `In Stock (${medicine.stock})`}
            </span>
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <div className="text-left sm:text-right">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-display font-bold text-slate-900">
                {formatCurrency(medicine.price)}
              </span>
              {medicine.mrp > medicine.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatCurrency(medicine.mrp)}
                </span>
              )}
            </div>
            {medicine.discount > 0 && (
              <span className="text-[11px] font-bold text-emerald-600">{medicine.discount}% OFF</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 h-9">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-2 h-full text-slate-600 hover:text-slate-900"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-xs font-bold text-slate-800 min-w-[20px] text-center">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(medicine.stock || 20, q + 1))}
                className="px-2 h-full text-slate-600 hover:text-slate-900"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <Button size="sm" onClick={handleAdd} disabled={outOfStock}>
              <ShoppingCart className="w-3.5 h-3.5" /> Add
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-soft hover:border-emerald-200 transition-all flex flex-col overflow-hidden group"
    >
      {/* Image + Badges */}
      <Link
        to={`/app/medicine/${medicine.id}`}
        className="relative block h-44 bg-gradient-to-br from-slate-50 to-emerald-50/30 p-3 overflow-hidden"
      >
        <img
          src={medicine.image}
          alt={`${medicine.name} packshot`}
          loading="lazy"
          onError={handleImgError}
          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          {medicine.prescriptionRequired ? (
            <Badge variant="red" className="shadow-sm">
              Rx Required
            </Badge>
          ) : (
            <Badge variant="green" className="shadow-sm">
              OTC
            </Badge>
          )}
        </div>
        {medicine.discount > 0 && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-bold shadow-sm">
            {medicine.discount}% OFF
          </span>
        )}
      </Link>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700 truncate">
              {medicine.category}
            </span>
            <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-600 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {medicine.rating}
            </span>
          </div>

          <Link to={`/app/medicine/${medicine.id}`}>
            <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-emerald-600 transition-colors line-clamp-1">
              {medicine.name}
            </h3>
          </Link>

          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1" title={medicine.generic}>
            {medicine.generic}
          </p>

          <p className="text-[11px] text-slate-500 mt-1 truncate">
            {medicine.strength} · {medicine.packSize}
          </p>
          <p className="text-[11px] text-slate-400 truncate">
            By {medicine.manufacturer}
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-base sm:text-lg font-display font-bold text-slate-900">
                {formatCurrency(medicine.price)}
              </span>
              {medicine.mrp > medicine.price && (
                <span className="ml-1.5 text-xs text-slate-400 line-through">
                  {formatCurrency(medicine.mrp)}
                </span>
              )}
            </div>
            <span
              className={`text-[11px] font-semibold ${
                outOfStock ? 'text-red-600' : lowStock ? 'text-amber-600' : 'text-emerald-600'
              }`}
            >
              {outOfStock ? 'Out of stock' : `${medicine.stock} in stock`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 h-9 shrink-0">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-2 h-full text-slate-600 hover:text-slate-900"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 text-xs font-bold text-slate-800 min-w-[18px] text-center">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(medicine.stock || 20, q + 1))}
                className="px-2 h-full text-slate-600 hover:text-slate-900"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={outOfStock}
              className="flex-1 h-9 rounded-xl text-xs"
            >
              <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default MedicineCard;
