import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Palette, HeartHandshake } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { useLanguage } from '../../i18n/LanguageContext';

export default function ExperienceStrip() {
  const { t, tRaw } = useLanguage();
  const steps = tRaw('experience.steps', []);
  const icons = [HeartHandshake, Palette, Coffee];

  return (
    <section className="py-16 sm:py-20 bg-offwhite-pure border-y border-beige-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge={t('experience.badge')}
          title={t('experience.title')}
          description={t('experience.description')}
          alignment="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {Array.isArray(steps) &&
            steps.map((step, idx) => {
              const Icon = icons[idx] || Palette;
              return (
                <motion.div
                  key={step.num || idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-beige-50/80 rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-beige-200/90 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-11 h-11 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-serif text-2xl font-medium text-beige-400 select-none">
                        {step.num}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-earth-dark mb-2.5 leading-snug">
                      {step.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-[15px] text-earth-light leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
