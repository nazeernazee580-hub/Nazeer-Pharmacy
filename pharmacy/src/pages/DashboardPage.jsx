import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  SearchX,
  Stethoscope,
  ArrowUpDown,
} from 'lucide-react';
import { AppNavbar } from '../components/AppNavbar';
import { FilterPanel } from '../components/FilterPanel';
import { MedicineCard } from '../components/MedicineCard';
import { MedicineCardSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { Footer } from '../components/Footer';
import { MEDICINES } from '../data/medicines';
import { DISEASES, QUICK_DISEASE_CHIPS } from '../data/diseases';
import { useDebounce } from '../hooks/useDebounce';

const MAX_PRICE_LIMIT = 700;
const PAGE_SIZE = 12;

const DEFAULT_FILTERS = {
  category: 'All',
  disease: 'All',
  manufacturer: 'All',
  form: 'All',
  rxType: 'All',
  maxPrice: MAX_PRICE_LIMIT,
  inStockOnly: false,
  minRating: 0,
  minDiscount: 0,
};

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || 'All',
    disease: searchParams.get('disease') || 'All',
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedQuery = useDebounce(searchQuery, 200);

  // Sync URL params if user navigates via Footer / SearchBar disease link
  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('category');
    const disParam = searchParams.get('disease');
    if (qParam !== null) setSearchQuery(qParam);
    if (catParam || disParam) {
      setFilters((prev) => ({
        ...prev,
        category: catParam || prev.category,
        disease: disParam || prev.disease,
      }));
    }
  }, [searchParams]);

  // Brief realistic skeleton transition when search/filter updates
  useEffect(() => {
    setIsLoading(true);
    setVisibleCount(PAGE_SIZE);
    const t = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(t);
  }, [debouncedQuery, filters, sortBy]);

  const categories = useMemo(
    () => Array.from(new Set(MEDICINES.map((m) => m.category))).sort(),
    []
  );
  const manufacturers = useMemo(
    () => Array.from(new Set(MEDICINES.map((m) => m.manufacturer))).sort(),
    []
  );
  const forms = useMemo(
    () => Array.from(new Set(MEDICINES.map((m) => m.form))).sort(),
    []
  );
  const diseaseOptions = useMemo(
    () => Array.from(new Set([...DISEASES.map((d) => d.name), ...MEDICINES.flatMap((m) => m.diseases)])).sort(),
    []
  );

  // Selected disease object (for displaying quick clinical context & relatedMedicineIds)
  const selectedDiseaseObj = useMemo(() => {
    if (filters.disease === 'All') return null;
    return DISEASES.find((d) => d.name.toLowerCase() === filters.disease.toLowerCase()) || null;
  }, [filters.disease]);

  const filteredMedicines = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    const matched = MEDICINES.filter((med) => {
      if (q) {
        const haystack = [
          med.name,
          med.generic,
          med.brand,
          med.category,
          med.manufacturer,
          ...med.diseases,
          ...med.symptoms,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (filters.category !== 'All' && med.category !== filters.category) return false;

      if (filters.disease !== 'All') {
        const dLower = filters.disease.toLowerCase();
        const linkedByDiseaseObj =
          selectedDiseaseObj && selectedDiseaseObj.relatedMedicineIds.includes(med.id);
        const directMatch =
          med.diseases.some((d) => d.toLowerCase().includes(dLower) || dLower.includes(d.toLowerCase())) ||
          med.symptoms.some((s) => s.toLowerCase().includes(dLower));
        if (!linkedByDiseaseObj && !directMatch) return false;
      }

      if (filters.manufacturer !== 'All' && med.manufacturer !== filters.manufacturer) return false;
      if (filters.form !== 'All' && med.form !== filters.form) return false;
      if (filters.rxType === 'Rx' && !med.prescriptionRequired) return false;
      if (filters.rxType === 'OTC' && med.prescriptionRequired) return false;
      if (filters.inStockOnly && med.stock <= 0) return false;
      if (filters.minRating > 0 && med.rating < filters.minRating) return false;
      if (filters.minDiscount > 0 && med.discount < filters.minDiscount) return false;
      if (med.price > filters.maxPrice) return false;

      return true;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'discount') sorted.sort((a, b) => b.discount - a.discount);
    else if (sortBy === 'name-az') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (q) {
      // Relevance: exact name / startsWith match first
      sorted.sort((a, b) => {
        const aStarts = a.name.toLowerCase().startsWith(q) ? 1 : 0;
        const bStarts = b.name.toLowerCase().startsWith(q) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        return b.reviewsCount - a.reviewsCount;
      });
    }

    return sorted;
  }, [debouncedQuery, filters, sortBy, selectedDiseaseObj]);

  const displayedMedicines = filteredMedicines.slice(0, visibleCount);
  const hasMore = visibleCount < filteredMedicines.length;

  const resetAll = () => {
    setSearchQuery('');
    setFilters(DEFAULT_FILTERS);
    setSortBy('relevance');
    setSearchParams({});
  };

  const handleChipClick = (diseaseName) => {
    setFilters((prev) => ({
      ...prev,
      disease: prev.disease === diseaseName ? 'All' : diseaseName,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppNavbar
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectDisease={(dName) => setFilters((prev) => ({ ...prev, disease: dName }))}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Quick Disease Chips Bar */}
        <section aria-label="Quick disease filters" className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-card">
          <div className="flex items-center gap-2 mb-2.5">
            <Stethoscope className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Quick Condition Filter
            </span>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, disease: 'All' }))}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filters.disease === 'All'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300'
              }`}
            >
              All Conditions
            </button>
            {QUICK_DISEASE_CHIPS.map((chip) => {
              const active = filters.disease === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-emerald-50/50 text-emerald-800 border-emerald-200/70 hover:bg-emerald-100/70'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {selectedDiseaseObj && (
            <div className="mt-3 p-3 rounded-xl bg-teal-50/70 border border-teal-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-bold text-teal-900">{selectedDiseaseObj.name}</p>
                <p className="text-teal-800/90 mt-0.5">{selectedDiseaseObj.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, disease: 'All' }))}
                className="self-start sm:self-center shrink-0 px-2.5 py-1 rounded-lg bg-white text-teal-700 font-semibold border border-teal-200 hover:bg-teal-50"
              >
                Clear Condition
              </button>
            </div>
          )}
        </section>

        {/* Main Grid: Sidebar + Catalogue */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-card">
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              categories={categories}
              diseases={diseaseOptions}
              manufacturers={manufacturers}
              forms={forms}
              maxPriceLimit={MAX_PRICE_LIMIT}
              onReset={resetAll}
            />
          </aside>

          {/* Product Area */}
          <section className="lg:col-span-9 space-y-4">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 shadow-card flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="w-4 h-4" /> Filters
                </Button>
                <p className="text-sm text-slate-600">
                  Showing{' '}
                  <strong className="text-slate-900">{filteredMedicines.length}</strong>{' '}
                  {filteredMedicines.length === 1 ? 'medicine' : 'medicines'}
                  {debouncedQuery && (
                    <span>
                      {' '}
                      for &ldquo;<strong className="text-emerald-700">{debouncedQuery}</strong>&rdquo;
                    </span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2.5 ml-auto">
                <div className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 h-9">
                  <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    aria-label="Sort medicines"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-slate-700 outline-none cursor-pointer"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="discount">Highest Discount</option>
                    <option value="name-az">Name: A to Z</option>
                  </select>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 p-0.5 bg-slate-50">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'grid' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'list' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Catalogue Results */}
            {isLoading ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                    : 'space-y-3'
                }
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <MedicineCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredMedicines.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-card">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <SearchX className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900">
                  No matching medicines found
                </h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Try clearing some filters or searching for another salt (e.g. Paracetamol,
                  Metformin, Pantoprazole) or condition (e.g. Fever, Diabetes).
                </p>
                <Button onClick={resetAll}>Reset All Filters</Button>
              </div>
            ) : (
              <>
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4'
                      : 'space-y-3'
                  }
                >
                  {displayedMedicines.map((med) => (
                    <MedicineCard key={med.id} medicine={med} viewMode={viewMode} />
                  ))}
                </div>

                {hasMore && (
                  <div className="pt-4 text-center">
                    <Button
                      variant="outline"
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    >
                      Load More ({filteredMedicines.length - visibleCount} remaining)
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display font-bold text-slate-900">Refine Results</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                categories={categories}
                diseases={diseaseOptions}
                manufacturers={manufacturers}
                forms={forms}
                maxPriceLimit={MAX_PRICE_LIMIT}
                onReset={resetAll}
              />
              <Button
                className="w-full mt-5"
                onClick={() => setMobileFilterOpen(false)}
              >
                Show {filteredMedicines.length} Medicines
              </Button>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default DashboardPage;
