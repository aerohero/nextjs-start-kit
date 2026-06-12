# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # 개발 서버 (Turbopack, http://localhost:3000)
npm run build    # 프로덕션 빌드 (타입 체크 포함)
npm run lint     # ESLint (flat config)
```

테스트 러너는 없다. 변경 검증은 `npm run build` + `npm run lint` + 해당 페이지 렌더 확인으로 한다.

shadcn 컴포넌트 추가/검색:

```bash
npx shadcn add <name>              # src/components/ui/에 생성
npx shadcn search @shadcn -q <kw>  # 레지스트리 검색 (네임스페이스 @shadcn 필수)
```

## 버전 관련 주의사항 (학습 데이터와 다름)

- **Next.js 16**: `params`/`searchParams`/`cookies()`/`headers()`는 async 전용. Turbopack이 dev/build 기본. API 사용 전 `node_modules/next/dist/docs/01-app/`의 해당 가이드를 읽을 것 (AGENTS.md 요구사항).
- **Tailwind v4 (CSS-first)**: `tailwind.config` 파일이 없다. 테마 토큰(oklch)·다크모드 variant는 전부 `src/app/globals.css`의 `@theme inline` 블록에서 관리한다.
- **shadcn radix-rhea 스타일**: 통합 `radix-ui` 패키지 사용 (`@radix-ui/react-*` 아님). `form` 컴포넌트는 레지스트리에서 빈 스텁(deprecated) — 폼은 `field` 컴포넌트(`Field`/`FieldLabel`/`FieldError`) + react-hook-form `register` 조합을 쓴다 (`src/components/forms/` 참고).
- **zod 4**: `z.email()` 사용 (`z.string().email()`은 구버전 API).
- **lucide-react 1.x**: named export 방식은 동일.

## Architecture

### 컴포넌트 계층 — 낮은 계층으로만 의존 (역방향 금지)

| 계층 | 위치 | 비고 |
|---|---|---|
| L1 프리미티브 | `src/components/ui/` | shadcn CLI 관리 영역. 직접 수정 최소화, 추가는 CLI로 |
| L2 공용 조합 | `src/components/common/` | theme-provider, theme-toggle |
| L3 레이아웃 | `src/components/layout/` | site-header/footer, main/mobile-nav, app-sidebar |
| L4 페이지 단위 | `src/components/sections/`, `src/components/forms/` | 랜딩 섹션, 도메인 폼 |

### 설정의 단일 출처

`src/config/site.ts`(이름/설명/URL/네비 링크)가 루트 metadata, sitemap.ts, robots.ts, 헤더/푸터/모바일 네비에 모두 연동된다. 사이트 정보 변경은 이 파일만 수정하면 된다.

### 라우트 그룹별 레이아웃

- `(marketing)/` — SiteHeader + SiteFooter 레이아웃 (랜딩 `/`, 문의 `/contact`)
- `(auth)/` — 레이아웃 없이 페이지 자체 중앙 정렬 (`/login`)
- `dashboard/` — SidebarProvider + AppSidebar + 브레드크럼 레이아웃
- 루트 `layout.tsx`에 ThemeProvider(next-themes) + **TooltipProvider**(sidebar 툴팁이 의존) + Toaster(sonner)가 있다. 이 Provider들을 제거하면 사이드바/토스트가 깨진다.

### 폼 패턴

zod 스키마는 `src/lib/validations/`에 분리. 폼 컴포넌트는 `zodResolver` + `register` + `<Field data-invalid>` + `<FieldError errors={[...]}>` 패턴 (`login-form.tsx`가 기준 예시). 백엔드 없음 — 제출은 sonner 토스트 데모까지만.

### 기타

- `src/hooks/use-mobile.ts`의 eslint-disable 주석은 shadcn 생성 코드의 신규 lint 규칙 회피용 — 제거하면 lint가 깨진다.
- 사이드바의 "사용자"/"설정" 메뉴는 의도적 placeholder(`href="#"`).
