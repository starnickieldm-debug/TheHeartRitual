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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  // Only show section if loading or if real testimonials exist
  if (!loading && testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-14 sm:py-20 md:py-28 bg-offwhite relative overflow-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-rose/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-sage/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('testimonials.title')}
          subtitle={t('testimonials.subtitle')}
          description={t('testimonials.description')}
          alignment="center"
        />

        {loading ? (
          <LoadingSkeleton type="card" count={3} />
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial._id || testimonial.id} variants={cardVariants}>
                <Card className="h-full flex flex-col justify-between p-5 sm:p-8 bg-beige-50 border border-beige-200/80 relative">
                  {/* Quote Icon */}
                  <div className="p-2 sm:p-2.5 w-max rounded-2xl bg-rose/25 text-terracotta-dark mb-4 sm:mb-6">
                    <Quote className="w-5 h-5 sm:w-6 sm:h-6 rotate-180 fill-terracotta/20" />
                  </div>

                  {/* Testimonial Quote */}
                  <p className="font-serif text-sm sm:text-base md:text-lg text-earth leading-relaxed italic mb-6 sm:mb-8 flex-1">
                    "{testimonial.quote}"
                  </p>

                  {/* Rating stars */}
                  <div className="flex items-center space-x-1 text-terracotta mb-6">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-terracotta" />
                    ))}
                  </div>

                  {/* Author Info */}
                  <div className="pt-6 border-t border-beige-200 flex items-center space-x-4">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-terracotta/40 shadow-sm"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-terracotta/20 to-rose/30 text-terracotta-dark font-sans font-bold flex items-center justify-center border border-terracotta/30 text-base shadow-sm shrink-0">
                        {testimonial.name?.charAt(0) || '♥'}
                      </div>
                    )}
                    <div>
                      <h4 className="font-sans font-bold text-sm text-earth-dark">
                        {testimonial.name}
                      </h4>
                      {testimonial.role && (
                        <p className="font-sans text-xs text-earth-light">
                          {testimonial.role}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
