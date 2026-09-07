import React from 'react';
import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -6,
              boxShadow: '0 20px 35px -8px rgba(107, 78, 61, 0.16)',
              transition: { duration: 0.3, ease: 'easeOut' },
            }
          : {}
      }
      onClick={onClick}
      className={`bg-offwhite rounded-3xl border border-beige-200/80 shadow-soft overflow-hidden transition-colors ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
