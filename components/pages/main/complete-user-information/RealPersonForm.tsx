"use client";

import FormDatePickerField from "@/components/ui/FormDatePickerField";
import { FormInputField } from "@/components/ui/FormInputField";
import {
  RealPersonFormValues,
  realPersonResolver,
} from "@/lib/validation/real-person.validation";
import { IdCard } from "lucide-react";
import {
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import CompleteInformationCustomTitle from "../../../ui/CompleteInformationCustomTitle";
import CompleteInformationFooter from "../../../ui/CompleteInformationFooter";
import AuthenticationStatus from "./AuthenticationStatus";
import ContactInformation from "./ContactInformation";
import FormInputContext from "@/components/ui/FormInputContext";
export default function RealPersonForm() {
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

  const onSubmit: SubmitHandler<RealPersonFormValues> = (data) => {
    console.log(data);
    methods.reset();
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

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


        <ContactInformation />


        <AuthenticationStatus />

      </form>

      <CompleteInformationFooter
        formId="real-person-form"
        isSubmitting={methods.formState.isSubmitting}
      />
    </FormProvider>
  );
}