import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, Camera } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import Lightbox from '../common/Lightbox';
import LoadingSkeleton from '../common/LoadingSkeleton';
import { useGallery } from '../../sanity/useSanityData';
import { useLanguage } from '../../i18n/LanguageContext';
import { getAspectRatioClass } from '../../utils/aspectRatio';

export default function MasonryGallery() {
  const { allItems, loading } = useGallery();
  const { language, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const previewItems = allItems.slice(0, 6);

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  if (!loading && allItems.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-offwhite-pure border-y border-beige-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge={t('gallery.badge')}
          title={t('gallery.title')}
          description={t('gallery.description')}
          alignment="center"
        />

        {loading ? (
          <LoadingSkeleton type="card" count={6} />
        ) : (
          <div
            className={
              previewItems.length === 1
                ? 'max-w-md mx-auto'
                : previewItems.length === 2
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto'
                : 'columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]'
            }
          >
            {previewItems.map((item, index) => {
              const aspectClass =
                previewItems.length === 1 ? 'aspect-[4/5]' : getAspectRatioClass(item);
              const label = item.caption || item.title || t('gallery.title');
              return (
                <div
                  key={item._id || item.id || index}
                  className={previewItems.length >= 3 ? 'break-inside-avoid mb-6' : ''}
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                    onClick={() => openLightbox(index)}
                    aria-label={`${label} — ${t('gallery.viewFullSize')}`}
                    className={`relative group block text-left rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft hover:shadow-card cursor-pointer bg-beige-200 w-full transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark ${aspectClass}`}
                  >
                    <img
                      src={item.image}
                      alt={label}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Subtle readable gradient on mobile; expands richly on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/80 via-earth-deep/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-offwhite-pure">
                      {item.category && (
                        <span className="text-[11px] uppercase font-sans font-semibold tracking-widest text-terracotta-light mb-1">
                          {item.category}
                        </span>
                      )}
                      {(item.caption || item.title) && (
                        <h3 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                          {item.caption || item.title}
                        </h3>
                      )}
                      {item.description && (
                        <p className="font-sans text-xs text-offwhite/90 line-clamp-2 mt-1 hidden sm:block">
                          {item.description}
                        </p>
                      )}
                      <div className="mt-2 hidden sm:inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-offwhite-pure">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t('gallery.viewFullSize')}</span>
                      </div>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        )}

        <div className="text-center mt-10 sm:mt-12">
          <Link to="/galeria">
            <Button variant="secondary" size="md" icon={Camera}>
              {t('gallery.viewFullGallery')}
            </Button>
          </Link>
        </div>
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={previewItems}
        currentIndex={activePhotoIndex}
        setCurrentIndex={setActivePhotoIndex}
      />
    </section>
  );
}
