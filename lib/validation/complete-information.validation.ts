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
    .regex(
      /^[\u0600-\u06FF\s\-\.]+$/,
      "نام شرکت فقط می‌تواند شامل حروف فارسی باشد"
    ),

  companyNameEn: z
    .string()
    .min(1, "نام شرکت به لاتین الزامی است")
    .min(2, "نام شرکت لاتین باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام شرکت لاتین نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد")
    .regex(
      /^[a-zA-Z\s\-\.]+$/,
      "نام شرکت لاتین فقط می‌تواند شامل حروف انگلیسی باشد"
    ),

  CeoNameFn: z
    .string()
    .min(1, "نام مدیرعامل الزامی است")
    .min(2, "نام مدیرعامل باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام مدیرعامل نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[\u0600-\u06FF\s]+$/,
      "نام مدیرعامل فقط می‌تواند شامل حروف فارسی باشد"
    ),

  CeoNameEn: z
    .string()
    .min(1, "نام مدیرعامل به لاتین الزامی است")
    .min(2, "نام مدیرعامل لاتین باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام مدیرعامل لاتین نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[a-zA-Z\s]+$/,
      "نام مدیرعامل لاتین فقط می‌تواند شامل حروف انگلیسی باشد"
    ),

  managerNameFa: z
    .string()
    .min(1, "نام خانوادگی مدیر الزامی است")
    .min(2, "نام خانوادگی مدیر باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی مدیر نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[\u0600-\u06FF\s]+$/,
      "نام خانوادگی مدیر فقط می‌تواند شامل حروف فارسی باشد"
    ),

  country: z.string().min(1, "انتخاب کشور الزامی است"),

  province: z
    .string()
    .min(1, "استان الزامی است")
    .min(2, "نام استان باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام استان نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[\u0600-\u06FF\s\-]+$/,
      "نام استان فقط می‌تواند شامل حروف فارسی باشد"
    ),

  city: z
    .string()
    .min(1, "شهر الزامی است")
    .min(2, "نام شهر باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام شهر نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[\u0600-\u06FF\s\-]+$/,
      "نام شهر فقط می‌تواند شامل حروف فارسی باشد"
    ),

  postalCode: z
    .string()
    .min(1, "کد پستی الزامی است")
    .length(10, "کد پستی باید ۱۰ رقمی باشد")
    .regex(/^\d{10}$/, "کد پستی باید شامل ۱۰ رقم باشد")
    .refine(
      (val) => val !== "0000000000" && val !== "1111111111",
      "کد پستی نامعتبر است"
    ),

  phone: z
    .string()
    .min(1, "شماره تلفن الزامی است")
    .regex(
      /^0[1-9]\d{1,3}-\d{7,8}$/,
      "فرمت شماره تلفن نامعتبر است. مثال: 021-12345678"
    )
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 11;
    }, "شماره تلفن باید بین ۱۰ تا ۱۱ رقم باشد"),

  fax: z
    .string()
    .min(1, "شماره فکس الزامی است")
    .regex(
      /^0[1-9]\d{1,3}-\d{7,8}$/,
      "فرمت شماره فکس نامعتبر است. مثال: 021-12345678"
    )
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 11;
    }, "شماره فکس باید بین ۱۰ تا ۱۱ رقم باشد"),

  email: z
    .string()
    .min(1, "ایمیل الزامی است")
    .email("فرمت ایمیل نامعتبر است")
    .max(254, "ایمیل نمی‌تواند بیشتر از ۲۵۴ کاراکتر باشد")
    .refine((val) => {
      const domain = val.split("@")[1];
      return domain && !domain.includes("..") && domain.split(".").length >= 2;
    }, "دامنه ایمیل نامعتبر است"),

  question: z.string().min(1, "انتخاب پرسش محرمانه الزامی است"),

  answer: z
    .string()
    .min(1, "پاسخ محرمانه الزامی است")
    .min(3, "پاسخ محرمانه باید حداقل ۳ کاراکتر باشد")
    .max(100, "پاسخ محرمانه نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد")
    .refine(
      (val) => val.trim().length >= 3,
      "پاسخ محرمانه نمی‌تواند فقط شامل فاصله باشد"
    ),

  privacy_settings: z.enum(["private", "public"]),
});

export type CompleteInformationFormValues = z.infer<
  typeof completeInformationSchema
>;

export const completeInformationResolver = zodResolver(completeInformationSchema);