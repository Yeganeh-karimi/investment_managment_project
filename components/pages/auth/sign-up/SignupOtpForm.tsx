"use client";

import { useState } from "react";
import { useForm, Controller, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { OtpFormValues } from "@/lib/types/auth.types";
import { authOtpVerifyCreate } from "@/lib/api/generated";

import { saveSessionAction } from "@/lib/auth/auth.actions";

type SignupOtpFormProps = {
  mobile: string;
  onBack: () => void;
};

type OtpVerifyResponse = {
  success: boolean;
  data: {
    access: string;
    refresh: string;
  };
};

type ApiErrorResponse = {
  response?: {
    data?: {
      detail?: string;
      message?: string;
    };
  };
  message?: string;
};

function getErrorMessage(error: unknown): string {
  const apiError = error as ApiErrorResponse;

  return (
    apiError.response?.data?.detail ||
    apiError.response?.data?.message ||
    apiError.message ||
    "کد تایید وارد شده صحیح نیست."
  );
}

export default function SignupOtpForm({ mobile, onBack }: SignupOtpFormProps) {
  const router = useRouter();

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpFormValues>({
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit: SubmitHandler<OtpFormValues> = async (data) => {
    setServerError(null);

    try {
      const response = (await authOtpVerifyCreate({
        phone_number: mobile,
        code: data.otp,
        purpose: "LOGIN",
      })) as unknown as OtpVerifyResponse;

      if (
        !response.success ||
        !response.data?.access ||
        !response.data?.refresh
      ) {
        throw new Error("توکن‌های احراز هویت دریافت نشدند.");
      }

      await saveSessionAction(response.data.access, response.data.refresh);

      router.push("/complete-user-information");
    } catch (error: unknown) {
      console.error("OTP VERIFY ERROR:", error);

      setServerError(getErrorMessage(error));
    }
  };

  return (
    <>
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <ShieldCheck className="h-7 w-7 text-primary" />
        </div>

        <h1 className="mb-2 text-2xl font-bold">تایید کد یکبار مصرف</h1>

        <p className="text-sm text-text-muted">
          کد تایید به شماره {mobile} ارسال شد
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Controller
          name="otp"
          control={control}
          rules={{
            required: "کد تایید الزامی است",
            minLength: {
              value: 6,
              message: "کد باید ۶ رقم باشد",
            },
          }}
          render={({ field }) => (
            <InputOTP
              maxLength={6}
              value={field.value}
              onChange={field.onChange}
              disabled={isSubmitting}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          )}
        />

        {errors.otp && (
          <p className="text-center text-xs text-red-500">
            {errors.otp.message}
          </p>
        )}

        {serverError && (
          <p className="text-center text-xs text-red-500">{serverError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-lg bg-primary font-bold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "در حال بررسی..." : "تایید و ادامه"}
        </button>

        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 text-sm text-text-muted disabled:opacity-50"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت
        </button>
      </form>
    </>
  );
}
