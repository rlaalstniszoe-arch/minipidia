// TMDB API Configuration
export const TMDB_CONFIG = {
  API_KEY: '993991d8e222dbd3cd2bd760b46060e1',
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  LANGUAGE: 'ko-KR',
} as const;

// Image sizes
export const TMDB_IMAGE_SIZES = {
  POSTER: {
    SMALL: 'w185',
    MEDIUM: 'w342',
    LARGE: 'w500',
    ORIGINAL: 'original',
  },
  BACKDROP: {
    SMALL: 'w300',
    MEDIUM: 'w780',
    LARGE: 'w1280',
    ORIGINAL: 'original',
  },
} as const;

// Helper function to get full image URL
export const getImageUrl = (
  path: string | null,
  size: string = TMDB_IMAGE_SIZES.POSTER.MEDIUM,
): string | null => {
  if (!path) return null;
  return `${TMDB_CONFIG.IMAGE_BASE_URL}/${size}${path}`;
};
