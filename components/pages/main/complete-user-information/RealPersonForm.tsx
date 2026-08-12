"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import FormDatePickerField from "@/components/ui/FormDatePickerField";
import { FormInputField } from "@/components/ui/FormInputField";
import FormInputContext from "@/components/ui/FormInputContext";

import {
  RealPersonFormValues,
  realPersonResolver,
} from "@/lib/validation/real-person.validation";

import { profileCompleteIndividualCreate } from "@/lib/api/generated";

import { IdCard } from "lucide-react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import CompleteInformationCustomTitle from "../../../ui/CompleteInformationCustomTitle";
import CompleteInformationFooter from "../../../ui/CompleteInformationFooter";

import AuthenticationStatus from "./AuthenticationStatus";
import ContactInformation from "./ContactInformation";

import { getSignupContextAction } from "@/lib/auth/signup-context.actions";
import { clearSignupContext } from "@/lib/auth/signup-context";

export default function RealPersonForm() {
  const [mobile, setMobile] = useState<string>("");

  const methods = useForm<RealPersonFormValues>({
    resolver: realPersonResolver,
    mode: "onTouched",

    defaultValues: {
      firstName: "",
      lastName: "",
      nationalityCode: "",
      dateOfBirth: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    const loadSignupContext = async () => {
      try {
        const context = await getSignupContextAction();

        if (!context.mobile) {
          methods.setError("root", {
            type: "server",
            message:
              "شماره موبایل ثبت‌نام پیدا نشد. لطفاً دوباره ثبت‌نام کنید.",
          });

          return;
        }

        setMobile(context.mobile);
      } catch (error) {
        console.error("GET SIGNUP CONTEXT ERROR:", error);

        methods.setError("root", {
          type: "server",
          message: "دریافت اطلاعات ثبت‌نام با خطا مواجه شد.",
        });
      }
    };

    loadSignupContext();
  }, [methods]);

  const onSubmit: SubmitHandler<RealPersonFormValues> = async (data) => {
    try {
      const { mobile: signupMobile, role } = await getSignupContextAction();

      if (!signupMobile) {
        throw new Error(
          "شماره موبایل ثبت‌نام پیدا نشد. لطفاً دوباره ثبت‌نام کنید.",
        );
      }

      if (!role) {
        throw new Error("نقش کاربر پیدا نشد. لطفاً دوباره ثبت‌نام کنید.");
      }

      await profileCompleteIndividualCreate({
        phone_number: signupMobile,
        first_name: data.firstName,
        last_name: data.lastName,
        national_id: data.nationalityCode,
        date_of_birth: data.dateOfBirth,
        password: data.password,
        password_confirm: data.confirmPassword,
        email: data.email,
      });

      await clearSignupContext();

      if (role === "investor") {
        window.location.href = "/invest-dashboard";
      } else {
        window.location.href = "/project-owner-dashboard";
      }
    } catch (error: unknown) {
      console.error("COMPLETE INDIVIDUAL PROFILE ERROR:", error);

      if (axios.isAxiosError(error)) {
        console.log("STATUS:", error.response?.status);
        console.log("BACKEND ERROR:", error.response?.data);

        const message =
          error.response?.data?.detail ||
          error.response?.data?.message ||
          "تکمیل اطلاعات با خطا مواجه شد.";

        methods.setError("root", {
          type: "server",
          message,
        });
      } else if (error instanceof Error) {
        methods.setError("root", {
          type: "server",
          message: error.message,
        });
      } else {
        methods.setError("root", {
          type: "server",
          message: "تکمیل اطلاعات با خطا مواجه شد.",
        });
      }
    }
  };

  return (
    <FormProvider {...methods}>
      <CompleteInformationCustomTitle
        icon={<IdCard />}
        title="اطلاعات هویتی (حقیقی)"
      />

      <form
        id="real-person-form"
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInputField
            control={methods.control}
            name="firstName"
            label="نام"
          />

          <FormInputField
            control={methods.control}
            name="lastName"
            label="نام خانوادگی"
          />

          <FormInputField
            control={methods.control}
            name="nationalityCode"
            label="کد ملی"
          />

          <FormDatePickerField
            control={methods.control}
            name="dateOfBirth"
            label="تاریخ تولد"
            placeholder="13xx/xx/xx"
          />
        </div>

        <CompleteInformationCustomTitle
          title="تنظیم رمز عبور"
          icon={<IdCard />}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormInputContext
            name="password"
            label="رمز عبور"
            type="password"
            autoComplete="new-password"
          />

          <FormInputContext
            name="confirmPassword"
            label="تکرار رمز عبور"
            type="password"
            autoComplete="new-password"
          />
        </div>

        <ContactInformation mobile={mobile} />

        {methods.formState.errors.root?.message && (
          <p className="text-center text-sm text-red-500">
            {methods.formState.errors.root.message}
          </p>
        )}

        <AuthenticationStatus />
      </form>

      <CompleteInformationFooter
        formId="real-person-form"
        isSubmitting={methods.formState.isSubmitting}
      />
    </FormProvider>
  );
}
