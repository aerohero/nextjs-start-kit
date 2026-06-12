# Next.js Starter Kit

빠르게 웹 개발을 시작할 수 있는 모던 웹 스타터킷.

## 기술 스택

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first 설정, oklch 테마 토큰)
- **shadcn/ui** (radix-rhea 스타일, 23개 컴포넌트 설치)
- **lucide-react** 아이콘
- **next-themes** 다크모드 / **react-hook-form + zod** 폼 검증

## 시작하기

```bash
npm install
npm run dev
```

| 경로 | 내용 |
|---|---|
| `/` | 랜딩 페이지 (히어로 · 기능 소개 · CTA) |
| `/contact` | 문의 폼 (zod 검증 데모) |
| `/login` | 로그인 폼 (zod 검증 데모) |
| `/dashboard` | 사이드바 대시보드 셸 |
| `/sitemap.xml`, `/robots.txt` | SEO 기본기 |

## 컴포넌트 계층 구조

낮은 계층 → 높은 계층으로만 의존합니다.

| 계층 | 위치 | 내용 |
|---|---|---|
| L1 프리미티브 | `src/components/ui/` | shadcn CLI 관리 영역 (직접 수정 최소화) |
| L2 공용 조합 | `src/components/common/` | theme-provider, theme-toggle |
| L3 레이아웃 | `src/components/layout/` | site-header, main-nav, mobile-nav, site-footer, app-sidebar |
| L4 페이지 섹션 | `src/components/sections/` | hero, features, cta |
| L4 도메인 폼 | `src/components/forms/` | login-form, contact-form |

지원 모듈:

- `src/config/site.ts` — 사이트 이름/설명/URL/네비 링크의 단일 출처
- `src/lib/validations/` — zod 스키마
- `src/hooks/` — 공용 훅 (use-mobile 등)

## 라우트 구조

```
src/app/
├── layout.tsx          # 루트: 폰트 + ThemeProvider + Toaster + metadata 기본값
├── (marketing)/        # 헤더/푸터 레이아웃 — 랜딩, 문의
├── (auth)/login/       # 중앙 정렬 레이아웃 — 로그인
├── dashboard/          # 사이드바 레이아웃 — 대시보드
├── sitemap.ts
└── robots.ts
```

## 컴포넌트 추가하기

```bash
npx shadcn add <component-name>
# 레지스트리 검색
npx shadcn search @shadcn -q <keyword>
```

> 참고: 최신 shadcn 레지스트리에서 `form` 컴포넌트는 빈 스텁입니다. 폼은 `field` 컴포넌트(`Field`, `FieldLabel`, `FieldError`)와 react-hook-form `register`를 직접 조합하세요. `src/components/forms/`의 예시를 참고하면 됩니다.

## 커스터마이징 포인트

1. **사이트 정보**: `src/config/site.ts`의 name/description/url 수정 (metadata, sitemap, 네비가 모두 연동됨)
2. **테마 색상**: `src/app/globals.css`의 `:root` / `.dark` oklch 변수 수정
3. **네비게이션**: `src/config/site.ts`의 `mainNav` 배열 수정

## 주의: Next.js 16

이 프로젝트는 Next.js 16을 사용합니다. `params`/`searchParams`/`cookies()`/`headers()`는 **async 전용**입니다. 코드 작성 전 `node_modules/next/dist/docs/`의 가이드를 확인하세요 (AGENTS.md 참고).
