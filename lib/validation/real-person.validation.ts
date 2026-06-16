import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const realPersonSchema = z.object({
  firstName: z
    .string()
    .min(1, "نام الزامی است")
    .min(2, "نام باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(/^[\u0600-\u06FF\s]+$/, "نام فقط می‌تواند شامل حروف فارسی باشد"),

  lastName: z
    .string()
    .min(1, "نام خانوادگی الزامی است")
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد")
    .max(50, "نام خانوادگی نمی‌تواند بیشتر از ۵۰ کاراکتر باشد")
    .regex(
      /^[\u0600-\u06FF\s]+$/,
      "نام خانوادگی فقط می‌تواند شامل حروف فارسی باشد"
    ),

  nationalityCode: z
    .string()
    .min(1, "کد ملی الزامی است")
    .length(10, "کد ملی باید ۱۰ رقمی باشد")
    .regex(/^\d{10}$/, "کد ملی باید شامل ۱۰ رقم باشد"),

  dateOfBirth: z
    .string()
    .min(1, "تاریخ تولد الزامی است")
    .regex(
      /^1[3-4]\d{2}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/,
      "فرمت تاریخ تولد باید 13xx/xx/xx باشد"
    ),
});

export type RealPersonFormValues = z.infer<typeof realPersonSchema>;

export const realPersonResolver = zodResolver(realPersonSchema);