# VibeCoding Backend

Node.js + Express 기반 백엔드 API 서버

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 참고하여 `.env` 파일을 생성하고 필요한 환경 변수를 설정하세요.

### 3. 서버 실행

#### 개발 모드 (자동 재시작)
```bash
npm run dev
```

#### 프로덕션 모드
```bash
npm start
```

## API 엔드포인트

### 기본
- `GET /` - 서버 정보
- `GET /health` - 헬스 체크

## 프로젝트 구조

```
Back-end/
├── src/
│   └── index.js          # 메인 서버 파일
├── .env                  # 환경 변수 (git에 포함되지 않음)
├── .env.example          # 환경 변수 예시
├── .gitignore           # Git 제외 파일 목록
├── package.json         # 프로젝트 의존성 및 스크립트
└── README.md            # 프로젝트 문서
```

## 기술 스택

- **Node.js** - 런타임 환경
- **Express** - 웹 프레임워크
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - 환경 변수 관리
- **nodemon** - 개발 중 자동 재시작

## 개발 가이드

추가적인 라우트나 기능이 필요한 경우 `src/` 디렉토리 내에 모듈을 추가하세요.

예시:
```
src/
├── index.js
├── routes/
│   ├── users.js
│   └── posts.js
├── controllers/
├── models/
└── middleware/
```
