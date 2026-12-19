import React, { createContext, useContext, useState, useEffect } from 'react';
import client, { isSanityConfigured, urlFor } from './sanityClient';
import {
  EVENTS_QUERY,
  GALLERY_QUERY,
  TESTIMONIALS_QUERY,
  SITE_SETTINGS_QUERY,
} from './queries';
import {
  FALLBACK_EVENTS,
  FALLBACK_GALLERY,
  FALLBACK_TESTIMONIALS,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_PAST_EVENTS,
} from './fallbackData';

const SanityDataContext = createContext(null);

function toLocalDateKey(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function normalizeGalleryPayload(data) {
  const allPhotos = [];
  if (!data || typeof data !== 'object') return allPhotos;

  if (Array.isArray(data.individual)) {
    allPhotos.push(
      ...data.individual.map((item) => ({
        ...item,
        image: urlFor(item.image) || '',
        category: item.category || 'Workshops',
        caption: item.caption || '',
        description: item.description || '',
        aspectRatio: item.aspectRatio || 'auto',
        dimensions: item.dimensions || null,
        order: typeof item.order === 'number' ? item.order : 0,
        createdAt: item._createdAt || '',
      }))
    );
  }

  if (Array.isArray(data.albums)) {
    data.albums.forEach((album) => {
      if (Array.isArray(album.images)) {
        album.images.forEach((img, idx) => {
          allPhotos.push({
            _id: `${album._id}_img_${img._key || idx}`,
            image: urlFor(img.image) || '',
            category: img.category || album.category || 'Workshops',
            caption: img.caption || album.title || '',
            description: img.description || '',
            aspectRatio: img.aspectRatio || 'auto',
            dimensions: img.dimensions || null,
            order: 0,
            createdAt: album._createdAt || '',
          });
        });
      }
    });
  }

  if (Array.isArray(data)) {
    allPhotos.push(
      ...data.map((item) => ({
        ...item,
        image: urlFor(item.image) || '',
        category: item.category || 'Workshops',
        caption: item.caption || '',
        description: item.description || '',
        aspectRatio: item.aspectRatio || 'auto',
        dimensions: item.dimensions || null,
        order: typeof item.order === 'number' ? item.order : 0,
        createdAt: item._createdAt || '',
      }))
    );
  }

  return allPhotos
    .filter((item) => Boolean(item.image))
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      if (a.createdAt && b.createdAt) return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });
}

export function SanityDataProvider({ children }) {
  const [rawEvents, setRawEvents] = useState(FALLBACK_EVENTS);
  const [galleryItems, setGalleryItems] = useState(FALLBACK_GALLERY);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [settings, setSettings] = useState(FALLBACK_SITE_SETTINGS);

  const [loading, setLoading] = useState({
    events: true,
    gallery: true,
    testimonials: true,
    settings: true,
  });

  const [errors, setErrors] = useState({
    events: null,
    gallery: null,
    testimonials: null,
    settings: null,
  });

  useEffect(() => {
    let isMounted = true;

    if (!isSanityConfigured) {
      setLoading({ events: false, gallery: false, testimonials: false, settings: false });
      return () => {
        isMounted = false;
      };
    }

    async function fetchAll() {
      const [eventsRes, galleryRes, testimonialsRes, settingsRes] = await Promise.allSettled([
        client.fetch(EVENTS_QUERY),
        client.fetch(GALLERY_QUERY),
        client.fetch(TESTIMONIALS_QUERY),
        client.fetch(SITE_SETTINGS_QUERY),
      ]);

      if (!isMounted) return;

      // 1. Events
      if (eventsRes.status === 'fulfilled' && Array.isArray(eventsRes.value)) {
        const normalized = eventsRes.value.map((item) => {
          const parsedDate = item.date ? new Date(item.date) : null;
          const isValidDate = parsedDate && !isNaN(parsedDate.getTime());
          return {
            ...item,
            image: urlFor(item.image) || '/images/concept-artist.jpg',
            localDateKey: isValidDate ? toLocalDateKey(parsedDate) : null,
            timestamp: isValidDate ? parsedDate.getTime() : null,
          };
        });
        setRawEvents(normalized);
      } else if (eventsRes.status === 'rejected') {
        console.warn('Sanity events fetch failed, using fallback:', eventsRes.reason);
        setErrors((prev) => ({ ...prev, events: eventsRes.reason }));
        setRawEvents(FALLBACK_EVENTS);
      }

      // 2. Gallery
      if (galleryRes.status === 'fulfilled') {
        setGalleryItems(normalizeGalleryPayload(galleryRes.value));
      } else {
        console.warn('Sanity gallery fetch failed:', galleryRes.reason);
        setErrors((prev) => ({ ...prev, gallery: galleryRes.reason }));
        setGalleryItems(FALLBACK_GALLERY);
      }

      // 3. Testimonials
      if (testimonialsRes.status === 'fulfilled' && Array.isArray(testimonialsRes.value)) {
        setTestimonials(
          testimonialsRes.value.map((item) => ({
            ...item,
            avatar: item.avatar ? urlFor(item.avatar) : null,
          }))
        );
      } else if (testimonialsRes.status === 'rejected') {
        console.warn('Sanity testimonials fetch failed:', testimonialsRes.reason);
        setErrors((prev) => ({ ...prev, testimonials: testimonialsRes.reason }));
        setTestimonials(FALLBACK_TESTIMONIALS);
      }

      // 4. Site Settings
      if (settingsRes.status === 'fulfilled' && settingsRes.value) {
        setSettings({
          ...FALLBACK_SITE_SETTINGS,
          ...settingsRes.value,
        });
      } else if (settingsRes.status === 'rejected') {
        console.warn('Sanity settings fetch failed:', settingsRes.reason);
        setErrors((prev) => ({ ...prev, settings: settingsRes.reason }));
      }

      setLoading({
        events: false,
        gallery: false,
        testimonials: false,
        settings: false,
      });
    }

    fetchAll();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <SanityDataContext.Provider
      value={{
        rawEvents,
        galleryItems,
        testimonials,
        settings,
        fallbackPastEvents: FALLBACK_PAST_EVENTS,
        loading,
        errors,
      }}
    >
      {children}
    </SanityDataContext.Provider>
  );
}

export function useSanityContext() {
  return useContext(SanityDataContext);
}
