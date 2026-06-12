export const siteConfig = {
  name: "Starter Kit",
  description:
    "Next.js 16 + TypeScript + Tailwind v4 + shadcn/ui로 바로 시작하는 모던 웹 스타터킷",
  url: "https://example.com",
  mainNav: [
    { title: "홈", href: "/" },
    { title: "문의", href: "/contact" },
    { title: "대시보드", href: "/dashboard" },
  ],
  links: {
    github: "https://github.com/aerohero/nextjs-start-kit",
  },
};

export type SiteConfig = typeof siteConfig;
