"use client";

import FormInputContext from "@/components/ui/FormInputContext";

interface ProfileFieldProps {
  name: string;
  label: string;
  value?: string;
  type?: "text" | "email" | "tel" | "date";
  disabled?: boolean;
}

export default function ProfileField({
  name,
  label,
  value = "",
  type = "text",
  disabled = false,
}: ProfileFieldProps) {
  return (
    <FormInputContext
      name={name}
      label={label}
      type={type}
      defaultValue={value}
      disabled={disabled}
      inputStyle="bg-white"
    />
  );
}
