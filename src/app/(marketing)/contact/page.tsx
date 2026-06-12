import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "문의",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16 md:px-6">
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">문의하기</h1>
        <p className="text-muted-foreground">
          궁금한 점을 남겨 주세요. 데모 폼이며 zod 검증이 적용되어 있습니다.
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
