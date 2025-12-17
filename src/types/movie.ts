// TMDB API Response Types
export interface TMDBMovie {
  poster_path: string | null;
  adult: boolean;
  overview: string;
  release_date: string;
  genre_ids: number[];
  id: number;
  original_title: string;
  original_language: string;
  title: string;
  backdrop_path: string | null;
  popularity: number;
  vote_count: number;
  video: boolean;
  vote_average: number;
}

export interface TMDBSearchResponse {
  page: number;
  results: TMDBMovie[];
  total_results: number;
  total_pages: number;
}

// Firestore saved_movies Collection Types
export interface SavedMovie {
  id: string;
  userId: string;
  movieId: number;
  title: string;
  originalTitle: string;
  overview: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseDate: string;
  voteAverage: number;
  voteCount: number;
  popularity: number;
  adult: boolean;
  video: boolean;
  genreIds: number[];
  originalLanguage: string;
  savedAt: any; // Firebase Timestamp or Date
}

// User Types
export interface User {
  uid: string;
  displayName?: string;
  createdAt: Date;
}
