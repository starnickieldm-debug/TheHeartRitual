import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Flower2 } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import { useLanguage } from '../../i18n/LanguageContext';

export default function PhilosophyCards() {
  const { t } = useLanguage();

  const pillars = [
    {
      id: 'express',
      icon: Heart,
      title: t('about.p1Title'),
      subtitle: t('about.p1Sub'),
      description: t('about.p1Text'),
    },
    {
      id: 'connect',
      icon: Users,
      title: t('about.p2Title'),
      subtitle: t('about.p2Sub'),
      description: t('about.p2Text'),
    },
    {
      id: 'heal',
      icon: Flower2,
      title: t('about.p3Title'),
      subtitle: t('about.p3Sub'),
      description: t('about.p3Text'),
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-offwhite-pure relative border-y border-beige-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('about.pillarsSubtitle')}
          title={t('about.pillarsTitle')}
          description={t('about.pillarsDesc')}
          alignment="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Card className="h-full p-7 sm:p-8 flex flex-col items-center text-center bg-beige-50/80">
                  <div className="w-14 h-14 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </div>

                  <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-terracotta-dark mb-1.5">
                    {pillar.subtitle}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-3">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm sm:text-[15px] text-earth-light leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
