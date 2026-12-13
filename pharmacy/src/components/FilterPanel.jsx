import React from 'react';
import { RotateCcw, SlidersHorizontal, Star } from 'lucide-react';
import { Button } from './ui/Button';

export function FilterPanel({
  filters,
  setFilters,
  categories,
  diseases,
  manufacturers,
  forms,
  maxPriceLimit = 700,
  onReset,
}) {
  const update = (key, val) => setFilters((prev) => ({ ...prev, [key]: val }));

  const activeCount = [
    filters.category !== 'All',
    filters.disease !== 'All',
    filters.manufacturer !== 'All',
    filters.form !== 'All',
    filters.rxType !== 'All',
    filters.inStockOnly,
    filters.minRating > 0,
    filters.minDiscount > 0,
    filters.maxPrice < maxPriceLimit,
  ].filter(Boolean).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <h2 className="font-display font-bold text-slate-900 text-base">Filters</h2>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        )}
      </div>

      {/* Prescription Type */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Prescription Type
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { value: 'All', label: 'All' },
            { value: 'OTC', label: 'OTC' },
            { value: 'Rx', label: 'Rx Only' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => update('rxType', opt.value)}
              className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all ${
                filters.rxType === opt.value
                  ? opt.value === 'Rx'
                    ? 'bg-red-50 border-red-300 text-red-700'
                    : 'bg-emerald-50 border-emerald-400 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="price-range-slider" className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Max Price
          </label>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
            Up to ₹{filters.maxPrice}
          </span>
        </div>
        <input
          id="price-range-slider"
          type="range"
          min={20}
          max={maxPriceLimit}
          step={10}
          value={filters.maxPrice}
          onChange={(e) => update('maxPrice', Number(e.target.value))}
          className="w-full med-slider cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>₹20</span>
          <span>₹{Math.round(maxPriceLimit / 2)}</span>
          <span>₹{maxPriceLimit}+</span>
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="filter-category" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Category
        </label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => update('category', e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:border-emerald-500 outline-none"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Disease / Condition */}
      <div>
        <label htmlFor="filter-disease" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Disease / Condition
        </label>
        <select
          id="filter-disease"
          value={filters.disease}
          onChange={(e) => update('disease', e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:border-emerald-500 outline-none"
        >
          <option value="All">All Conditions</option>
          {diseases.map((dis) => (
            <option key={dis} value={dis}>
              {dis}
            </option>
          ))}
        </select>
      </div>

      {/* Dosage Form */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Dosage Form
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => update('form', 'All')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${
              filters.form === 'All'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All
          </button>
          {forms.map((form) => (
            <button
              key={form}
              type="button"
              onClick={() => update('form', form)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                filters.form === form
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {form}
            </button>
          ))}
        </div>
      </div>

      {/* Brand / Manufacturer */}
      <div>
        <label htmlFor="filter-manufacturer" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Brand / Manufacturer
        </label>
        <select
          id="filter-manufacturer"
          value={filters.manufacturer}
          onChange={(e) => update('manufacturer', e.target.value)}
          className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:border-emerald-500 outline-none"
        >
          <option value="All">All Manufacturers</option>
          {manufacturers.map((mfg) => (
            <option key={mfg} value={mfg}>
              {mfg}
            </option>
          ))}
        </select>
      </div>

      {/* Rating & Discount */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="filter-rating" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Rating
          </label>
          <select
            id="filter-rating"
            value={filters.minRating}
            onChange={(e) => update('minRating', Number(e.target.value))}
            className="w-full h-9 px-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:border-emerald-500 outline-none"
          >
            <option value={0}>Any Rating</option>
            <option value={4.5}>4.5★ &amp; above</option>
            <option value={4.8}>4.8★ &amp; above</option>
          </select>
        </div>
        <div>
          <label htmlFor="filter-discount" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Discount
          </label>
          <select
            id="filter-discount"
            value={filters.minDiscount}
            onChange={(e) => update('minDiscount', Number(e.target.value))}
            className="w-full h-9 px-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:border-emerald-500 outline-none"
          >
            <option value={0}>Any Discount</option>
            <option value={10}>10% or more</option>
            <option value={15}>15% or more</option>
          </select>
        </div>
      </div>

      {/* Availability */}
      <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
        <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <Star className="w-3.5 h-3.5 text-emerald-600" /> In Stock Only
        </span>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => update('inStockOnly', e.target.checked)}
          className="w-4 h-4 rounded accent-emerald-600"
        />
      </label>

      {activeCount > 0 && (
        <Button variant="outline" size="sm" onClick={onReset} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  );
}

export default FilterPanel;
