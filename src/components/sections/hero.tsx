import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center md:px-6 md:py-32">
      <Badge variant="secondary">Next.js 16 · Tailwind v4 · shadcn/ui</Badge>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
        바로 시작하는 모던 웹 스타터킷
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground text-balance">
        레이아웃, 다크모드, 폼, 대시보드, SEO까지 갖춘 출발점. 설정 대신
        제품에 집중하세요.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/dashboard">
            시작하기
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
            GitHub
          </Link>
        </Button>
      </div>
    </section>
  );
}
