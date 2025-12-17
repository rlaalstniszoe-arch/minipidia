# Minipidia

영화 검색 및 저장 앱 - TMDB API와 Firebase를 활용한 iOS 앱

## 주요 기능

- 🎬 TMDB API를 통한 영화 검색
- 🔥 Firebase Auth를 통한 사용자 인증
- 📚 Firestore를 통한 영화 저장 및 관리
- ⭐ 영화 상세 정보 확인
- 💾 저장한 영화 목록 관리

## 기술 스택

- React Native 0.83.0
- TypeScript
- Firebase (Auth, Firestore)
- TMDB API
- React Navigation

## 프로젝트 구조

```
src/
├── screens/          # 화면 컴포넌트
│   ├── HomeScreen.tsx
│   ├── SearchScreen.tsx
│   ├── MovieDetailScreen.tsx
│   └── SavedMoviesScreen.tsx
├── navigation/       # 네비게이션 설정
│   ├── AppNavigator.tsx
│   └── types.ts
├── services/         # API 서비스
│   ├── tmdb.service.ts
│   └── firestore.service.ts
├── types/            # TypeScript 타입 정의
│   └── movie.ts
├── config/           # 설정 파일
│   ├── firebase.ts
│   └── tmdb.ts
└── components/       # 재사용 가능한 컴포넌트
```

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. iOS 설정

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### 3. 환경 변수 설정

`.env` 파일을 생성하고 다음 값들을 설정하세요:

```env
TMDB_API_KEY=your_tmdb_api_key
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

### 4. Firebase 설정

1. [Firebase Console](https://console.firebase.google.com/)에서 프로젝트 생성
2. iOS 앱 추가
3. `GoogleService-Info.plist` 파일을 다운로드하여 `ios/minipidia/` 폴더에 추가
4. Firestore Database 생성
5. Authentication에서 이메일/비밀번호 인증 활성화

### 5. TMDB API 키 발급

1. [TMDB](https://www.themoviedb.org/)에서 계정 생성
2. Settings > API에서 API 키 발급

### 6. 앱 실행

```bash
# Metro 서버 시작
npm start

# iOS 실행
npm run ios
```

## 데이터베이스 구조

### users Collection

```typescript
{
  userId: string;           // Firebase Auth UID (Document ID)
  createdAt: Timestamp;
  displayName?: string;
}
```

### saved_movies Collection

```typescript
{
  documentId: string;       // Auto-generated
  userId: string;           // FK - 사용자 ID
  savedAt: Timestamp;       // 저장 시간

  // TMDB API 데이터
  id: number;               // TMDB 영화 ID
  title: string;
  original_title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  genre_ids: number[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  video: boolean;
  original_language: string;
}
```

## 화면 구성

1. **HomeScreen** - 인기 영화 목록
2. **SearchScreen** - 영화 검색
3. **MovieDetailScreen** - 영화 상세 정보 및 저장
4. **SavedMoviesScreen** - 저장한 영화 목록

## 개발 노트

- iOS 최소 버전: iOS 13.0
- New Architecture 지원
- TypeScript strict mode 사용
- Firebase Modular SDK 사용

## 문제 해결

### iOS Pod 설치 오류

만약 `pod install` 중 오류가 발생하면:

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install --repo-update
```

### Firebase 설정 오류

`GoogleService-Info.plist` 파일이 올바른 위치에 있는지 확인하세요:
- 위치: `ios/minipidia/GoogleService-Info.plist`

## 라이선스

MIT
