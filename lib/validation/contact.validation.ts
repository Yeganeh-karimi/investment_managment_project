import { z } from "zod";

export const contactFormSchema = z.object({
  fullname: z
    .string({ required_error: "نام و نام خانوادگی الزامی است" })
    .min(3, "نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد")
    .max(50, "نام و نام خانوادگی نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(/^[\u0600-\u06FF\s]+$/, "نام و نام خانوادگی باید فقط شامل حروف فارسی باشد"),

  email: z
    .string({ required_error: "ایمیل الزامی است" })
    .min(1, "ایمیل الزامی است")
    .email("فرمت ایمیل معتبر نیست")
    .max(100, "ایمیل نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد"),

  phone: z
    .string({ required_error: "شماره تماس الزامی است" })
    .min(1, "شماره تماس الزامی است")
    .regex(/^09\d{9}$/, "شماره تماس باید با ۰۹ شروع و ۱۱ رقم باشد"),

  subject: z
    .string({ required_error: "انتخاب موضوع الزامی است" })
    .min(1, "انتخاب موضوع الزامی است"),

  message: z
    .string({ required_error: "متن پیام الزامی است" })
    .nonempty("متن پیام الزامی است")
    .min(10, "متن پیام باید حداقل ۱۰ کاراکتر باشد")
    .max(1000, "متن پیام نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;