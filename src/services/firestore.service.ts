import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import {SavedMovie, TMDBMovie} from '../types';
import {COLLECTIONS} from '../config/firebase';

export class FirestoreService {
  /**
   * Create or update user document
   * @param userId - Firebase Auth UID
   * @param displayName - Optional display name
   */
  static async createUser(
    userId: string,
    displayName?: string,
  ): Promise<void> {
    try {
      await firestore().collection(COLLECTIONS.USERS).doc(userId).set(
        {
          displayName: displayName || 'Anonymous',
          createdAt: firestore.FieldValue.serverTimestamp(),
          updatedAt: firestore.FieldValue.serverTimestamp(),
        },
        {merge: true},
      );
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  /**
   * Save a movie to user's collection
   * @param movie - TMDB movie object
   * @returns Promise with the saved document ID
   */
  static async saveMovie(movie: TMDBMovie): Promise<string> {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const savedMovie = {
        userId,
        movieId: movie.id,
        title: movie.title,
        originalTitle: movie.original_title,
        overview: movie.overview,
        posterPath: movie.poster_path,
        backdropPath: movie.backdrop_path,
        releaseDate: movie.release_date,
        voteAverage: movie.vote_average,
        voteCount: movie.vote_count,
        popularity: movie.popularity,
        adult: movie.adult,
        video: movie.video,
        genreIds: movie.genre_ids,
        originalLanguage: movie.original_language,
        savedAt: firestore.FieldValue.serverTimestamp(),
      };

      const docRef = await firestore()
        .collection(COLLECTIONS.SAVED_MOVIES)
        .add(savedMovie);

      return docRef.id;
    } catch (error) {
      console.error('Error saving movie:', error);
      throw error;
    }
  }

  /**
   * Remove a saved movie by TMDB movie ID
   * @param movieId - TMDB movie ID
   */
  static async removeSavedMovie(movieId: number): Promise<void> {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const snapshot = await firestore()
        .collection(COLLECTIONS.SAVED_MOVIES)
        .where('userId', '==', userId)
        .where('movieId', '==', movieId)
        .get();

      const batch = firestore().batch();
      snapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
      });

      await batch.commit();
    } catch (error) {
      console.error('Error removing saved movie:', error);
      throw error;
    }
  }

  /**
   * Get all saved movies for current user
   * @returns Promise with array of saved movies
   */
  static async getSavedMovies(): Promise<SavedMovie[]> {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) {
        console.warn('User not authenticated, returning empty array');
        return [];
      }

      const snapshot = await firestore()
        .collection(COLLECTIONS.SAVED_MOVIES)
        .where('userId', '==', userId)
        .orderBy('savedAt', 'desc')
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as SavedMovie[];
    } catch (error) {
      console.error('Error fetching saved movies:', error);
      throw error;
    }
  }

  /**
   * Check if a movie is already saved
   * @param movieId - TMDB movie ID
   * @returns Promise with boolean
   */
  static async isMovieSaved(movieId: number): Promise<boolean> {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) {
        return false;
      }

      const snapshot = await firestore()
        .collection(COLLECTIONS.SAVED_MOVIES)
        .where('userId', '==', userId)
        .where('movieId', '==', movieId)
        .limit(1)
        .get();

      return !snapshot.empty;
    } catch (error) {
      console.error('Error checking if movie is saved:', error);
      return false;
    }
  }

  /**
   * Get saved movie document by TMDB movie ID
   * @param movieId - TMDB movie ID
   * @returns Promise with SavedMovie or null
   */
  static async getSavedMovieByTMDBId(
    movieId: number,
  ): Promise<SavedMovie | null> {
    try {
      const userId = auth().currentUser?.uid;
      if (!userId) {
        return null;
      }

      const snapshot = await firestore()
        .collection(COLLECTIONS.SAVED_MOVIES)
        .where('userId', '==', userId)
        .where('movieId', '==', movieId)
        .limit(1)
        .get();

      if (snapshot.empty) {
        return null;
      }

      const doc = snapshot.docs[0];
      return {
        id: doc.id,
        ...doc.data(),
      } as SavedMovie;
    } catch (error) {
      console.error('Error getting saved movie:', error);
      return null;
    }
  }
}
