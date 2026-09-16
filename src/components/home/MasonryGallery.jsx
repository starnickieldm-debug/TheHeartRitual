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
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Take first 6 photos for home preview
  const previewItems = allItems.slice(0, 6);

  const openLightbox = (index) => {
    setActivePhotoIndex(index);
    setLightboxOpen(true);
  };

  if (!loading && allItems.length === 0) {
    return null;
  }

  return (
    <section className="py-20 md:py-28 bg-beige relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title={t('gallery.title')}
          subtitle={t('gallery.subtitle')}
          description={t('gallery.description')}
          alignment="center"
        />

        {loading ? (
          <LoadingSkeleton type="card" count={6} />
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {previewItems.map((item, index) => {
              const aspectClass = getAspectRatioClass(item);
              return (
                <div key={item._id || item.id || index} className="break-inside-avoid mb-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.3) }}
                    onClick={() => openLightbox(index)}
                    className={`relative group rounded-3xl overflow-hidden shadow-soft hover:shadow-lift cursor-pointer bg-beige-200 w-full transition-all duration-300 ${aspectClass}`}
                  >
                    <img
                      src={item.image}
                      alt={item.caption || item.title || 'Creative moment'}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Terracotta Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-terracotta-dark/85 via-terracotta/70 to-terracotta-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-offwhite-pure">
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

                      <div className="mt-3 flex items-center space-x-1 text-xs font-sans font-semibold text-offwhite-pure">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View full size</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA to Full Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link to="/galeria">
            <Button variant="secondary" size="lg" icon={Camera}>
              {t('gallery.viewFullGallery')}
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Lightbox Viewer */}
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
