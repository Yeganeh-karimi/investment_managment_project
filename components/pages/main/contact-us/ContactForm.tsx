"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import type { ContactFormData } from "@/lib/types/contact.types";
import { CONTACT_SUBJECTS } from "@/lib/constants/contact.constants";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);

    try {
      console.log(data);

      await new Promise((res) => setTimeout(res, 1000));

      alert("پیام ارسال شد ✔");
      reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface border border-border rounded-2xl shadow-md p-6 sm:p-10">
      <h2 className="text-xl font-bold text-text-main mb-6">
        فرم ارسال پیام
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* نام */}
        <div>
          <Input
            {...register("fullname", {
              required: "نام الزامی است",
              minLength: { value: 3, message: "نام خیلی کوتاه است" },
            })}
            placeholder="نام و نام خانوادگی"
          />
          {errors.fullname && (
            <p className="text-error text-sm mt-1">
              {errors.fullname.message}
            </p>
          )}
        </div>

        {/* ایمیل */}
        <div>
          <Input
            {...register("email", {
              required: "ایمیل الزامی است",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "ایمیل نامعتبر است",
              },
            })}
            placeholder="ایمیل"
          />
          {errors.email && (
            <p className="text-error text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* تلفن */}
        <div>
          <Input
            {...register("phone", {
              required: "شماره تماس الزامی است",
              minLength: { value: 10, message: "شماره نامعتبر است" },
            })}
            placeholder="شماره تماس"
          />
          {errors.phone && (
            <p className="text-error text-sm mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* موضوع */}
        <select
          {...register("subject", {
            required: "انتخاب موضوع الزامی است",
          })}
          className="w-full h-9 rounded-lg border border-border bg-surface px-2.5 text-sm text-text-main focus:outline-none focus:border-primary"
        >
          <option value="">انتخاب موضوع</option>
          {CONTACT_SUBJECTS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        {/* پیام */}
        <textarea
          {...register("message", {
            required: "پیام الزامی است",
            minLength: { value: 10, message: "پیام خیلی کوتاه است" },
          })}
          rows={5}
          placeholder="متن پیام"
          className="w-full rounded-lg border border-border bg-surface px-2.5 py-2 text-sm text-text-main focus:outline-none focus:border-primary"
        />

        {errors.message && (
          <p className="text-error text-sm">
            {errors.message.message}
          </p>
        )}

        {/* دکمه */}
        <button
          disabled={loading}
          className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition disabled:opacity-60"
        >
          {loading ? "در حال ارسال..." : "ارسال پیام"}
        </button>
      </form>
    </div>
  );
}