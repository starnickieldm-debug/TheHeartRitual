import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Card from '../common/Card';
import LoadingSkeleton from '../common/LoadingSkeleton';
import { useTestimonials } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';

export default function CommunitySection() {
  const { testimonials, loading } = useTestimonials();
  const { t } = useLanguage();

  if (!loading && testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-beige paper-grain watercolor-wash-botanical relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('testimonials.badge')}
          title={t('testimonials.title')}
          description={t('testimonials.description')}
          alignment="center"
        />

        {loading ? (
          <LoadingSkeleton type="card" count={3} />
        ) : (
          <div
            className={
              testimonials.length === 1
                ? 'max-w-xl mx-auto'
                : testimonials.length === 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 max-w-4xl mx-auto'
                : 'grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7'
            }
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial._id || testimonial.id || index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Card className="h-full flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-10 h-10 rounded-2xl bg-rose-light/60 text-terracotta-dark flex items-center justify-center">
                        <Quote className="w-4 h-4 rotate-180" />
                      </span>
                      <div
                        className="flex items-center space-x-0.5 text-terracotta-dark"
                        aria-label={`${testimonial.rating || 5} / 5`}
                      >
                        {[...Array(testimonial.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-terracotta-dark" />
                        ))}
                      </div>
                    </div>

                    <p className="font-serif italic text-base sm:text-[17px] text-earth-dark leading-relaxed mb-6">
                      “{testimonial.quote}”
                    </p>
                  </div>

                  <div className="pt-5 border-t border-beige-200 flex items-center space-x-3.5">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-11 h-11 rounded-full object-cover border border-beige-300 shrink-0"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-beige-100 text-terracotta-dark font-serif font-semibold flex items-center justify-center border border-beige-300 text-base shrink-0">
                        {testimonial.name?.charAt(0) || 'H'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-sans font-semibold text-sm text-earth-dark truncate">
                        {testimonial.name}
                      </h3>
                      {testimonial.role && (
                        <p className="font-sans text-xs text-earth-light truncate">
                          {testimonial.role}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
