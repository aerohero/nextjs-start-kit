"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { contactSchema, type ContactValues } from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const { errors, isSubmitting } = form.formState;

  function onSubmit(values: ContactValues) {
    toast.success("문의가 접수되었습니다", {
      description: `${values.name}님, 데모 폼이라 실제로 전송되지는 않습니다.`,
    });
    form.reset();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">이름</FieldLabel>
          <Input
            id="name"
            placeholder="홍길동"
            aria-invalid={!!errors.name}
            {...form.register("name")}
          />
          <FieldError errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="contact-email">이메일</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">메시지</FieldLabel>
          <Textarea
            id="message"
            placeholder="문의 내용을 입력해 주세요."
            rows={5}
            aria-invalid={!!errors.message}
            {...form.register("message")}
          />
          <FieldDescription>10자 이상 1000자 이하</FieldDescription>
          <FieldError errors={[errors.message]} />
        </Field>
        <Button type="submit" disabled={isSubmitting} className="self-start">
          보내기
        </Button>
      </FieldGroup>
    </form>
  );
}
