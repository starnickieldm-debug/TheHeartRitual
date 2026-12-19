import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  as = 'h2',
  badge,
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

  const eyebrowText = badge || subtitle;
  const secondaryItalic = badge && subtitle ? subtitle : null;
  const HeadingTag = as === 'h1' ? motion.h1 : motion.h2;

  return (
    <div
      className={`flex flex-col max-w-3xl mb-10 sm:mb-14 ${alignClasses[alignment] || alignClasses.center} ${className}`}
    >
      {eyebrowText && (
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-terracotta-dark uppercase font-sans mb-3"
        >
          <span className="w-5 h-[1px] bg-terracotta/70" aria-hidden="true" />
          <span>{eyebrowText}</span>
          {alignment === 'center' && (
            <span className="w-5 h-[1px] bg-terracotta/70" aria-hidden="true" />
          )}
        </motion.span>
      )}

      <HeadingTag
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.06 }}
        className={`font-serif text-3xl sm:text-4xl md:text-5xl text-earth-dark font-semibold tracking-[-0.015em] leading-[1.15] ${titleClassName}`}
      >
        {title}
      </HeadingTag>

      {secondaryItalic && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="font-serif italic text-base sm:text-lg text-terracotta-dark mt-2"
        >
          {secondaryItalic}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.16 }}
        className={`h-[1px] w-16 bg-gradient-to-r from-transparent via-terracotta to-transparent my-4 ${
          alignment === 'center' ? 'mx-auto' : ''
        }`}
      />

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="font-sans text-base sm:text-lg text-earth-light leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
