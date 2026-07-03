"use client";

import CompleteInformationFooter from "@/components/ui/CompleteInformationFooter";
import {
  CompleteInformationFormValues,
  completeInformationResolver,
} from "@/lib/validation/complete-information.validation";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import AuthenticationStatus from "./AuthenticationStatus";
import BasicCompanyInformation from "./BasicCompanyInformation";
import ContactInformation from "./ContactInformation";
import LegalEntityType from "./LegalEntityType";
import RegisterComponyInformation from "./RegisterComponyInformation";

export default function LegalPersonForm() {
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

  const onSubmit: SubmitHandler<CompleteInformationFormValues> = (data) => {
    console.log(data);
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

        <ContactInformation />

        <AuthenticationStatus />

        <CompleteInformationFooter
          formId="legal-person-form"
          isSubmitting={methods.formState.isSubmitting}
        />
      </form>
    </FormProvider>
  );
}