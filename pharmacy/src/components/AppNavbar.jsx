import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  LogOut,
  FileText,
  ChevronDown,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { BrandLogo } from './ui/BrandLogo';
import { SearchBar } from './SearchBar';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function AppNavbar({ searchValue, onSearchChange, onSelectDisease }) {
  const { user, logout } = useAuth();
  const { bill, openDrawer } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    showToast('Logged out of Nazeer Pharmacy', 'info');
    navigate('/');
  };

  const initials = (user?.name || 'P')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="no-print sticky top-0 z-40 bg-white/85 backdrop-blur-lg border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 shrink-0">
          <BrandLogo to="/app" size="sm" showTagline />
        </div>

        {/* Global Search Bar */}
        <div className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-xl">
          <SearchBar
            value={searchValue}
            onChange={onSearchChange}
            onSelectDisease={onSelectDisease}
            redirectOnSubmit={!onSearchChange}
          />
        </div>

        {/* Right Controls */}
        <div className="order-2 lg:order-3 flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/app/orders"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <FileText className="w-4 h-4 text-teal-600" />
            Orders History
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart with ${bill.itemCount} items`}
            className="relative inline-flex items-center gap-2 h-10 px-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold text-xs sm:text-sm transition-colors"
          >
            <ShoppingCart className="w-4 h-4 text-emerald-600" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
              {bill.itemCount}
            </span>
          </button>

          {/* User Avatar Menu */}
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="User profile menu"
              className="inline-flex items-center gap-2 p-1 pr-2.5 rounded-2xl border border-slate-200 hover:border-emerald-300 bg-white transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold text-xs flex items-center justify-center">
                {initials}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <p className="text-xs font-semibold text-slate-900 max-w-[110px] truncate">
                  {user?.name || 'Pharmacist'}
                </p>
                <p className="text-[10px] text-slate-500 max-w-[110px] truncate">
                  {user?.role || 'Chief Pharmacist'}
                </p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-3 z-50">
                <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100 mb-2">
                  <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
                  <p className="text-xs text-slate-600 truncate">{user?.email}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-700 font-medium">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{user?.pharmacyName}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-teal-700">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Lic: {user?.licenseNo || 'DL-IN-2025'}</span>
                  </div>
                </div>

                <Link
                  to="/app"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50"
                >
                  <User className="w-4 h-4 text-slate-400" /> Medicine Catalogue
                </Link>
                <Link
                  to="/app/cart"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50"
                >
                  <ShoppingCart className="w-4 h-4 text-slate-400" /> Full Cart ({bill.itemCount})
                </Link>
                <Link
                  to="/app/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50"
                >
                  <FileText className="w-4 h-4 text-slate-400" /> Orders &amp; Invoices
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full mt-1 pt-2 border-t border-slate-100 flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default AppNavbar;
