"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CONTACT_SUBJECTS } from "@/lib/constants/contact.constants";
import { FormInputField } from "@/components/ui/FormInputField";
import { FormScrollableSelectField } from "@/components/ui/FormScrollableSelectField";
import { ContactFormData } from "@/lib/types/contact.types";
import { contactFormSchema } from "@/lib/validation/contact.validation";

export default function ContactForm() {
  const {
    handleSubmit,
    control,
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<ContactFormData> = (data) => {
    console.log(data);
    reset()
  };

  return (
    <div className="bg-surface border border-border rounded-2xl shadow-md p-6 sm:p-10">
      <h2 className="text-xl font-bold text-text-main mb-6">
        فرم ارسال پیام
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <FormInputField
          className="mt-2"
          control={control}
          name="fullname"
          label="نام و نام خانوادگی"
        />

        <FormInputField
          className="mt-2"
          control={control}
          name="email"
          label="ایمیل"
        />

        <FormInputField
          className="mt-2"
          control={control}
          name="phone"
          label="شماره تماس"
        />

        <FormScrollableSelectField
          control={control}
          name="subject"
          options={[
            { label: "پشتیبانی فنی", value: "1" },

            { label: "همکاری سازمانی", value: "2" },
            { label: "امور مالی", value: "3" },
            { label: "سایر موارد", value: "4" }]
          }
          getOptionLabel={(opt) => opt.label}
          getOptionValue={(opt) => opt.value}
        />

        <FormInputField
          className="mt-2"
          control={control}
          name="message"
          label="متن پیام"
          textarea


        />

        <button
          type="submit"
          className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition disabled:opacity-60"
        >
          ارسال پیام
        </button>
      </form>
    </div>
  );
}