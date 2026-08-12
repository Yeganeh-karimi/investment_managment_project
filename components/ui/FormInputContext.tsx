"use client";

import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelClassName?: string;
  name: string;
  inputStyle?: string;
}

export default function FormInputContext({
  label,
  labelClassName,
  name,
  inputStyle,
  type,
  ...props
}: Props) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  const fieldError = errors?.[name];

  const errorMessage =
    typeof fieldError?.message === "string" ? fieldError.message : undefined;

  const errorTypes =
    fieldError && "types" in fieldError
      ? (fieldError.types as Record<string, string> | undefined)
      : undefined;

  const hasError = !!fieldError;

  const isPassword = type === "password";

  const inputType = isPassword && showPassword ? "text" : type;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={name}
          className={cn("text-sm font-medium text-gray-600", labelClassName)}
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={name}
          type={inputType}
          {...register(name)}
          {...props}
          className={cn(
            "w-full rounded-xl border-2 border-border bg-gray-50 px-4 py-3 text-sm focus:outline-none focus:ring focus:ring-primary",
            isPassword && "pl-12",
            hasError &&
              "border-red-500 bg-red-50 text-red-900 placeholder:text-red-300 focus:border-red-500",
            inputStyle,
          )}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 transition-colors hover:text-primary"
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      {hasError && (
        <div className="mt-1 flex flex-col gap-1">
          {errorTypes ? (
            Object.values(errorTypes).map((message, index) => (
              <span
                key={index}
                className="text-[11px] font-medium text-red-500"
              >
                {message}
              </span>
            ))
          ) : (
            <span className="text-[11px] font-medium text-red-500">
              {errorMessage}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
