# ToastMeal-client

학교 급식 앱의 클라이언트입니다. 우리 학교의 이번 주 급식을 보고, 급식에 별점을 주고, 학교 게시판에 글을 씁니다.
해커톤 저장소 [The-Toast/tlqkf](https://github.com/The-Toast/tlqkf)를 Expo 앱 + Spring Boot 서버로 다시 만든 개인 프로젝트입니다.

- 서버: [ToastMeal-server](https://github.com/yechan0616/ToastMeal-server)
- 학교·급식은 서버가 NEIS에서 가져옵니다. 앱은 외부 API를 직접 부르지 않습니다.

## 화면

| 화면              | 내용                                                                                                            |
| ----------------- | --------------------------------------------------------------------------------------------------------------- |
| 로그인 · 회원가입 | 이메일 로그인, 가입은 이메일 인증코드 → 비밀번호 설정, 비밀번호 재설정. 오류는 토스트와 빨간 밑줄로 알려 줍니다 |
| 급식              | 월~금 날짜 줄(주말이면 다음 주), 끼니별 메뉴·알레르기·열량, 평균 별점                                           |
| 급식 상세         | AI 급식판 이미지, 별점 주기·취소(낙관적 업데이트), 영양 정보·원산지                                             |
| 게시판            | 우리 학교 글 목록(무한 스크롤), 글 쓰기·수정·삭제, 댓글                                                         |
| 마이              | 닉네임, 학교 변경, 비밀번호 변경, 로그아웃, 회원 탈퇴                                                           |

## 구현하면서 신경 쓴 것

- **디자인 시스템** — Figma 디자인의 색·글꼴(Pretendard)·간격을 `@meal/theme` 토큰으로 옮기고, 디자인이 없는 화면도 같은 토큰과 공용 컴포넌트(`FormScreen`, `TextField`, `Toast`)로 만들었습니다. 라이트·다크 모드를 같은 토큰 구조로 지원합니다.
- **날짜는 Asia/Seoul 기준** — 급식 주간과 오늘 표시는 기기 시간대가 아니라 서울 날짜로 계산합니다. 원본은 `toISOString()`으로 날짜를 만들어 한국 오전에 하루가 밀렸습니다.
- **API 타입 공유** — 서버 OpenAPI 명세에서 `@meal/api-types`를 생성해 응답 타입을 손으로 만들지 않습니다.
- **세션** — 서버가 발급한 토큰은 `expo-secure-store`에만 두고, 401이면 한 곳에서 로그아웃합니다.
- **기능 단위 구조** — `app`(라우트) / `features`(도메인) / `shared`(공용)로 나누고, import 방향을 ESLint로 막습니다.

## 기술 스택

|             |                                                                                                             |
| ----------- | ----------------------------------------------------------------------------------------------------------- |
| 모노레포    | pnpm 10, Turborepo, TypeScript, ESLint, Prettier                                                            |
| 앱          | Expo SDK 58 (React Native 0.88, React 19.3), Expo Router, TanStack Query 5, Emotion, expo-font (Pretendard) |
| 공용 패키지 | `@meal/theme`(디자인 토큰), `@meal/api-types`(OpenAPI 생성 타입)                                            |

## 실행

pnpm만 있으면 됩니다. Node는 pnpm이 맞는 버전(`devEngines`)을 받아 씁니다.
서버가 `http://localhost:8080`에 떠 있어야 합니다.

```bash
pnpm install
cp apps/mobile/.env.example apps/mobile/.env.local
pnpm --filter @meal/mobile start      # Expo Go로 QR 스캔, i = iOS 시뮬레이터
pnpm lint && pnpm typecheck
pnpm --filter @meal/api-types generate   # 서버 API가 바뀌었을 때
```
