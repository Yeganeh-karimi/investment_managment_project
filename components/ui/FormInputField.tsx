"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { Input } from "./input";

const normalizeNumber = (value: string) =>
  value.replace(/[۰-۹]/g, (d) => {
    const index = "۰۱۲۳۴۵۶۷۸۹".indexOf(d);
    return String(index);
  });

const toPersianDigits = (value: string) =>
  value.replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

interface Props<
  T extends FieldValues,
> extends InputHTMLAttributes<HTMLInputElement> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  rules?: RegisterOptions<T, Path<T>>;
  type?: HTMLInputElement["type"];
  nuSeparator?: boolean;
}

function FormInputField<T extends FieldValues>({
  label,
  name,
  control,
  className,
  rules,
  type,
  nuSeparator = false,
  ...props
}: Props<T>) {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label
          htmlFor={name}
          className="block text-xs font-medium text-tint-blue-500 text-[#6d608a]"
        >
          {label}
        </label>
      )}
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field, fieldState }) => {
          const displayValue =
            field.value === undefined || field.value === null
              ? ""
              : type === "number" && nuSeparator
                ? toPersianDigits(
                    String(field.value).replace(/\B(?=(\d{3})+(?!\d))/g, ","),
                  )
                : String(field.value);

          return (
            <>
              <Input
                id={name}
                {...props}
                type={type}
                inputMode={type === "number" ? "numeric" : undefined}
                value={displayValue}
                onChange={(e) => {
                  if (type !== "number" || !nuSeparator) {
                    field.onChange(e.target.value);
                    return;
                  }

                  const raw = normalizeNumber(e.target.value).replace(/,/g, "");
                  const num = Number(raw);
                  field.onChange(!isNaN(num) ? num : undefined);
                }}
                className={cn(
                  "w-full h-12 pl-10 pr-4 rounded-2xl border-2 border-gray-50 bg-gray-50 text-sm font-medium text-text-main focus:border-primary focus:bg-white focus:ring-0 outline-none transition-all hover:border-gray-200 placeholder:text-text-sub/40",
                  fieldState.error && "border border-destructive text-black",
                  className,
                )}
              />
              {fieldState.error && (
                <p className="text-destructive text-[0.625rem] font-medium mt-0.5">
                  {fieldState.error.message}
                </p>
              )}
            </>
          );
        }}
      />
    </div>
  );
}

export { FormInputField };
