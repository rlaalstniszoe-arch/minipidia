import {TMDBMovie} from '../types';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Search: undefined;
  MovieDetail: {movie: TMDBMovie};
  SavedMovies: undefined;
};
