import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium font-sans rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-terracotta disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer select-none';

  const variants = {
    primary:
      'bg-terracotta hover:bg-terracotta-hover text-earth-deep font-semibold shadow-soft hover:shadow-glow-terracotta',
    secondary:
      'bg-transparent border-2 border-earth text-earth hover:bg-earth hover:text-offwhite-pure shadow-sm',
    outlineWhite:
      'bg-transparent border-2 border-offwhite-pure text-offwhite-pure hover:bg-offwhite-pure hover:text-earth-dark backdrop-blur-sm',
    sage: 'bg-sage hover:bg-sage-hover text-offwhite-pure font-semibold shadow-soft hover:shadow-glow-sage',
    white:
      'bg-offwhite-pure hover:bg-white text-earth-dark font-semibold shadow-medium hover:text-terracotta-dark',
    ghost:
      'bg-transparent hover:bg-rose-light/20 text-earth hover:text-terracotta-dark',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-wider uppercase',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-8 py-4 text-base tracking-wide',
    xl: 'px-9 py-4 text-lg tracking-wide',
  };

  return (
    <motion.button
      type={type}
      whileHover={!disabled && !isLoading ? { scale: 1.05 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.96 } : {}}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-0.5" />
          )}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-0.5" />
          )}
        </>
      )}
    </motion.button>
  );
}
