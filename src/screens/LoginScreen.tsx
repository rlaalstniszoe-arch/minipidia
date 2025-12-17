import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import auth from '@react-native-firebase/auth';

const LoginScreen = () => {
  const [loading, setLoading] = useState(false);

  const handleAnonymousLogin = async () => {
    try {
      setLoading(true);
      await auth().signInAnonymously();
      console.log('User signed in anonymously');
      // Navigation will be handled automatically by auth state change
    } catch (error: any) {
      console.error('Error signing in anonymously:', error);
      Alert.alert(
        '로그인 오류',
        error.message || '익명 로그인 중 문제가 발생했습니다.',
      );
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>🎬</Text>
        <Text style={styles.title}>Minipidia</Text>
        <Text style={styles.subtitle}>
          영화를 검색하고{'\n'}저장하세요
        </Text>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleAnonymousLogin}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginButtonText}>익명으로 시작하기</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.infoText}>
          익명 로그인으로 앱의 모든 기능을{'\n'}바로 사용할 수 있습니다
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#999',
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 26,
  },
  loginButton: {
    backgroundColor: '#e50914',
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default LoginScreen;
