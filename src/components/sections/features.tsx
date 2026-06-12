import {
  BlocksIcon,
  LayoutDashboardIcon,
  MoonIcon,
  PaletteIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: BlocksIcon,
    title: "shadcn/ui 컴포넌트",
    description:
      "버튼부터 사이드바까지 23개 컴포넌트가 계층 구조로 설치되어 있습니다.",
  },
  {
    icon: MoonIcon,
    title: "다크모드",
    description:
      "next-themes 기반 라이트/다크/시스템 테마 전환이 기본 제공됩니다.",
  },
  {
    icon: ShieldCheckIcon,
    title: "타입 세이프 폼",
    description:
      "react-hook-form + zod 조합으로 검증되는 로그인/문의 폼 예시 포함.",
  },
  {
    icon: LayoutDashboardIcon,
    title: "대시보드 셸",
    description:
      "접을 수 있는 사이드바와 브레드크럼을 갖춘 앱 레이아웃이 준비되어 있습니다.",
  },
  {
    icon: SearchIcon,
    title: "SEO 기본기",
    description:
      "메타데이터 템플릿, sitemap.xml, robots.txt가 사이트 설정과 연동됩니다.",
  },
  {
    icon: PaletteIcon,
    title: "Tailwind v4",
    description:
      "CSS-first 테마 토큰(oklch)으로 디자인 시스템을 한 곳에서 관리합니다.",
  },
];

export function Features() {
  return (
    <section className="border-t bg-muted/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-20 md:px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            필요한 것이 모두 들어 있습니다
          </h2>
          <p className="max-w-xl text-muted-foreground text-balance">
            어떤 웹 프로젝트에서도 필요한 공통 기반을 우선순위에 따라
            구성했습니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-2 size-6 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
