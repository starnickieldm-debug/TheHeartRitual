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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-offwhite relative overflow-hidden border-y border-beige-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('about.pillarsTitle')}
          subtitle={t('about.pillarsSubtitle')}
          description={t('about.pillarsDesc')}
          alignment="center"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.id} variants={cardVariants}>
                <Card className="h-full p-8 flex flex-col items-center text-center bg-beige-50 border border-beige-200">
                  <div className="p-4 rounded-3xl bg-terracotta/15 text-terracotta-dark mb-6 shadow-sm">
                    <Icon className="w-8 h-8" />
                  </div>

                  <span className="text-xs font-sans font-semibold uppercase tracking-wider text-terracotta-dark mb-1">
                    {pillar.subtitle}
                  </span>

                  <h3 className="font-dancing text-3xl font-bold text-earth-dark mb-4">
                    {pillar.title}
                  </h3>

                  <p className="font-serif text-sm text-earth-light leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
