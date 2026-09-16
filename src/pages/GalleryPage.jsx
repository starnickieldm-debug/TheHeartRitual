import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Camera } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import Lightbox from '../components/common/Lightbox';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import { useGallery } from '../sanity/useSanityData';
import { useLanguage } from '../i18n/LanguageContext';
import { getAspectRatioClass } from '../utils/aspectRatio';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { items = [], allItems = [], categories = [], loading } = useGallery(selectedCategory);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language, t } = useLanguage();

  const handleOpenLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const categoryLabelMap = {
    All: language === 'es' ? 'Todos' : 'All',
    Workshops: language === 'es' ? 'Talleres' : 'Workshops',
    Watercolors: language === 'es' ? 'Acuarelas' : 'Watercolors',
    Process: language === 'es' ? 'Proceso' : 'Process',
    Community: language === 'es' ? 'Comunidad' : 'Community',
  };

  const hasNoItemsAtAll = !allItems || allItems.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="pt-24 sm:pt-28 md:pt-36 pb-20 sm:pb-24 bg-beige min-h-screen relative overflow-hidden"
    >
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-rose/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-terracotta/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('gallery.pageTitle')}
          subtitle={t('gallery.pageSubtitle')}
          description={t('gallery.pageDescription')}
          alignment="center"
        />

        {/* Category Filters with smooth horizontal swipe on mobile */}
        <div className="flex items-center sm:justify-center gap-2 mb-8 sm:mb-12 overflow-x-auto pb-2 pt-1 no-scrollbar px-1 -mx-4 sm:mx-0 px-4 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold font-sans tracking-wide uppercase whitespace-nowrap transition-all duration-300 shrink-0 ${
                selectedCategory === cat
                  ? 'bg-terracotta text-earth-deep shadow-soft scale-105'
                  : 'bg-offwhite text-earth-light hover:bg-beige-200 border border-beige-300/60'
              }`}
            >
              {categoryLabelMap[cat] || cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <LoadingSkeleton type="card" count={6} />
        ) : items && items.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            <AnimatePresence>
              {items.map((item, index) => {
                const aspectClass = getAspectRatioClass(item);
                return (
                  <div key={item._id || item.id || index} className="break-inside-avoid mb-6">
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
                      onClick={() => handleOpenLightbox(index)}
                      className={`group relative rounded-3xl overflow-hidden shadow-soft hover:shadow-lift cursor-pointer bg-beige-200 w-full transition-all duration-300 ${aspectClass}`}
                    >
                      <img
                        src={item.image}
                        alt={item.caption || item.title || 'Gallery image'}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-terracotta-dark/85 via-terracotta/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-offwhite-pure">
                        <span className="text-xs uppercase font-sans font-semibold tracking-wider text-rose-light mb-1">
                          {item.category}
                        </span>
                        <h3 className="font-dancing text-2xl font-bold leading-tight mb-2">
                          {item.caption || item.title}
                        </h3>
                        {item.description && (
                          <p className="font-serif text-xs text-offwhite/90 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                        <div className="mt-2 flex items-center space-x-1 text-xs font-sans font-semibold text-offwhite-pure">
                          <Eye className="w-3.5 h-3.5" />
                          <span>{language === 'es' ? 'Ver tamaño completo' : 'View full size'}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto text-center py-16 px-6 bg-offwhite/80 backdrop-blur-sm rounded-3xl border border-beige-300/80 shadow-soft"
          >
            <div className="w-16 h-16 rounded-full bg-rose/20 text-terracotta-dark flex items-center justify-center mx-auto mb-5">
              <Camera className="w-8 h-8" />
            </div>

            <h3 className="font-dancing text-3xl sm:text-4xl font-bold text-earth-dark mb-3">
              {hasNoItemsAtAll
                ? t('gallery.emptyTitle')
                : t('gallery.emptyCategory')}
            </h3>

            <p className="font-serif text-sm sm:text-base text-earth-light leading-relaxed mb-6">
              {hasNoItemsAtAll
                ? t('gallery.emptyDesc')
                : (language === 'es'
                    ? `No hay fotografías publicadas en esta categoría. Puedes explorar otras o ver todas las fotos.`
                    : `No photographs published in this category yet. You can explore other categories or view all.`)}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {!hasNoItemsAtAll && selectedCategory !== 'All' ? (
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="px-6 py-2.5 rounded-full bg-terracotta text-earth-deep font-sans font-semibold text-xs tracking-wider uppercase hover:bg-terracotta-dark hover:text-offwhite-pure transition-all duration-300 shadow-soft"
                >
                  {t('gallery.viewAllButton')}
                </button>
              ) : (
                <a
                  href="https://instagram.com/the.heartritual"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-terracotta text-earth-deep font-sans font-semibold text-xs tracking-wider uppercase hover:bg-terracotta-dark hover:text-offwhite-pure transition-all duration-300 shadow-soft"
                >
                  <span>{t('gallery.followInstagram')}</span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox Viewer */}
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
