import { z } from "zod";

const mobileRegex = /^09\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, "نام کاربری الزامی است")
    .refine(
      (value) =>
        mobileRegex.test(value) ||
        emailRegex.test(value),
      {
        message: "شماره موبایل یا ایمیل معتبر نیست",
      }
    ),

  password: z
    .string()
    .min(1, "رمز عبور الزامی است")
    .min(8, "رمز عبور حداقل ۸ کاراکتر باشد"),

  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<
  typeof loginSchema
>;