
"use client";

import Link from "next/link";
import { Smartphone, TrendingUp, Briefcase } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";

import { SignupFormValues } from "@/lib/types/auth.types";
import { signupSchema } from "@/lib/validation/auth.validation";

import {
  authRegisterCreate,
} from "@/lib/api/generated/auth/auth";

type Props = {
  onSendOtp: (mobile: string) => void;
};

export default function SignupForm({ onSendOtp }: Props) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
  resolver: zodResolver(signupSchema),
  mode: "onBlur",
  defaultValues: {
    role: "investor",
    terms: false,
    mobile: "",
  },
});

  const selectedRole = watch("role");

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    try {
      const phoneNumber = data.mobile.startsWith("+98")
        ? data.mobile
        : `+98${data.mobile.replace(/^0/, "")}`;

      const role =
        data.role === "investor"
          ? "INVESTOR"
          : "PROJECT_OWNER";

      await authRegisterCreate({
        phone_number: phoneNumber,
        role,
      });

      onSendOtp(phoneNumber);
    } catch (error) {
      console.error("REGISTER ERROR:", error);
    }
  };

  return (
    <>
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <Smartphone className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-text-main">
          ایجاد حساب کاربری
        </h1>

        <p className="text-sm text-text-muted">
          ثبت‌نام سریع و امن در سامانه سرمایه‌گذاری
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        {/* Mobile */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-text-main">
            <Smartphone className="h-4 w-4" />
            شماره موبایل
          </label>

          <Input
            dir="ltr"
            placeholder="09123456789"
            className="h-12 border border-border bg-gray-50 px-4"
            {...register("mobile")}
          />

          {errors.mobile && (
            <p className="mt-1 text-xs text-red-500">
              {errors.mobile.message}
            </p>
          )}
        </div>

        {/* Role */}
        <div>
          <h3 className="mb-3 text-sm font-bold text-text-main">
            انتخاب نقش کاربری
          </h3>

          <div className="grid grid-cols-2 gap-3">
            {/* Investor */}
            <label className="cursor-pointer">
              <input
                type="radio"
                value="investor"
                className="hidden"
                {...register("role")}
              />

              <div
                className={`
                  rounded-xl border p-4 text-center transition
                  ${
                    selectedRole === "investor"
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border hover:border-primary"
                  }
                `}
              >
                <TrendingUp className="mx-auto mb-2 h-6 w-6 text-primary" />

                <span className="text-sm font-bold">
                  سرمایه‌گذار
                </span>
              </div>
            </label>

            {/* Project Owner */}
            <label className="cursor-pointer">
              <input
                type="radio"
                value="executor"
                className="hidden"
                {...register("role")}
              />

              <div
                className={`
                  rounded-xl border p-4 text-center transition
                  ${
                    selectedRole === "executor"
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border hover:border-primary"
                  }
                `}
              >
                <Briefcase className="mx-auto mb-2 h-6 w-6 text-primary" />

                <span className="text-sm font-bold">
                  مجری پروژه
                </span>
              </div>
            </label>
          </div>

          {errors.role && (
            <p className="mt-2 text-xs text-red-500">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* Terms */}
        <div>
          <label className="flex items-start gap-2 text-sm text-text-main">
            <input
              type="checkbox"
              className="mt-1 accent-primary"
              {...register("terms")}
            />

            قوانین و مقررات را می‌پذیرم
          </label>

          {errors.terms && (
            <p className="mt-1 text-xs text-red-500">
              {errors.terms.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl bg-primary font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          {isSubmitting ? "در حال ثبت‌نام..." : "ارسال کد تایید"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm">
        <span className="text-text-muted">
          حساب کاربری دارید؟
        </span>

        <Link
          href="/login"
          className="mr-2 font-bold text-primary"
        >
          ورود به سامانه
        </Link>
      </div>
    </>
  );
}

