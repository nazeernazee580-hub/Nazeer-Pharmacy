import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, Pill, Stethoscope, ArrowRight } from 'lucide-react';
import { MEDICINES } from '../data/medicines';
import { DISEASES } from '../data/diseases';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { formatCurrency } from '../utils/formatCurrency';

function HighlightText({ text = '', query = '' }) {
  const clean = query.trim();
  if (!clean) return <>{text}</>;
  const regex = new RegExp(`(${clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = String(text).split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-emerald-100 text-emerald-900 font-semibold rounded px-0.5">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchBar({
  value = '',
  onChange,
  onSelectDisease,
  placeholder = 'Search medicines, salts (Paracetamol, Metformin), diseases (Fever)...',
  className = '',
  redirectOnSubmit = false,
}) {
  const [internalQuery, setInternalQuery] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useLocalStorage('medicare_plus_recent_searches', [
    'fever',
    'paracetamol',
    'diabetes',
    'pantoprazole',
  ]);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  const currentQuery = onChange ? value : internalQuery;
  const debouncedQuery = useDebounce(currentQuery, 180);

  const setQuery = (next) => {
    if (onChange) {
      onChange(next);
    } else {
      setInternalQuery(next);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const saveRecent = (term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  const suggestions = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return { medicines: [], diseases: [] };

    const matchedDiseases = DISEASES.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.commonSymptoms.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 4);

    const matchedMedicines = MEDICINES.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.diseases.some((d) => d.toLowerCase().includes(q)) ||
        m.symptoms.some((s) => s.toLowerCase().includes(q))
    ).slice(0, 6);

    return { medicines: matchedMedicines, diseases: matchedDiseases };
  }, [debouncedQuery]);

  const flatOptions = useMemo(() => {
    const list = [];
    suggestions.diseases.forEach((d) => list.push({ type: 'disease', item: d }));
    suggestions.medicines.forEach((m) => list.push({ type: 'medicine', item: m }));
    return list;
  }, [suggestions]);

  const handleSelectOption = (option) => {
    setIsOpen(false);
    setActiveIndex(-1);
    if (option.type === 'disease') {
      saveRecent(option.item.name);
      if (onSelectDisease) {
        onSelectDisease(option.item.name);
      } else {
        navigate(`/app?disease=${encodeURIComponent(option.item.name)}`);
      }
    } else {
      saveRecent(option.item.name);
      navigate(`/app/medicine/${option.item.id}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeIndex >= 0 && flatOptions[activeIndex]) {
      handleSelectOption(flatOptions[activeIndex]);
      return;
    }
    const q = currentQuery.trim();
    if (q) saveRecent(q);
    setIsOpen(false);
    if (redirectOnSubmit) {
      navigate(q ? `/app?q=${encodeURIComponent(q)}` : '/app');
    }
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < flatOptions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : flatOptions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const hasQuery = currentQuery.trim().length > 0;
  const noMatches = hasQuery && debouncedQuery.trim().length > 0 && flatOptions.length === 0;

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 absolute left-4 pointer-events-none" />
        <input
          type="text"
          value={currentQuery}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search medicines, generic salts, diseases, or symptoms"
          aria-expanded={isOpen}
          autoComplete="off"
          className="w-full h-11 sm:h-12 pl-11 pr-20 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
        />
        {hasQuery && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
            }}
            aria-label="Clear search"
            className="absolute right-12 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-1.5 h-8 sm:h-9 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
        >
          <span className="hidden sm:inline">Find</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {isOpen && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl z-50 overflow-hidden max-h-[420px] overflow-y-auto">
          {!hasQuery ? (
            <div className="p-4">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Recent &amp; Popular Searches
                </span>
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setRecentSearches([])}
                    className="text-xs text-slate-400 hover:text-red-500"
                  >
                    Clear
                  </button>
                )}
              </div>
              {recentSearches.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  Try searching for &ldquo;fever&rdquo;, &ldquo;paracetamol&rdquo;, &ldquo;diabetes&rdquo;, or &ldquo;asthma&rdquo;.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        saveRecent(term);
                        if (redirectOnSubmit) {
                          navigate(`/app?q=${encodeURIComponent(term)}`);
                          setIsOpen(false);
                        }
                      }}
                      className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-xs font-medium text-slate-700 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : noMatches ? (
            <div className="p-6 text-center">
              <p className="text-sm font-semibold text-slate-800">
                No medicines or conditions matched &ldquo;{currentQuery}&rdquo;
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try a generic salt like &ldquo;Paracetamol&rdquo;, &ldquo;Metformin&rdquo;, or a symptom like &ldquo;acidity&rdquo;.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {suggestions.diseases.length > 0 && (
                <div className="p-2.5">
                  <p className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    Conditions &amp; Diseases
                  </p>
                  {suggestions.diseases.map((disease, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={disease.id}
                        type="button"
                        onClick={() => handleSelectOption({ type: 'disease', item: disease })}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                          isActive ? 'bg-emerald-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                            <Stethoscope className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-800 truncate">
                              <HighlightText text={disease.name} query={currentQuery} />
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {disease.commonSymptoms.slice(0, 3).join(', ')}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-medium text-emerald-600 shrink-0">
                          Filter →
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.medicines.length > 0 && (
                <div className="p-2.5">
                  <p className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Medicines
                  </p>
                  {suggestions.medicines.map((med, idx) => {
                    const optionIdx = suggestions.diseases.length + idx;
                    const isActive = activeIndex === optionIdx;
                    return (
                      <button
                        key={med.id}
                        type="button"
                        onClick={() => handleSelectOption({ type: 'medicine', item: med })}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                          isActive ? 'bg-emerald-50' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
                            <img src={med.image} alt={med.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate flex items-center gap-1.5">
                              <HighlightText text={med.name} query={currentQuery} />
                              {med.prescriptionRequired && (
                                <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-600 text-[10px] font-bold border border-red-200">
                                  Rx
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              <HighlightText text={med.generic} query={currentQuery} /> · {med.packSize}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-slate-900 shrink-0">
                          {formatCurrency(med.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
