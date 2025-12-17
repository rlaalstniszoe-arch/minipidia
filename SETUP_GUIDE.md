# Minipidia 설정 가이드

이 문서는 Minipidia 프로젝트를 처음부터 설정하는 방법을 단계별로 안내합니다.

## 필수 준비사항

- Node.js 20 이상
- Xcode (iOS 개발용)
- CocoaPods
- Firebase 계정
- TMDB 계정

## 1. Firebase 프로젝트 설정

### 1.1 Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/) 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: minipidia)
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료

### 1.2 iOS 앱 추가

1. Firebase 콘솔에서 프로젝트 선택
2. "iOS 앱 추가" 클릭
3. Apple 번들 ID 입력: `org.reactjs.native.example.minipidia`
4. 앱 닉네임: `minipidia`
5. App Store ID는 비워두기
6. "앱 등록" 클릭

### 1.3 GoogleService-Info.plist 다운로드

1. Firebase 콘솔에서 `GoogleService-Info.plist` 파일 다운로드
2. 다운로드한 파일을 `ios/minipidia/` 폴더에 복사
3. Xcode에서 프로젝트 열기:
   ```bash
   open ios/minipidia.xcworkspace
   ```
4. 프로젝트 네비게이터에서 `minipidia` 폴더에 파일 드래그 앤 드롭
5. "Copy items if needed" 체크
6. "Add to targets: minipidia" 체크

### 1.4 Firestore Database 생성

1. Firebase 콘솔 > "빌드" > "Firestore Database"
2. "데이터베이스 만들기" 클릭
3. "프로덕션 모드로 시작" 선택
4. 위치 선택 (asia-northeast3 - Seoul 추천)
5. "사용 설정" 클릭

### 1.5 보안 규칙 설정

Firestore > 규칙 탭에서 다음 규칙 적용:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Saved movies collection
    match /saved_movies/{movieId} {
      allow read, write: if request.auth != null &&
                           request.resource.data.userId == request.auth.uid;
      allow delete: if request.auth != null &&
                      resource.data.userId == request.auth.uid;
    }
  }
}
```

### 1.6 Authentication 설정

1. Firebase 콘솔 > "빌드" > "Authentication"
2. "시작하기" 클릭
3. "로그인 방법" 탭 선택
4. "이메일/비밀번호" 활성화
5. "저장" 클릭

### 1.7 Firebase 설정 정보 수집

Firebase 콘솔 > 프로젝트 설정 > 일반 탭에서 다음 정보 복사:
- API 키
- 프로젝트 ID
- 스토리지 버킷
- 메시징 발신자 ID
- 앱 ID

## 2. TMDB API 키 발급

### 2.1 TMDB 계정 생성

1. [TMDB](https://www.themoviedb.org/) 접속
2. 회원가입 (무료)

### 2.2 API 키 발급

1. 로그인 후 프로필 > 설정
2. 왼쪽 메뉴에서 "API" 선택
3. "API 키 요청" 클릭
4. 사용 목적 선택 (Developer)
5. 필요한 정보 입력
6. API 키 (v3 auth) 복사

## 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일 생성:

```env
# TMDB API
TMDB_API_KEY=your_tmdb_api_key_here
TMDB_BASE_URL=https://api.themoviedb.org/3
TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p

# Firebase
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

**주의:** `.env` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.

## 4. iOS 설정

### 4.1 Podfile 수정 (이미 완료됨)

`ios/Podfile`에 다음이 포함되어 있는지 확인:

```ruby
use_modular_headers!
```

### 4.2 Pod 설치

iOS pod 설치 중 오류가 발생할 수 있습니다. 다음 방법들을 시도해보세요:

**방법 1: 기본 설치**
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

**방법 2: 캐시 클리어 후 재설치**
```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install --repo-update
cd ..
```

**방법 3: Ruby 버전 문제가 있는 경우**
```bash
# Ruby 3.x 이상 사용 권장
ruby --version

# rbenv 사용 시
rbenv install 3.2.0
rbenv local 3.2.0
```

## 5. 프로젝트 실행

### 5.1 의존성 설치
```bash
npm install
```

### 5.2 Metro 서버 시작
```bash
npm start
```

### 5.3 iOS 앱 실행 (새 터미널)
```bash
npm run ios
```

또는 Xcode에서 직접 실행:
```bash
open ios/minipidia.xcworkspace
```

## 6. 테스트 사용자 생성

앱이 실행되면 Firebase Authentication을 통해 테스트 사용자를 생성할 수 있습니다.

**주의:** 현재 프로젝트에는 로그인 화면이 구현되어 있지 않습니다.
다음 단계로 로그인/회원가입 화면을 추가해야 합니다.

## 다음 단계

기본 프로젝트 구조가 완성되었습니다. 추가로 구현이 필요한 기능:

1. **로그인/회원가입 화면**
   - Firebase Auth를 사용한 이메일/비밀번호 로그인
   - 회원가입 폼
   - 비밀번호 재설정

2. **에러 처리 개선**
   - 네트워크 오류 처리
   - Firebase 오류 메시지 한글화
   - 로딩 상태 개선

3. **UI/UX 개선**
   - 스켈레톤 로딩
   - Pull to Refresh
   - 무한 스크롤

4. **추가 기능**
   - 영화 필터링 (장르별, 연도별)
   - 영화 정렬 (인기도, 평점, 최신순)
   - 검색 히스토리
   - 즐겨찾기/위시리스트

## 문제 해결

### Pod 설치 오류: "cannot load such file -- kconv"

Ruby 3.4.x에서 발생하는 알려진 문제입니다.

**해결 방법:**
1. Ruby 3.2.x 사용
2. 또는 다음 명령어 실행:
   ```bash
   gem install kconv
   ```

### Firebase 초기화 오류

`GoogleService-Info.plist` 파일 위치 확인:
- Xcode 프로젝트에 정확히 추가되었는지 확인
- 파일이 `ios/minipidia/` 폴더에 있는지 확인
- Build Phases > Copy Bundle Resources에 포함되어 있는지 확인

### TMDB API 오류

- API 키가 올바른지 확인
- `.env` 파일이 프로젝트 루트에 있는지 확인
- Metro 서버 재시작 (`npm start -- --reset-cache`)

## 추가 리소스

- [React Native 공식 문서](https://reactnative.dev/)
- [Firebase React Native 가이드](https://rnfirebase.io/)
- [TMDB API 문서](https://developers.themoviedb.org/3)
- [React Navigation 문서](https://reactnavigation.org/)
