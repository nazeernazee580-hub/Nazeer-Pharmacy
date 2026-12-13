import React from 'react';
import { Link } from 'react-router-dom';

export function BrandLogo({ to = '/', size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`${iconSize} rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-glow transition-transform duration-200 group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current" aria-hidden="true">
          <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-display font-bold tracking-tight text-slate-900`}>
          Nazeer <span className="text-emerald-600">Pharmacy</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-600 mt-0.5">
            Clinical Pharmacy
          </span>
        )}
      </div>
    </Link>
  );
}

export default BrandLogo;
