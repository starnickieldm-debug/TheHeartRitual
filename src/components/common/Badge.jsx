import React from 'react';

export default function Badge({
  children,
  variant = 'terracotta',
  size = 'md',
  className = '',
}) {
  const variants = {
    terracotta: 'bg-terracotta/20 text-earth-deep border border-terracotta/30',
    sage: 'bg-sage/20 text-sage-dark border border-sage/30',
    rose: 'bg-rose/25 text-earth-dark border border-rose/40',
    earth: 'bg-earth/10 text-earth-dark border border-earth/20',
    white: 'bg-offwhite-pure/90 text-earth-deep border border-beige-200 shadow-sm backdrop-blur-sm',
    free: 'bg-sage text-offwhite-pure font-semibold shadow-sm',
    donation: 'bg-rose-dark text-offwhite-pure font-semibold shadow-sm',
    paid: 'bg-terracotta-dark text-offwhite-pure font-semibold shadow-sm',
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-xs font-medium',
    md: 'px-3.5 py-1 text-xs font-semibold tracking-wide',
    lg: 'px-4 py-1.5 text-sm font-semibold',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-sans uppercase tracking-wider ${variants[variant] || variants.terracotta} ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </span>
  );
}
