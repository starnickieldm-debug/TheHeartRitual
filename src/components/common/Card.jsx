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
              y: -4,
              transition: { duration: 0.25, ease: 'easeOut' },
            }
          : {}
      }
      onClick={onClick}
      className={`bg-offwhite-pure rounded-2xl sm:rounded-3xl border border-beige-300/70 shadow-soft ${
        hoverEffect ? 'hover:shadow-card hover:border-beige-400/80' : ''
      } overflow-hidden transition-[box-shadow,border-color] duration-300 ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
