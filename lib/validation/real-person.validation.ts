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

});

export type RealPersonFormValues = z.infer<typeof realPersonSchema>;

export const realPersonResolver = zodResolver(realPersonSchema);