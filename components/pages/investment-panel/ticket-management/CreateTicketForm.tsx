"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, ShieldCheck } from "lucide-react";

import { FormInputField } from "@/components/ui/FormInputField";
import FormFileUploadField from "@/components/ui/FormFileUploadField";

import {
  createTicketSchema,
  type CreateTicketValues,
} from "@/lib/validation/investment-panel/ticket-management/createTicketSchema";

export default function CreateTicketForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CreateTicketValues>({
    resolver: zodResolver(createTicketSchema),
    mode: "onBlur",
    defaultValues: { title: "", message: "", attachment: [] },
  });

  const onSubmit: SubmitHandler<CreateTicketValues> = (data) => {
    console.log("CREATE TICKET:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-surface rounded-2xl border border-border shadow-xl shadow-gray-200/50 overflow-hidden"
      noValidate
      aria-label="فرم ایجاد تیکت جدید"
    >
      <div className="p-6 sm:p-8 space-y-8">
        <div className="space-y-2">
          <FormInputField<CreateTicketValues>
            name="title"
            control={control}
            label="عنوان تیکت"
            placeholder="موضوع تیکت خود را کوتاه و گویا بنویسید..."
            rules={{ required: true }}
          />
          <p className="text-[11px] text-text-light pr-1">
            مثال: مشکل در تایید مدارک هویتی یا واریز وجه
          </p>
        </div>

        <div className="space-y-2">
          <FormInputField<CreateTicketValues>
            name="message"
            control={control}
            label="متن پیام"
            textarea
            placeholder="شرح کامل درخواست، سوال یا مشکل خود را اینجا بنویسید..."
            rules={{ required: true }}
          />
        </div>

        <FormFileUploadField<CreateTicketValues>
          name="attachment"
          control={control}
          label="پیوست فایل"
          accept=".jpg,.jpeg,.png,.pdf"
          multiple
          maxSize={5}
        />
      </div>

      <div className="px-6 sm:px-8 py-6 bg-gray-50/50 border-t border-border flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="px-8 py-3 text-sm font-bold text-text-muted hover:text-gray-700 transition-colors"
        >
          انصراف
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-10 py-3.5 bg-primary text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <span>ارسال تیکت</span>
          <Send size={18} />
        </button>
      </div>

      {submitted && (
        <p
          role="status"
          className="px-6 sm:px-8 pb-6 text-sm font-medium text-success"
        >
          تیکت شما با موفقیت ثبت شد و در اسرع وقت بررسی خواهد شد.
        </p>
      )}

      <div className="px-6 sm:px-8 pb-6 flex items-center gap-3 justify-center text-text-light">
        <ShieldCheck size={18} />
        <span className="text-xs">
          تیکت‌های شما در پروتکل‌های امنیتی چندلایه رمزنگاری می‌شوند.
        </span>
      </div>
    </form>
  );
}
