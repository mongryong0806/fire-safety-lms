# 특급 소방안전관리자 맞춤형 학습 플랫폼 — 정적 웹 배포 가이드

본 패키지는 서버나 데이터베이스 없이 동작하는 순수 정적 PWA(Progressive Web App) 웹 애플리케이션입니다.

## 포함 파일
- `index.html`: 메인 앱 쉘 (4대 학습 모듈 · 반응형 375px/1280px · 오프라인 지원)
- `data/qbank_v2_1.json`: 문제은행 데이터 JSON (1차 객관식 · 2차 서술/실무 · 핵심 OX)
- `manifest.webmanifest`, `sw.js`, `assets/icon.svg`: 모바일 홈 화면 설치 및 오프라인 캐시
- `_headers`: 정적 호스팅용 보안 및 캐시 HTTP 헤더

## 30초 무료 정적 호스팅 배포 방법

### 1. Cloudflare Pages (권장 · 무제한 대역폭 무료)
1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Direct Upload** 선택.
2. 프로젝트 이름 입력 후 이 폴더 전체를 드래그&드롭 업로드.
3. 배포 완료 즉시 HTTPS 도메인 발급 (`_headers` 자동 적용).

### 2. GitHub Pages
1. 신규 저장소 생성 후 이 폴더의 파일들을 루트에 업로드(Push).
2. **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`) 선택 후 저장.

### 3. Vercel
1. 신규 프로젝트 생성 또는 CLI에서 정적 디렉터리 배포 실행 (Framework Preset: `Other`, Build Command: 없음, Output Directory: `.`).

## 유의사항
- 본 학습 플랫폼은 한국소방안전원 공식 기출문제지가 아닌 자체 재구성 학습 보조 자료입니다.
- 시험 응시 전 최신 개정 소방관계법령 원문을 최종 확인하시기 바랍니다.
