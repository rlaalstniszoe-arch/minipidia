import axios from 'axios';
import {TMDBMovie, TMDBSearchResponse} from '../types';
import {TMDB_CONFIG} from '../config/tmdb';

const tmdbApi = axios.create({
  baseURL: TMDB_CONFIG.BASE_URL,
  params: {
    api_key: TMDB_CONFIG.API_KEY,
    language: TMDB_CONFIG.LANGUAGE,
  },
});

export class TMDBService {
  /**
   * Search movies by query
   * @param query - Search term
   * @param page - Page number (default: 1)
   * @returns Promise with search results
   */
  static async searchMovies(
    query: string,
    page: number = 1,
  ): Promise<TMDBSearchResponse> {
    try {
      const response = await tmdbApi.get<TMDBSearchResponse>('/search/movie', {
        params: {
          query,
          page,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  }

  /**
   * Get movie details by ID
   * @param movieId - TMDB movie ID
   * @returns Promise with movie details
   */
  static async getMovieDetails(movieId: number): Promise<TMDBMovie> {
    try {
      const response = await tmdbApi.get<TMDBMovie>(`/movie/${movieId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      throw error;
    }
  }

  /**
   * Get popular movies
   * @param page - Page number (default: 1)
   * @returns Promise with popular movies
   */
  static async getPopularMovies(page: number = 1): Promise<TMDBSearchResponse> {
    try {
      const response = await tmdbApi.get<TMDBSearchResponse>('/movie/popular', {
        params: {
          page,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      throw error;
    }
  }

  /**
   * Get now playing movies
   * @param page - Page number (default: 1)
   * @returns Promise with now playing movies
   */
  static async getNowPlayingMovies(
    page: number = 1,
  ): Promise<TMDBSearchResponse> {
    try {
      const response = await tmdbApi.get<TMDBSearchResponse>(
        '/movie/now_playing',
        {
          params: {
            page,
          },
        },
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      throw error;
    }
  }

  /**
   * Get upcoming movies
   * @param page - Page number (default: 1)
   * @returns Promise with upcoming movies
   */
  static async getUpcomingMovies(
    page: number = 1,
  ): Promise<TMDBSearchResponse> {
    try {
      const response = await tmdbApi.get<TMDBSearchResponse>(
        '/movie/upcoming',
        {
          params: {
            page,
          },
        },
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching upcoming movies:', error);
      throw error;
    }
  }
}
