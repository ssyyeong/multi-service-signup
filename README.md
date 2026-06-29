# 멀티 서비스 회원가입 시스템

커뮤니티 · 뉴스 구독 · 쇼핑 멤버십 3개 서비스의 회원가입 페이지를 하나의 코드베이스에서 운영하는 프로젝트입니다.

---

## 실행 및 빌드 방법

### 설치

```bash
npm install
```

### 개발 서버 (서비스별)

```bash
npm run dev:community   # http://localhost:5173/community.html
npm run dev:news        # http://localhost:5173/news.html
npm run dev:shopping    # http://localhost:5173/shopping.html
```

### 프로덕션 빌드

```bash
npm run build
```

빌드 결과물은 `dist/` 디렉토리에 서비스별 독립 HTML로 생성됩니다.

```
dist/
├── community.html
├── news.html
├── shopping.html
└── assets/
```

### 빌드 결과 미리보기

```bash
npm run preview:community
npm run preview:news
npm run preview:shopping
```

### 기타

```bash
npm run typecheck   # TypeScript 타입 체크
npm run lint        # 린트 (oxlint)
```

---

## 기술 스택

| 구분 | 선택 | 이유 |
|---|---|---|
| 번들러 | Vite | 멀티 엔트리 빌드 지원, 빠른 HMR |
| 언어 | TypeScript (strict) | 과제 필수 요건 |
| UI | React 19 | 과제 필수 요건 |
| 스타일링 | styled-components | ThemeProvider로 서비스별 테마 토큰 주입 |
| 폼 | React Hook Form | 비제어 컴포넌트 기반, 성능 우수 |
| 상태 관리 | Zustand | 인증 상태·약관 등 폼 외부 상태 관리 |
| Mock API | MSW (Mock Service Worker) | 네트워크 레이어에서 인터셉트, 실제 fetch 코드 그대로 사용 가능 |

---

## 주요 설계 선택과 트레이드오프

### 1. ServiceConfig 기반 선언적 구조

새 서비스 추가 시 `config.ts` 파일 하나만 작성하면 됩니다.

```ts
// src/services/newservice/config.ts
export const newServiceConfig: ServiceConfig = {
  serviceId: 'newservice',
  title: '새 서비스 회원가입',
  bannerImage: '/assets/newservice-banner.svg',
  theme: 'purple',
  fields: ['id', 'password', 'passwordConfirm', 'phone'],
  terms: [
    { id: 'service', label: '서비스 이용약관', required: true },
    { id: 'privacy', label: '개인정보 수집 및 이용', required: true },
  ],
}
```

`SignupForm`은 `config.fields` 배열 순서대로 필드를 렌더링하므로, 입력 항목 추가·순서 변경도 config 수정만으로 대응됩니다.

**트레이드오프**: 새 `FieldType`(예: `email`)이 필요한 경우 `types.ts`의 유니온 타입과 `SignupForm`의 렌더 맵에 각각 한 줄씩 추가가 필요합니다. config만으로 완전한 무코드 확장은 아니지만, 변경 범위가 명확하고 TypeScript가 누락을 컴파일 타임에 잡아줍니다.

### 2. 상태 관리 이원화 (RHF + Zustand)

| 상태 종류 | 관리 주체 | 이유 |
|---|---|---|
| 입력값, 유효성 | React Hook Form | 폼 특화 라이브러리, 비제어 방식으로 리렌더 최소화 |
| 휴대폰 인증 상태 | Zustand | 여러 컴포넌트에서 공유, 타이머·API 상태 등 복합 상태 |
| 약관 동의 상태 | Zustand | 전체 동의·개별 동의 동기화 로직 포함 |

RHF만 쓰면 인증 상태를 `watch`로 끌어올려야 해서 복잡도가 올라가고, Zustand만 쓰면 입력 필드마다 리렌더가 발생합니다. 역할을 분리해 각자 잘하는 영역을 담당하게 했습니다.

### 3. 서비스별 독립 빌드 (라우팅 아님)

Vite의 `rollupOptions.input`에 서비스별 HTML을 멀티 엔트리로 등록했습니다.

```ts
// vite.config.ts
input: {
  community: resolve(__dirname, 'community.html'),
  news:      resolve(__dirname, 'news.html'),
  shopping:  resolve(__dirname, 'shopping.html'),
}
```

**트레이드오프**: 공통 청크(React, styled-components 등)는 자동으로 분리되어 재사용되지만, 각 HTML은 별도 파일이라 서버 배포 시 파일별 라우팅 설정이 필요합니다.

### 4. 휴대폰 인증 상태 머신

인증 흐름을 5가지 상태로 명확히 구분했습니다.

```
idle → pending (인증번호 받기 클릭, 타이머 시작)
         ↓
      verifying (확인 버튼 클릭, API 요청 중)
         ↓
      success / pending (성공 / 코드 불일치)
         ↓
      expired (타이머 만료)
         ↓
      pending (재전송 클릭)
```

각 상태에 따라 UI(버튼 활성화, 메시지, 타이머 표시)가 명확히 달라져 사용자 혼란을 방지하고, `verifying` 상태에서 중복 요청을 원천 차단합니다.

### 5. MSW를 통한 Mock API

개발 환경에서만 MSW worker를 활성화하므로, 프로덕션 빌드에는 Mock 코드가 포함되지 않습니다.

```ts
async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import('../../mocks/browser');
    return worker.start({ onUnhandledRequest: 'bypass' });
  }
}
```

Mock 규칙:
- `123456` → 인증 성공 (HTTP 200)
- `999999` → 일시적 오류 (HTTP 500)
- 그 외 → 인증 실패 (HTTP 200, reason: MISMATCH)
- 응답 지연: 0.5~1.5초 랜덤

---

## 확장성 설계

### 새 서비스 추가 시

1. `src/services/{서비스명}/config.ts` 작성
2. `src/services/{서비스명}/index.tsx` 작성 (기존 파일 복사 후 config만 교체)
3. `{서비스명}.html` 추가
4. `vite.config.ts`의 `input`에 한 줄 추가

### 새 필드 타입 추가 시 (예: 이메일)

1. `src/config/types.ts`의 `FieldType` 유니온에 `'email'` 추가
2. `src/features/signup/types.ts`에 필드 및 validation 규칙 추가
3. `src/components/fields/EmailField.tsx` 컴포넌트 작성
4. `src/features/signup/SignupForm.tsx`의 렌더 맵에 case 추가

TypeScript strict 모드 덕분에 어느 한 곳이라도 빠지면 컴파일 에러가 발생해 누락을 방지합니다.

---

## 프로젝트 구조

```
src/
├── config/
│   └── types.ts              # ServiceConfig 타입 (확장의 기준점)
│
├── services/                 # 서비스별 진입점
│   ├── community/
│   │   ├── index.tsx         # React 마운트 + MSW 초기화
│   │   └── config.ts         # 서비스 선언
│   ├── news/
│   └── shopping/
│
├── features/signup/
│   ├── SignupPage.tsx         # 페이지 레이아웃
│   ├── SignupForm.tsx         # config 기반 필드 조립 + 제출 조건
│   ├── useSignupStore.ts      # Zustand (인증 상태, 약관)
│   ├── usePhoneVerify.ts      # 인증 타이머 + API 훅
│   └── types.ts              # RHF 폼 타입 + validation 규칙
│
├── components/
│   ├── fields/
│   │   ├── InputField.tsx     # 범용 입력 필드 (비밀번호 토글 포함)
│   │   ├── PhoneField.tsx     # 휴대폰 인증 UI
│   │   └── BirthdateField.tsx # 생년월일 입력
│   ├── terms/
│   │   └── TermsGroup.tsx     # 약관 전체/개별 동의
│   └── layout/
│       └── Banner.tsx         # 서비스 배너 이미지
│
├── mocks/
│   ├── handlers.ts            # MSW 핸들러 (/api/verify)
│   └── browser.ts             # MSW worker 설정
│
└── styles/
    ├── theme.ts               # 서비스별 테마 토큰
    ├── GlobalStyle.ts         # CSS 리셋
    └── styled.d.ts            # DefaultTheme 타입 확장
```

---

## AI 활용 내용

Claude (claude.ai)를 개발 전반에 걸쳐 활용했습니다.

**설계 단계**
- `ServiceConfig` 타입 구조 설계 및 트레이드오프 검토
- 상태 관리 이원화 전략 (RHF vs Zustand 역할 분담) 논의
- 휴대폰 인증 상태 머신 설계 (`idle / pending / verifying / success / expired`)

**구현 단계**
- 컴포넌트 초안 코드 생성 후 직접 검토·수정
- TypeScript strict 오류 해결
- MSW 핸들러 및 Vite 멀티 엔트리 설정

**활용 방식**
설계 의도와 구조는 직접 결정하고, 반복적인 boilerplate 코드와 타입 정의에 AI를 적극 활용했습니다. 생성된 코드는 매 단계 직접 리뷰하며 진행했습니다.
