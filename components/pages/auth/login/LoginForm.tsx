"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { z } from "zod";

import { FormInputField } from "@/components/ui/FormInputField";
import { resetPasswordSchema } from "@/lib/validation/auth.validation";

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordForm() {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onBlur",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<ResetPasswordFormValues> = (data) => {
    console.log("reset password:", data);
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <Lock className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mb-2 text-2xl font-bold">
          تنظیم رمز جدید
        </h1>

        <p className="text-sm text-text-muted">
          رمز عبور جدید خود را وارد کنید
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <FormInputField
          control={control}
          name="password"
          label="رمز عبور جدید"
          type="password"
        />

        <FormInputField
          control={control}
          name="confirmPassword"
          label="تکرار رمز عبور"
          type="password"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-xl bg-primary font-bold text-white transition hover:bg-primary-dark disabled:opacity-60"
        >
          ذخیره رمز جدید
        </button>
      </form>
    </>
  );
}