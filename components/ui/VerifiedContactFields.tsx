import React from "react";
import { VerifiedField } from "../pages/main/complete-user-information/VerifiedField";

interface ContactField {
  label: string;
  value: string;
  type: "text" | "email" | "tel";
  badgeText?: string;
}

interface VerifiedContactFieldsProps {
  fields?: ContactField[];
  heading?: string;
}

const defaultFields: ContactField[] = [
  {
    label: "شماره موبایل",
    value: "0912 345 6789",
    type: "tel",
  },
  {
    label: "ایمیل",
    value: "user@example.com",
    type: "email",
  },
];

export const VerifiedContactFields: React.FC<VerifiedContactFieldsProps> = ({
  fields = defaultFields,
  heading = "اطلاعات تماس تایید شده",
}) => {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#f8f9fc] p-6 rounded-xl border border-dashed border-gray-200"
      aria-labelledby="verified-contact-heading"
    >
      <h2 id="verified-contact-heading" className="sr-only">
        {heading}
      </h2>
      {fields.map((field, index) => (
        <VerifiedField
          key={`${field.label}-${index}`}
          label={field.label}
          value={field.value}
          type={field.type}
          badgeText={field.badgeText}
        />
      ))}
    </section>
  );
};
