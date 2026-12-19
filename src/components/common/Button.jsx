import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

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
  const { language } = useLanguage();

  const baseStyles =
    'group inline-flex items-center justify-center font-medium font-sans rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-beige disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer select-none';

  const variants = {
    primary:
      'bg-terracotta-dark hover:bg-terracotta-deep text-offwhite-pure font-semibold shadow-soft hover:shadow-glow-terracotta',
    earth:
      'bg-earth-dark hover:bg-earth-deep text-offwhite-pure font-semibold shadow-soft hover:shadow-medium',
    secondary:
      'bg-transparent border border-earth-dark/75 text-earth-dark hover:bg-earth-dark hover:text-offwhite-pure',
    outlineWhite:
      'bg-offwhite-pure/10 border border-offwhite-pure/80 text-offwhite-pure hover:bg-offwhite-pure hover:text-earth-dark backdrop-blur-sm',
    sage:
      'bg-sage hover:bg-sage-dark text-offwhite-pure font-semibold shadow-soft hover:shadow-glow-sage',
    white:
      'bg-offwhite-pure hover:bg-beige-50 text-earth-dark font-semibold shadow-medium hover:text-terracotta-deep',
    ghost:
      'bg-transparent hover:bg-terracotta/15 text-earth-dark hover:text-terracotta-deep',
  };

  const sizes = {
    sm: 'px-4 py-2 min-h-[38px] text-xs tracking-wide',
    md: 'px-6 py-3 min-h-[44px] text-sm tracking-wide',
    lg: 'px-7 py-3.5 min-h-[48px] text-sm sm:text-base tracking-wide',
    xl: 'px-8 py-4 min-h-[52px] text-base tracking-wide',
  };

  return (
    <motion.button
      type={type}
      whileHover={!disabled && !isLoading ? { y: -1 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin shrink-0" />
          <span>{language === 'es' ? 'Procesando...' : 'Processing...'}</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon className="w-4 h-4 mr-2 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
          )}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon className="w-4 h-4 ml-2 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
          )}
        </>
      )}
    </motion.button>
  );
}
