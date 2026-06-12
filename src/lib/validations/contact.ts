import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상 입력해 주세요."),
  email: z.email("올바른 이메일을 입력해 주세요."),
  message: z
    .string()
    .min(10, "메시지는 10자 이상 입력해 주세요.")
    .max(1000, "메시지는 1000자 이하로 입력해 주세요."),
});

export type ContactValues = z.infer<typeof contactSchema>;
