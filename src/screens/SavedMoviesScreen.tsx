import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useFocusEffect} from '@react-navigation/native';
import {RootStackParamList} from '../navigation/types';
import {SavedMovie} from '../types';
import {FirestoreService} from '../services';
import {getImageUrl, TMDB_IMAGE_SIZES} from '../config/tmdb';

type SavedMoviesScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SavedMovies'
>;

interface Props {
  navigation: SavedMoviesScreenNavigationProp;
}

const SavedMoviesScreen: React.FC<Props> = ({navigation}) => {
  const [savedMovies, setSavedMovies] = useState<SavedMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadSavedMovies();
    }, []),
  );

  const loadSavedMovies = async () => {
    try {
      setLoading(true);
      const movies = await FirestoreService.getSavedMovies();
      setSavedMovies(movies);
    } catch (error) {
      console.error('Error loading saved movies:', error);
      Alert.alert('오류', '저장된 영화를 불러올 수 없습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMovie = async (movieId: number) => {
    Alert.alert(
      '삭제 확인',
      '이 영화를 저장 목록에서 제거하시겠습니까?',
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            try {
              await FirestoreService.removeSavedMovie(movieId);
              setSavedMovies(prev => prev.filter(m => m.movieId !== movieId));
              Alert.alert('성공', '영화가 삭제되었습니다.');
            } catch (error) {
              console.error('Error removing movie:', error);
              Alert.alert('오류', '영화를 삭제할 수 없습니다.');
            }
          },
        },
      ],
    );
  };

  const renderMovieItem = ({item}: {item: SavedMovie}) => {
    const posterUrl = getImageUrl(item.posterPath, TMDB_IMAGE_SIZES.POSTER.SMALL);

    // Convert SavedMovie to TMDBMovie format for navigation
    const tmdbMovie = {
      id: item.movieId,
      title: item.title,
      original_title: item.originalTitle,
      overview: item.overview,
      poster_path: item.posterPath,
      backdrop_path: item.backdropPath,
      release_date: item.releaseDate,
      vote_average: item.voteAverage,
      vote_count: item.voteCount,
      popularity: item.popularity,
      adult: item.adult,
      video: item.video,
      genre_ids: item.genreIds,
      original_language: item.originalLanguage,
    };

    return (
      <TouchableOpacity
        style={styles.movieItem}
        onPress={() => navigation.navigate('MovieDetail', {movie: tmdbMovie})}>
        {posterUrl ? (
          <Image source={{uri: posterUrl}} style={styles.poster} />
        ) : (
          <View style={[styles.poster, styles.posterPlaceholder]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
        <View style={styles.movieInfo}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.originalTitle} numberOfLines={1}>
            {item.originalTitle}
          </Text>
          <Text style={styles.savedDate}>
            저장일: {new Date(item.savedAt).toLocaleDateString('ko-KR')}
          </Text>
          <View style={styles.bottomInfo}>
            <Text style={styles.year}>
              {item.releaseDate ? item.releaseDate.split('-')[0] : 'N/A'}
            </Text>
            <Text style={styles.rating}>⭐ {item.voteAverage.toFixed(1)}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleRemoveMovie(item.movieId)}>
          <Text style={styles.deleteButtonText}>❌</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#e50914" />
      </View>
    );
  }

  if (savedMovies.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>저장된 영화가 없습니다.</Text>
        <Text style={styles.emptySubText}>
          영화를 검색하고 저장해보세요!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          총 {savedMovies.length}개의 영화
        </Text>
      </View>
      <FlatList
        data={savedMovies}
        renderItem={renderMovieItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  header: {
    padding: 16,
    backgroundColor: '#1a1a1a',
  },
  headerText: {
    fontSize: 16,
    color: '#ccc',
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
  },
  listContainer: {
    padding: 16,
  },
  movieItem: {
    flexDirection: 'row',
    backgroundColor: '#1e1e1e',
    borderRadius: 8,
    marginBottom: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  poster: {
    width: 100,
    height: 150,
    backgroundColor: '#333',
  },
  posterPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
    fontSize: 12,
  },
  movieInfo: {
    flex: 1,
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  originalTitle: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  savedDate: {
    fontSize: 12,
    color: '#4caf50',
    marginBottom: 8,
  },
  bottomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  year: {
    fontSize: 12,
    color: '#999',
  },
  rating: {
    fontSize: 12,
    color: '#ffd700',
    fontWeight: '600',
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 16,
  },
  deleteButtonText: {
    fontSize: 16,
  },
});

export default SavedMoviesScreen;
