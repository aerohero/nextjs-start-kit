import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">
          지금 바로 만들어 보세요
        </h2>
        <p className="max-w-xl text-muted-foreground text-balance">
          폼 검증과 대시보드 레이아웃이 어떻게 동작하는지 데모 페이지에서
          확인할 수 있습니다.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/contact">문의 폼 보기</Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/login">로그인 폼 보기</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
