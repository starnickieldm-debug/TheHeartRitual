import React from 'react';

export default function Badge({
  children,
  variant = 'terracotta',
  size = 'md',
  className = '',
}) {
  const variants = {
    terracotta: 'bg-terracotta/15 text-terracotta-deep border border-terracotta/30',
    sage: 'bg-sage-soft/20 text-sage-deep border border-sage/30',
    rose: 'bg-rose-light/70 text-earth-dark border border-rose/50',
    earth: 'bg-earth/10 text-earth-dark border border-earth/20',
    white: 'bg-offwhite-pure/95 text-earth-dark border border-beige-300/80 shadow-sm backdrop-blur-sm',
    free: 'bg-sage text-offwhite-pure font-semibold shadow-sm',
    donation: 'bg-rose-dark text-offwhite-pure font-semibold shadow-sm',
    paid: 'bg-terracotta-dark text-offwhite-pure font-semibold shadow-sm',
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-[11px] font-semibold',
    md: 'px-3.5 py-1 text-xs font-semibold tracking-wide',
    lg: 'px-4 py-1.5 text-xs sm:text-sm font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-sans uppercase tracking-wider ${variants[variant] || variants.terracotta} ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </span>
  );
}
