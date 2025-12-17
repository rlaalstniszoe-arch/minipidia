import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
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

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

type TabType = '영화' | '시리즈';

const HomeScreen: React.FC<Props> = ({navigation}) => {
  const [selectedTab, setSelectedTab] = useState<TabType>('영화');
  const [nowPlayingMovies, setNowPlayingMovies] = useState<TMDBMovie[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const [nowPlayingResponse, upcomingResponse] = await Promise.all([
        TMDBService.getNowPlayingMovies(),
        TMDBService.getUpcomingMovies(),
      ]);
      setNowPlayingMovies(nowPlayingResponse.results);
      setUpcomingMovies(upcomingResponse.results);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderMovieItem = ({item}: {item: TMDBMovie}) => {
    const posterUrl = getImageUrl(item.poster_path, TMDB_IMAGE_SIZES.POSTER.MEDIUM);

    return (
      <TouchableOpacity
        style={styles.movieCard}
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
          <Text style={styles.year}>
            {item.release_date ? item.release_date.split('-')[0] : 'N/A'}
          </Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>⭐ {item.vote_average.toFixed(1)}</Text>
          </View>
        </View>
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

  const renderSection = (title: string, movies: TMDBMovie[]) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <FlatList
        data={movies}
        renderItem={renderMovieItem}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === '영화' && styles.activeTab]}
            onPress={() => setSelectedTab('영화')}>
            <Text
              style={[
                styles.tabText,
                selectedTab === '영화' && styles.activeTabText,
              ]}>
              영화
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === '시리즈' && styles.activeTab]}
            onPress={() => setSelectedTab('시리즈')}>
            <Text
              style={[
                styles.tabText,
                selectedTab === '시리즈' && styles.activeTabText,
              ]}>
              시리즈
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('Search')}>
            <Text style={styles.headerButtonText}>검색</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.navigate('SavedMovies')}>
            <Text style={styles.headerButtonText}>마이</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={[{key: 'content'}]}
        renderItem={() => (
          <View>
            {renderSection('현재 상영작', nowPlayingMovies)}
            {renderSection('공개 예정작', upcomingMovies)}
          </View>
        )}
        keyExtractor={item => item.key}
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
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 16,
  },
  tab: {
    paddingBottom: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#fff',
  },
  tabText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
  },
  activeTabText: {
    color: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },
  headerButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  headerButtonText: {
    color: '#999',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  horizontalList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  movieCard: {
    width: 140,
    marginRight: 12,
  },
  poster: {
    width: 140,
    height: 210,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  posterPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#666',
  },
  movieInfo: {
    marginTop: 8,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  year: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 11,
    color: '#ffd700',
    fontWeight: '600',
  },
});

export default HomeScreen;
