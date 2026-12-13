import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Landmark,
  Banknote,
  AlertTriangle,
} from 'lucide-react';
import { BrandLogo } from './ui/BrandLogo';

export function Footer() {
  return (
    <footer id="contact" className="no-print bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Logo + About */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 bg-white/95 px-3 py-2 rounded-2xl">
              <BrandLogo to="/" size="sm" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Nazeer Pharmacy is a modern clinical pharmacy &amp; digital billing platform designed to
              deliver verified medicines, instant salt lookup, and GST-compliant invoices.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              ISO-Style Clinical Dispensing UI
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#home" className="hover:text-emerald-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#features" className="hover:text-emerald-400 transition-colors">
                  Platform Features
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-emerald-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors">
                  Pharmacist Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-emerald-400 transition-colors">
                  Create Pharmacy Account
                </Link>
              </li>
              <li>
                <Link to="/app" className="hover:text-emerald-400 transition-colors">
                  Medicine Catalogue
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Top Categories
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                'Fever & Cold',
                'Diabetes',
                'Heart & BP',
                'Antibiotics',
                'Digestive',
                'Vitamins',
                'Respiratory',
                'Skin Care',
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/app?category=${encodeURIComponent(cat)}`}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Contact Desk
            </h4>
            <p className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>42 HealthTech Plaza, MG Road, Bengaluru, Karnataka 560001</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+91 80 4123 9900 (24/7 Helpline)</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>care@nazeerpharmacy.demo</span>
            </p>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-2.5">
              {['LinkedIn', 'X', 'Instagram', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#contact"
                  aria-label={social}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar: Payment icons + Disclaimer */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Accepted Methods (Demo):</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800">
              <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> UPI
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800">
              <CreditCard className="w-3.5 h-3.5 text-blue-400" /> Cards
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800">
              <Landmark className="w-3.5 h-3.5 text-teal-400" /> NetBanking
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800">
              <Banknote className="w-3.5 h-3.5 text-amber-400" /> Cash
            </span>
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Nazeer Pharmacy. All rights reserved.
          </p>
        </div>

        <div className="mt-5 p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center gap-2 text-xs text-amber-200 text-center">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            This is a demo project. All data is dummy and not medical advice. Always consult a
            registered medical practitioner or licensed pharmacist.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
