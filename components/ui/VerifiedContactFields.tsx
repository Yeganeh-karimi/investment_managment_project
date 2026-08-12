import React from "react";
import FormInputContext from "./FormInputContext";
import { VerifiedField } from "../pages/main/complete-user-information/VerifiedField";

interface VerifiedContactFieldsProps {
  mobile: string;
  heading?: string;
}

export const VerifiedContactFields: React.FC<VerifiedContactFieldsProps> = ({
  mobile,
  heading = "اطلاعات تماس تایید شده",
}) => {
  return (
    <section
      className="grid grid-cols-1 gap-6 rounded-xl border border-dashed border-gray-200 bg-[#f8f9fc] p-6 md:grid-cols-2"
      aria-labelledby="verified-contact-heading"
    >
      <h2 id="verified-contact-heading" className="sr-only">
        {heading}
      </h2>

      <VerifiedField label="شماره موبایل" value={mobile} type="tel" />

      <FormInputContext
        name="email"
        label="ایمیل"
        type="email"
        placeholder="example@email.com"
        autoComplete="email"
      />
    </section>
  );
};
