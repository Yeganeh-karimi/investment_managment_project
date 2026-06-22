import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const completeInformationSchema = z.object({
  legal_entity_subtype: z.enum([
    "non-governmental",
    "governmental",
    "educational",
  ]),

  companyNameFn: z
    .string()
    .min(1, "نام شرکت الزامی است")
    .min(2, "نام شرکت باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام شرکت نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد")
    .regex(/^[\u0600-\u06FF\s\-\.]+$/, "نام شرکت فقط می‌تواند شامل حروف فارسی باشد"),

  companyNameEn: z
    .string()
    .min(1, "نام شرکت به لاتین الزامی است")
    .min(2, "نام شرکت لاتین باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام شرکت لاتین نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد")
    .regex(/^[a-zA-Z\s\-\.]+$/, "نام شرکت لاتین فقط می‌تواند شامل حروف انگلیسی باشد"),

  CeoNameFn: z
    .string()
    .min(1, "نام مدیرعامل الزامی است")
    .min(2, "نام مدیرعامل باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام مدیرعامل نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(/^[\u0600-\u06FF\s]+$/, "نام مدیرعامل فقط می‌تواند شامل حروف فارسی باشد"),

  CeoNameEn: z
    .string()
    .min(1, "نام مدیرعامل به لاتین الزامی است")
    .min(2, "نام مدیرعامل لاتین باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام مدیرعامل لاتین نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(/^[a-zA-Z\s]+$/, "نام مدیرعامل فقط می‌تواند شامل حروف انگلیسی باشد"),

  managerNameFa: z
    .string()
    .min(1, "نام خانوادگی مدیر الزامی است")
    .min(2, "نام خانوادگی مدیر باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی مدیر نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(/^[\u0600-\u06FF\s]+$/, "نام خانوادگی مدیر فقط می‌تواند شامل حروف فارسی باشد"),

  country: z.string().min(1, "انتخاب کشور الزامی است"),

  province: z
    .string()
    .min(1, "استان الزامی است")
    .min(2, "نام استان باید حداقل ۲ کاراکتر باشد")
    .max(50)
    .regex(/^[\u0600-\u06FF\s\-]+$/),

  city: z
    .string()
    .min(1, "شهر الزامی است")
    .min(2, "نام شهر باید حداقل ۲ کاراکتر باشد")
    .max(50)
    .regex(/^[\u0600-\u06FF\s\-]+$/),

  postalCode: z
    .string()
    .min(1, "کد پستی الزامی است")
    .length(10, "کد پستی باید ۱۰ رقمی باشد")
    .regex(/^\d{10}$/),

  phone: z.string().min(1, "شماره تلفن الزامی است"),

  fax: z.string().min(1, "شماره فکس الزامی است"),

  email: z
    .string()
    .min(1, "ایمیل الزامی است")
    .email("فرمت ایمیل نامعتبر است"),

  question: z.string().min(1, "انتخاب پرسش محرمانه الزامی است"),

  answer: z.string().min(1, "پاسخ الزامی است"),

  privacy_settings: z.enum(["private", "public"]),

  // ✅ اضافه شد فقط این بخش
  password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),

  confirmPassword: z.string().min(8, "تکرار رمز عبور الزامی است"),
})
// ✅ این قسمت مهمه (مقایسه دو فیلد)
.refine((data) => data.password === data.confirmPassword, {
  message: "رمز عبور و تکرار آن یکسان نیست",
  path: ["confirmPassword"],
});

export type CompleteInformationFormValues = z.infer<
  typeof completeInformationSchema
>;

export const completeInformationResolver = zodResolver(
  completeInformationSchema
);