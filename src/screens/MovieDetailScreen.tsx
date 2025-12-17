import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/types';
import {FirestoreService} from '../services';
import {getImageUrl, TMDB_IMAGE_SIZES} from '../config/tmdb';

type Props = NativeStackScreenProps<RootStackParamList, 'MovieDetail'>;

const MovieDetailScreen: React.FC<Props> = ({route}) => {
  const {movie} = route.params;
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkIfSaved();
  }, []);

  const checkIfSaved = async () => {
    const saved = await FirestoreService.isMovieSaved(movie.id);
    setIsSaved(saved);
  };

  const handleSaveToggle = async () => {
    try {
      setLoading(true);
      if (isSaved) {
        await FirestoreService.removeSavedMovie(movie.id);
        setIsSaved(false);
        Alert.alert('성공', '저장 목록에서 제거되었습니다.');
      } else {
        await FirestoreService.saveMovie(movie);
        setIsSaved(true);
        Alert.alert('성공', '저장 목록에 추가되었습니다.');
      }
    } catch (error) {
      console.error('Error toggling save:', error);
      Alert.alert('오류', '작업을 완료할 수 없습니다.');
    } finally {
      setLoading(false);
    }
  };

  const backdropUrl = getImageUrl(
    movie.backdrop_path,
    TMDB_IMAGE_SIZES.BACKDROP.LARGE,
  );
  const posterUrl = getImageUrl(movie.poster_path, TMDB_IMAGE_SIZES.POSTER.LARGE);

  return (
    <ScrollView style={styles.container}>
      {backdropUrl && (
        <Image source={{uri: backdropUrl}} style={styles.backdrop} />
      )}

      <View style={styles.content}>
        <View style={styles.headerSection}>
          {posterUrl && (
            <Image source={{uri: posterUrl}} style={styles.poster} />
          )}
          <View style={styles.headerInfo}>
            <Text style={styles.title}>{movie.title}</Text>
            {movie.original_title !== movie.title && (
              <Text style={styles.originalTitle}>{movie.original_title}</Text>
            )}
            <View style={styles.metaInfo}>
              <Text style={styles.year}>
                {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
              </Text>
              <Text style={styles.rating}>
                ⭐ {movie.vote_average.toFixed(1)} ({movie.vote_count} votes)
              </Text>
            </View>
            <Text style={styles.popularity}>
              인기도: {movie.popularity.toFixed(0)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.saveButton,
            isSaved && styles.savedButton,
            loading && styles.disabledButton,
          ]}
          onPress={handleSaveToggle}
          disabled={loading}>
          <Text style={styles.saveButtonText}>
            {loading
              ? '처리 중...'
              : isSaved
                ? '❤️ 저장됨'
                : '🤍 저장하기'}
          </Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>줄거리</Text>
          <Text style={styles.overview}>
            {movie.overview || '줄거리 정보가 없습니다.'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>상세 정보</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>개봉일:</Text>
            <Text style={styles.infoValue}>
              {movie.release_date || 'N/A'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>원어:</Text>
            <Text style={styles.infoValue}>
              {movie.original_language.toUpperCase()}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>성인 영화:</Text>
            <Text style={styles.infoValue}>{movie.adult ? '예' : '아니오'}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  backdrop: {
    width: '100%',
    height: 200,
    backgroundColor: '#333',
  },
  content: {
    padding: 16,
  },
  headerSection: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  originalTitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 12,
  },
  metaInfo: {
    marginBottom: 8,
  },
  year: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    color: '#ffd700',
    fontWeight: '600',
  },
  popularity: {
    fontSize: 12,
    color: '#999',
  },
  saveButton: {
    backgroundColor: '#e50914',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  savedButton: {
    backgroundColor: '#4caf50',
  },
  disabledButton: {
    backgroundColor: '#666',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  overview: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#999',
    width: 80,
  },
  infoValue: {
    fontSize: 14,
    color: '#fff',
    flex: 1,
  },
});

export default MovieDetailScreen;
