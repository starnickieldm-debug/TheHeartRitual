/**
 * Resolves the most fitting Tailwind aspect-ratio class based on
 * explicit Sanity configuration or auto-detected image dimensions.
 */
export function getAspectRatioClass(item) {
  if (!item) return 'aspect-[4/3]';

  // 1. Explicit choice from Sanity
  if (item.aspectRatio && item.aspectRatio !== 'auto') {
    switch (item.aspectRatio) {
      case 'tall':
        return 'aspect-[9/16]';
      case 'portrait':
        return 'aspect-[3/4]';
      case 'square':
        return 'aspect-square';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'wide':
        return 'aspect-[16/9]';
      default:
        break;
    }
  }

  // 2. Auto-detection from image asset metadata dimensions
  const ar = item.dimensions?.aspectRatio;
  if (typeof ar === 'number' && ar > 0) {
    if (ar < 0.65) {
      // Very tall / vertical phone photo (e.g. 9:16)
      return 'aspect-[9/16]';
    }
    if (ar < 0.88) {
      // Standard portrait / vertical artwork (e.g. 3:4, 4:5)
      return 'aspect-[3/4]';
    }
    if (ar <= 1.18) {
      // Square / near-square
      return 'aspect-square';
    }
    if (ar <= 1.55) {
      // Standard landscape / horizontal
      return 'aspect-[4/3]';
    }
    // Wide landscape / panoramic (e.g. 16:9)
    return 'aspect-[16/9]';
  }

  // 3. Fallback
  return 'aspect-[4/3]';
}
