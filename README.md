# 웹사이트 단어 분석기

웹사이트의 URL을 입력하면 해당 사이트에서 사용된 단어들을 분석하여 빈도순으로 보여주는 웹 애플리케이션입니다.

## 주요 기능

- 🔍 웹사이트 URL 입력 및 자동 분석
- 📊 단어 사용 통계 (전체/고유/한글/영어 단어 수)
- 📝 상위 100개 단어 빈도 테이블
- 📈 단어별 사용 비율 시각화

## 기술 스택

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Cheerio (HTML 파싱)
- Axios (HTTP 요청)

## Vercel 배포 방법

### 1. GitHub에 코드 업로드

먼저 이 프로젝트를 GitHub 리포지토리에 업로드하세요:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin [your-github-repo-url]
git push -u origin main
```

### 2. Vercel에 배포

#### 방법 A: Vercel 웹사이트에서 배포

1. [vercel.com](https://vercel.com)에 접속하여 로그인
2. "New Project" 클릭
3. GitHub 리포지토리 연결
4. 프로젝트 선택 후 "Import" 클릭
5. 설정 확인 (Next.js가 자동 감지됨)
6. "Deploy" 클릭

#### 방법 B: Vercel CLI로 배포

```bash
# Vercel CLI 설치
npm install -g vercel

# 프로젝트 디렉토리에서 실행
vercel

# 프로덕션 배포
vercel --prod
```

### 3. 환경 설정

별도의 환경 변수 설정은 필요하지 않습니다. 기본 설정으로 바로 배포됩니다.

## 로컬 개발

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 http://localhost:3000 접속
```

## 프로젝트 구조

```
site-word-analyzer/
├── app/
│   ├── globals.css          # 전역 스타일
│   ├── layout.tsx           # 루트 레이아웃
│   └── page.tsx             # 메인 페이지
├── pages/
│   └── api/
│       └── analyze.ts       # 웹사이트 분석 API
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 사용 방법

1. 웹사이트 URL 입력 (예: `naver.com` 또는 `https://naver.com`)
2. "분석하기" 버튼 클릭
3. 분석 결과 확인:
   - 전체 통계 (단어 개수, 고유 단어 등)
   - 상위 100개 단어 빈도 테이블

## 주의사항

- CORS 정책으로 인해 일부 웹사이트는 분석이 불가능할 수 있습니다
- 로봇 차단 정책이 있는 사이트는 접근이 제한될 수 있습니다
- 분석 시간은 웹사이트 크기에 따라 달라질 수 있습니다

## 라이선스

MIT
