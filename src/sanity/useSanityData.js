import { useMemo } from 'react';
import { useSanityContext } from './SanityDataContext';
import { useLanguage } from '../i18n/LanguageContext';
import { FALLBACK_SITE_SETTINGS } from './fallbackData';

/**
 * Format a date string into readable localized European format (24h time for Germany)
 */
export function formatEventDateTime(dateString, language = 'en') {
  if (!dateString) {
    return {
      date: language === 'es' ? 'Próximamente' : 'Upcoming',
      shortDate: language === 'es' ? 'Pronto' : 'Soon',
      time: '',
    };
  }
  try {
    const dateObj = new Date(dateString);
    if (isNaN(dateObj.getTime())) {
      return { date: dateString, shortDate: dateString, time: '' };
    }

    const locale = language === 'es' ? 'es-ES' : 'en-GB';
    const rawDate = dateObj.toLocaleDateString(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const date = rawDate.charAt(0).toUpperCase() + rawDate.slice(1);

    const shortDate = dateObj.toLocaleDateString(locale, {
      day: 'numeric',
      month: 'short',
    });

    const time = dateObj.toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    return { date, shortDate, time };
  } catch {
    return { date: dateString, shortDate: dateString, time: '' };
  }
}

/**
 * Hook to access cached Sanity events, separated automatically into upcoming and past
 */
export function useEvents() {
  const ctx = useSanityContext();
  const { language } = useLanguage();

  const rawEvents = ctx?.rawEvents || [];
  const fallbackPast = ctx?.fallbackPastEvents || [];

  const { upcomingEvents, pastEvents, featuredEvents, allEvents } = useMemo(() => {
    const nowStartOfDay = new Date();
    nowStartOfDay.setHours(0, 0, 0, 0);
    const threshold = nowStartOfDay.getTime();

    const localized = rawEvents.map((item) => {
      const { date, shortDate, time } = formatEventDateTime(item.date, language);
      return {
        ...item,
        formattedDate: date,
        shortDate,
        formattedTime: item.duration ? `${time} (${item.duration})` : time,
        rawTime: time,
      };
    });

    const upcoming = localized.filter((e) => !e.timestamp || e.timestamp >= threshold);
    const past = localized
      .filter((e) => e.timestamp && e.timestamp < threshold)
      .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    const featured = upcoming.filter((e) => e.isFeatured);

    return {
      upcomingEvents: upcoming,
      pastEvents: past.length > 0 ? past : fallbackPast,
      featuredEvents: featured.length > 0 ? featured.slice(0, 3) : upcoming.slice(0, 3),
      allEvents: localized,
    };
  }, [rawEvents, fallbackPast, language]);

  return {
    events: upcomingEvents,
    allEvents,
    featuredEvents,
    pastEvents,
    loading: ctx?.loading?.events ?? false,
    error: ctx?.errors?.events ?? null,
  };
}

/**
 * Hook to access cached Sanity gallery items
 */
export function useGallery(activeCategory = 'All') {
  const ctx = useSanityContext();
  const items = ctx?.galleryItems || [];
  const categories = ['All', 'Workshops', 'Process', 'Community', 'Watercolors'];

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter(
      (item) => item.category?.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [items, activeCategory]);

  return {
    items: filteredItems,
    allItems: items,
    categories,
    loading: ctx?.loading?.gallery ?? false,
    error: ctx?.errors?.gallery ?? null,
  };
}

/**
 * Hook to access cached Sanity testimonials
 */
export function useTestimonials() {
  const ctx = useSanityContext();
  return {
    testimonials: ctx?.testimonials || [],
    loading: ctx?.loading?.testimonials ?? false,
    error: ctx?.errors?.testimonials ?? null,
  };
}

/**
 * Hook to access cached Sanity site settings
 */
export function useSiteSettings() {
  const ctx = useSanityContext();
  return {
    settings: ctx?.settings || FALLBACK_SITE_SETTINGS,
    loading: ctx?.loading?.settings ?? false,
    error: ctx?.errors?.settings ?? null,
  };
}
