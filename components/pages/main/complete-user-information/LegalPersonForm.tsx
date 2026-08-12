"use client";

import { useEffect, useState } from "react";
import CompleteInformationFooter from "@/components/ui/CompleteInformationFooter";

import {
  CompleteInformationFormValues,
  completeInformationResolver,
} from "@/lib/validation/complete-information.validation";

import { profileCompleteLegalEntityCreate } from "@/lib/api/generated";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import AuthenticationStatus from "./AuthenticationStatus";
import BasicCompanyInformation from "./BasicCompanyInformation";
import ContactInformation from "./ContactInformation";
import LegalEntityType from "./LegalEntityType";
import RegisterComponyInformation from "./RegisterComponyInformation";

import { getSignupContextAction } from "@/lib/auth/signup-context.actions";
import { clearSignupContext } from "@/lib/auth/signup-context";

export default function LegalPersonForm() {
  const [mobile, setMobile] = useState<string>("");

  const methods = useForm<CompleteInformationFormValues>({
    resolver: completeInformationResolver,
    mode: "onTouched",
    criteriaMode: "all",

    defaultValues: {
      legal_entity_subtype: "non-governmental",

      companyNameFn: "",
      companyNameEn: "",
      CeoNameFn: "",
      managerNameFa: "",

      country: "",
      province: "",
      city: "",
      postalCode: "",
      phone: "",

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

  const onSubmit: SubmitHandler<CompleteInformationFormValues> = async (
    data,
  ) => {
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

      const entityType =
        data.legal_entity_subtype === "governmental" ||
        data.legal_entity_subtype === "educational"
          ? "ORGANIZATION"
          : "COMPANY";

      await profileCompleteLegalEntityCreate({
        phone_number: signupMobile,

        entity_type: entityType,

        company_name_persian: data.companyNameFn,
        company_name_latin: data.companyNameEn,

        ceo_name: data.CeoNameFn,
        surname: data.managerNameFa,

        password: data.password,
        password_confirm: data.confirmPassword,

        country: data.country,
        province: data.province,

        postal_code: data.postalCode,

        contact_number: data.phone,
        email: data.email,
      });

      await clearSignupContext();

      if (role === "investor") {
        window.location.href = "/invest-dashboard";
      } else {
        window.location.href = "/project-owner-dashboard";
      }
    } catch (error: unknown) {
      console.error("COMPLETE LEGAL ENTITY PROFILE ERROR:", error);

      if (error instanceof Error) {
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
      <form
        id="legal-person-form"
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-1.5"
      >
        <LegalEntityType />

        <BasicCompanyInformation />

        <RegisterComponyInformation />

        <ContactInformation mobile={mobile} />

        {methods.formState.errors.root?.message && (
          <p className="text-center text-sm text-red-500">
            {methods.formState.errors.root.message}
          </p>
        )}

        <AuthenticationStatus />

        <CompleteInformationFooter
          formId="legal-person-form"
          isSubmitting={methods.formState.isSubmitting}
        />
      </form>
    </FormProvider>
  );
}
