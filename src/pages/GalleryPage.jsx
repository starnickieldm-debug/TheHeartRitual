import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Camera, Instagram } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Lightbox from '../components/common/Lightbox';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import Button from '../components/common/Button';
import { useGallery, useSiteSettings } from '../sanity/useSanityData';
import { useLanguage } from '../i18n/LanguageContext';
import { getAspectRatioClass } from '../utils/aspectRatio';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { items = [], allItems = [], categories = [], loading } = useGallery(selectedCategory);
  const { settings } = useSiteSettings();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language, t } = useLanguage();

  const handleOpenLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const categoryLabelMap = {
    All: t('gallery.categories.all'),
    Workshops: t('gallery.categories.workshops'),
    Watercolors: t('gallery.categories.watercolors'),
    Process: t('gallery.categories.process'),
    Community: t('gallery.categories.community'),
  };

  const instagramUrl = settings.instagramHandle?.startsWith('http')
    ? settings.instagramHandle
    : `https://instagram.com/${(settings.instagramHandle || 'the.heartritual').replace('@', '')}`;

  const hasNoItemsAtAll = !allItems || allItems.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-beige paper-grain min-h-screen relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          as="h1"
          badge={t('gallery.badge')}
          title={t('gallery.pageTitle')}
          description={t('gallery.pageDescription')}
          alignment="center"
        />

        {/* Category Filter Pills (clean horizontal scroll on mobile, 44px touch targets) */}
        <div
          role="tablist"
          aria-label={language === 'es' ? 'Filtrar galería por categoría' : 'Filter gallery by category'}
          className="flex items-center sm:justify-center gap-2 mb-10 sm:mb-12 overflow-x-auto pb-2 pt-1 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 min-h-[44px] rounded-full text-xs font-semibold font-sans tracking-wider uppercase whitespace-nowrap transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark ${
                  isActive
                    ? 'bg-earth-dark text-offwhite-pure shadow-soft'
                    : 'bg-offwhite-pure text-earth-light hover:text-earth-dark hover:bg-beige-200 border border-beige-300/80'
                }`}
              >
                {categoryLabelMap[cat] || cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <LoadingSkeleton type="card" count={6} />
        ) : items && items.length > 0 ? (
          <div
            className={
              items.length === 1
                ? 'max-w-md mx-auto'
                : items.length === 2
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto'
                : 'columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]'
            }
          >
            <AnimatePresence>
              {items.map((item, index) => {
                const aspectClass =
                  items.length === 1 ? 'aspect-[4/5]' : getAspectRatioClass(item);
                const label = item.caption || item.title || t('gallery.pageTitle');
                return (
                  <div
                    key={item._id || item.id || index}
                    className={items.length >= 3 ? 'break-inside-avoid mb-6' : ''}
                  >
                    <motion.button
                      type="button"
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.24) }}
                      onClick={() => handleOpenLightbox(index)}
                      aria-label={`${label} — ${t('gallery.viewFullSize')}`}
                      className={`group relative block text-left rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft hover:shadow-card cursor-pointer bg-beige-200 w-full transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark ${aspectClass}`}
                    >
                      <img
                        src={item.image}
                        alt={label}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Readable gradient on mobile, rich overlay on hover/focus */}
                      <div className="absolute inset-0 bg-gradient-to-t from-earth-deep/85 via-earth-deep/20 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-offwhite-pure">
                        {item.category && (
                          <span className="text-[11px] uppercase font-sans font-semibold tracking-widest text-terracotta-light mb-1">
                            {categoryLabelMap[item.category] || item.category}
                          </span>
                        )}
                        {(item.caption || item.title) && (
                          <h2 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
                            {item.caption || item.title}
                          </h2>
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
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-lg mx-auto text-center py-14 px-6 bg-offwhite-pure rounded-3xl border border-beige-300/80 shadow-soft"
          >
            <div className="w-14 h-14 rounded-2xl bg-terracotta/15 text-terracotta-dark flex items-center justify-center mx-auto mb-5">
              <Camera className="w-7 h-7" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-earth-dark mb-3">
              {hasNoItemsAtAll ? t('gallery.emptyTitle') : t('gallery.emptyCategory')}
            </h2>

            <p className="font-sans text-sm sm:text-base text-earth-light leading-relaxed mb-7">
              {hasNoItemsAtAll
                ? t('gallery.emptyDesc')
                : language === 'es'
                ? 'Aún no hay fotografías en esta categoría. Puedes explorar otras secciones o ver toda la galería.'
                : 'No photographs published in this category yet. Explore other categories or view all photos.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {!hasNoItemsAtAll && selectedCategory !== 'All' ? (
                <Button variant="primary" size="md" onClick={() => setSelectedCategory('All')}>
                  {t('gallery.viewAllButton')}
                </Button>
              ) : (
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="md" icon={Instagram}>
                    {t('gallery.followInstagram')}
                  </Button>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={items}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </motion.div>
  );
}
