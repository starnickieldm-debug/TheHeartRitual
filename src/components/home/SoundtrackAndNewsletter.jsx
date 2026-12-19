import React from 'react';
import SectionHeading from '../common/SectionHeading';
import AudioAndLettersHub from '../common/AudioAndLettersHub';
import { useLanguage } from '../../i18n/LanguageContext';

export default function SoundtrackAndNewsletter() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-beige paper-grain relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('ecosystem.badge')}
          title={t('ecosystem.title')}
          description={t('ecosystem.description')}
          alignment="center"
        />

        <AudioAndLettersHub />
      </div>
    </section>
  );
}
