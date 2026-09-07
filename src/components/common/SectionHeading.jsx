import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  title,
  subtitle,
  description,
  alignment = 'center',
  className = '',
  titleClassName = '',
}) {
  const alignClasses = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col max-w-3xl mb-12 md:mb-16 ${alignClasses[alignment] || alignClasses.center} ${className}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs md:text-sm font-semibold tracking-widest text-terracotta-dark uppercase font-sans mb-3 px-3 py-1 bg-terracotta/10 rounded-full inline-block"
        >
          {subtitle}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-dancing text-4xl sm:text-5xl md:text-6xl text-earth-dark font-bold leading-tight ${titleClassName}`}
      >
        {title}
      </motion.h2>

      {/* Decorative watercolor-like underline */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className={`h-1.5 w-24 bg-gradient-to-r from-rose to-terracotta rounded-full my-4 ${
          alignment === 'center' ? 'mx-auto' : ''
        }`}
      />

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-serif text-lg md:text-xl text-earth-light/90 leading-relaxed mt-2"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
