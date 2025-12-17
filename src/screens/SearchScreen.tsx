import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';
import {TMDBMovie} from '../types';
import {TMDBService} from '../services';
import {getImageUrl, TMDB_IMAGE_SIZES} from '../config/tmdb';

type SearchScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Search'
>;

interface Props {
  navigation: SearchScreenNavigationProp;
}

const SearchScreen: React.FC<Props> = ({navigation}) => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [recentMovies, setRecentMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  React.useEffect(() => {
    loadRecentMovies();
  }, []);

  const loadRecentMovies = async () => {
    try {
      const response = await TMDBService.getPopularMovies();
      setRecentMovies(response.results.slice(0, 4));
    } catch (error) {
      console.error('Error loading recent movies:', error);
    }
  };

  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setSearched(true);
      console.log('Searching for:', query);
      const response = await TMDBService.searchMovies(query);
      console.log('Search response:', response);
      setMovies(response.results);
    } catch (error) {
      console.error('Error searching movies:', error);
      if (error instanceof Error) {
        console.error('Error message:', error.message);
      }
      // Show empty results on error
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const renderMovieItem = ({item}: {item: TMDBMovie}) => {
    const posterUrl = getImageUrl(item.poster_path, TMDB_IMAGE_SIZES.POSTER.SMALL);

    return (
      <TouchableOpacity
        style={styles.movieItem}
        onPress={() => navigation.navigate('MovieDetail', {movie: item})}>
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
            {item.original_title}
          </Text>
          <Text style={styles.overview} numberOfLines={3}>
            {item.overview || '줄거리 정보가 없습니다.'}
          </Text>
          <View style={styles.bottomInfo}>
            <Text style={styles.year}>
              {item.release_date ? item.release_date.split('-')[0] : 'N/A'}
            </Text>
            <Text style={styles.rating}>⭐ {item.vote_average.toFixed(1)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderRecentItem = ({item}: {item: TMDBMovie}) => {
    const posterUrl = getImageUrl(
      item.poster_path,
      TMDB_IMAGE_SIZES.POSTER.MEDIUM,
    );

    return (
      <TouchableOpacity
        style={styles.recentItem}
        onPress={() => navigation.navigate('MovieDetail', {movie: item})}>
        {posterUrl ? (
          <Image source={{uri: posterUrl}} style={styles.recentPoster} />
        ) : (
          <View style={[styles.recentPoster, styles.posterPlaceholder]}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="영화 제목을 입력하세요..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoFocus
        />
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#e50914" />
        </View>
      ) : searched && movies.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>검색 결과가 없습니다.</Text>
        </View>
      ) : !searched ? (
        <View style={styles.defaultContainer}>
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>최근 본 작품</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>모두 삭제</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={recentMovies}
            renderItem={renderRecentItem}
            keyExtractor={item => item.id.toString()}
            numColumns={4}
            contentContainerStyle={styles.recentList}
            columnWrapperStyle={styles.recentRow}
          />
        </View>
      ) : (
        <FlatList
          data={movies}
          renderItem={renderMovieItem}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#1a1a1a',
  },
  searchInput: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
  },
  defaultContainer: {
    flex: 1,
    padding: 16,
  },
  recentSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  viewAll: {
    fontSize: 14,
    color: '#999',
  },
  recentList: {
    paddingBottom: 16,
  },
  recentRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  recentItem: {
    width: '23%',
  },
  recentPoster: {
    width: '100%',
    aspectRatio: 2 / 3,
    backgroundColor: '#333',
    borderRadius: 8,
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
  overview: {
    fontSize: 13,
    color: '#ccc',
    lineHeight: 18,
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
});

export default SearchScreen;
