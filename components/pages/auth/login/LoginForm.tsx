"use client";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { User, Lock, LogIn } from "lucide-react";

import { Input } from "@/components/ui/input";
import { LoginFormValues } from "@/lib/types/auth.types";

type LoginFormProps = {
  onOtpLogin: () => void;
};

const mobileRegex = /^09\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({ onOtpLogin }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<LoginFormValues>();

  const validateUsername = (value: string) => {
    if (!value) return "نام کاربری الزامی است";

    const isValid =
      mobileRegex.test(value) || emailRegex.test(value);

    if (!isValid) {
      return "شماره موبایل یا ایمیل معتبر نیست";
    }

    return true;
  };

  const onSubmit = (data: LoginFormValues) => {
    const usernameError = validateUsername(data.username);

    if (usernameError !== true) {
      setError("username", {
        type: "manual",
        message: usernameError,
      });
      return;
    }

    console.log("LOGIN WITH PASSWORD:", data);
  };

  const handleOtpLogin = () => {
    const username = getValues("username");

    const error = validateUsername(username);

    if (error !== true) {
      setError("username", {
        type: "manual",
        message: error,
      });
      return;
    }

    onOtpLogin();
  };

  return (
    <>
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <LogIn className="h-7 w-7 text-primary" />
        </div>

        <h1 className="mb-2 text-2xl font-bold">
          ورود به حساب کاربری
        </h1>

        <p className="text-sm text-text-muted">
          دسترسی امن به سامانه مدیریت سرمایه‌گذاری
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium">
            <User className="h-4 w-4" />
            نام کاربری
          </label>

          <Input
            placeholder="شماره موبایل یا ایمیل"
            {...register("username", {
              validate: validateUsername,
            })}
          />

          {errors.username && (
            <p className="mt-1 text-xs text-red-500">
              {errors.username.message}
            </p>
          )}
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium">
              <Lock className="h-4 w-4" />
              رمز عبور
            </label>

            <button
              type="button"
              onClick={handleOtpLogin}
              className="text-xs font-bold text-primary"
            >
              ورود با کد یکبار مصرف
            </button>
          </div>

          <Input
            type="password"
            placeholder="رمز عبور"
            {...register("password", {
              required: "رمز عبور الزامی است",
              minLength: {
                value: 8,
                message: "رمز عبور حداقل ۸ کاراکتر باشد",
              },
            })}
          />

          <div className="mt-6 flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-text-muted">
              <input
                type="checkbox"
                className="h-3 w-3 accent-primary"
                {...register("rememberMe")}
              />
              مرا به خاطر بسپار
            </label>

            <Link
              href="/forgot-password"
              className="text-xs font-medium text-primary hover:underline"
            >
              فراموشی رمز عبور؟
            </Link>
          </div>

          {errors.password && (
            <p className="mt-1 text-xs text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center rounded-lg bg-primary font-bold text-white transition hover:bg-primary-dark"
        >
          ورود به سامانه
        </button>
      </form>

      <div className="mt-8 border-t pt-6 text-center text-sm">
        <span className="text-text-muted">
          حساب کاربری ندارید؟
        </span>

        <Link
          href="/register"
          className="mr-2 font-bold text-primary hover:underline"
        >
          ثبت نام
        </Link>
      </div>
    </>
  );
}