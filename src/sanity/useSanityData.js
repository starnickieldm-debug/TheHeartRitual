import { useState, useEffect } from 'react';
import client, { isSanityConfigured, urlFor } from './sanityClient';
import {
  EVENTS_QUERY,
  FEATURED_EVENTS_QUERY,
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

/**
 * Format a date string into readable English format
 */
export function formatEventDateTime(dateString) {
  if (!dateString) return { date: 'Upcoming', time: 'TBA' };
  try {
    const dateObj = new Date(dateString);
    const date = dateObj.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    const time = dateObj.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return { date, time };
  } catch {
    return { date: dateString, time: '' };
  }
}

/**
 * Hook to fetch events from Sanity.io with graceful fallback
 */
export function useEvents() {
  const [events, setEvents] = useState([]);
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchEvents() {
      if (!isSanityConfigured) {
        // Fallback simulation with slight delay for realistic loading skeleton feel
        setTimeout(() => {
          if (isMounted) {
            setEvents(FALLBACK_EVENTS);
            setFeaturedEvents(FALLBACK_EVENTS.filter((e) => e.isFeatured));
            setLoading(false);
          }
        }, 200);
        return;
      }

      try {
        setLoading(true);
        const data = await client.fetch(EVENTS_QUERY);

        if (isMounted) {
          if (data && data.length > 0) {
            const formatted = data.map((item) => {
              const { date, time } = formatEventDateTime(item.date);
              return {
                ...item,
                image: urlFor(item.image) || '/images/hero-bg.jpg',
                formattedDate: date,
                formattedTime: time,
              };
            });
            setEvents(formatted);
            setFeaturedEvents(formatted.filter((e) => e.isFeatured));
          } else {
            // If dataset is empty, fall back
            setEvents(FALLBACK_EVENTS);
            setFeaturedEvents(FALLBACK_EVENTS.filter((e) => e.isFeatured));
          }
          setLoading(false);
        }
      } catch (err) {
        console.warn('Sanity events fetch failed, using fallback data:', err);
        if (isMounted) {
          setEvents(FALLBACK_EVENTS);
          setFeaturedEvents(FALLBACK_EVENTS.filter((e) => e.isFeatured));
          setError(err);
          setLoading(false);
        }
      }
    }

    fetchEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  return {
    events,
    featuredEvents,
    pastEvents: FALLBACK_PAST_EVENTS,
    loading,
    error,
  };
}

/**
 * Hook to fetch gallery items from Sanity.io with graceful fallback
 */
export function useGallery(activeCategory = 'All') {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchGallery() {
      if (!isSanityConfigured) {
        setTimeout(() => {
          if (isMounted) {
            setItems(FALLBACK_GALLERY);
            setLoading(false);
          }
        }, 200);
        return;
      }

      try {
        setLoading(true);
        const data = await client.fetch(GALLERY_QUERY);

        if (isMounted) {
          if (data && data.length > 0) {
            const formatted = data
              .map((item) => ({
                ...item,
                image: urlFor(item.image) || '',
              }))
              .filter((item) => Boolean(item.image));
            setItems(formatted);
          } else {
            setItems([]);
          }
          setLoading(false);
        }
      } catch (err) {
        console.warn('Sanity gallery fetch failed:', err);
        if (isMounted) {
          setItems([]);
          setError(err);
          setLoading(false);
        }
      }
    }

    fetchGallery();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['All', 'Workshops', 'Process', 'Community', 'Watercolors'];

  const filteredItems =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category?.toLowerCase() === activeCategory.toLowerCase());

  return {
    items: filteredItems,
    allItems: items,
    categories,
    loading,
    error,
  };
}

/**
 * Hook to fetch testimonials from Sanity.io with graceful fallback
 */
export function useTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchTestimonials() {
      if (!isSanityConfigured) {
        setTimeout(() => {
          if (isMounted) {
            setTestimonials(FALLBACK_TESTIMONIALS);
            setLoading(false);
          }
        }, 200);
        return;
      }

      try {
        setLoading(true);
        const data = await client.fetch(TESTIMONIALS_QUERY);

        if (isMounted) {
          if (data && data.length > 0) {
            const formatted = data.map((item) => ({
              ...item,
              avatar: item.avatar ? urlFor(item.avatar) : null,
            }));
            setTestimonials(formatted);
          } else {
            setTestimonials([]);
          }
          setLoading(false);
        }
      } catch (err) {
        console.warn('Sanity testimonials fetch failed, using fallback data:', err);
        if (isMounted) {
          setTestimonials(FALLBACK_TESTIMONIALS);
          setError(err);
          setLoading(false);
        }
      }
    }

    fetchTestimonials();
    return () => {
      isMounted = false;
    };
  }, []);

  return { testimonials, loading, error };
}

/**
 * Hook to fetch site settings & branding from Sanity.io
 */
export function useSiteSettings() {
  const [settings, setSettings] = useState(FALLBACK_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchSettings() {
      if (!isSanityConfigured) {
        setTimeout(() => {
          if (isMounted) {
            setSettings(FALLBACK_SITE_SETTINGS);
            setLoading(false);
          }
        }, 200);
        return;
      }

      try {
        setLoading(true);
        const data = await client.fetch(SITE_SETTINGS_QUERY);

        if (isMounted) {
          if (data) {
            setSettings({
              ...FALLBACK_SITE_SETTINGS,
              ...data,
            });
          }
          setLoading(false);
        }
      } catch (err) {
        console.warn('Sanity settings fetch failed, using fallback:', err);
        if (isMounted) {
          setSettings(FALLBACK_SITE_SETTINGS);
          setError(err);
          setLoading(false);
        }
      }
    }

    fetchSettings();
    return () => {
      isMounted = false;
    };
  }, []);

  return { settings, loading, error };
}
