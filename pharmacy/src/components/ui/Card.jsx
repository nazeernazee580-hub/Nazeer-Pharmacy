import React from 'react';

export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 shadow-card ${
        hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft hover:border-emerald-200' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
