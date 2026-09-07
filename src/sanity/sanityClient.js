import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '66jpvyux';
export const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
export const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01';

export const isSanityConfigured =
  Boolean(projectId) &&
  projectId !== 'your-project-id' &&
  projectId !== 'placeholder';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // `false` ensures immediately fresh data upon publish
});

let builder = null;
try {
  builder = imageUrlBuilder(client);
} catch (e) {
  console.warn('Could not initialize imageUrlBuilder:', e);
}

export function urlFor(source) {
  if (!source) return '';
  if (typeof source === 'string') return source;

  try {
    if (builder) {
      const generated = builder.image(source).auto('format').fit('max').url();
      if (generated) return generated;
    }
  } catch (err) {
    // proceed to direct Sanity CDN URL parser
  }

  // Direct Sanity image reference resolver: image-<id>-<dimensions>-<format>
  try {
    const ref = source._ref || (typeof source === 'object' && source.asset?._ref);
    if (ref && typeof ref === 'string' && ref.startsWith('image-')) {
      const parts = ref.split('-');
      if (parts.length >= 4) {
        const id = parts[1];
        const dimensions = parts[2];
        const format = parts[3];
        return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dimensions}.${format}?auto=format&fit=max`;
      }
    }
    if (typeof source === 'object' && source.asset?.url) {
      return source.asset.url;
    }
  } catch (err) {
    console.error('Error resolving image URL:', err);
  }

  return '';
}

export default client;
