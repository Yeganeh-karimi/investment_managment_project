import FormDatePickerField from "@/components/ui/FormDatePickerField";
import { FormInputField } from "@/components/ui/FormInputField";
import { IdCard } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";
import CompleteInformationCustomTitle from "../../../ui/CompleteInformationCustomTitle";
import CompleteInformationFooter from "../../../ui/CompleteInformationFooter";
import AuthenticationStatus from "./AuthenticationStatus";
import ContactInformation from "./ContactInformation";

interface SubmitType {
  firstName: string;
  lastName: string;
  nationalityCode: string;
  dateOfBirth: string;
}

export default function RealPersonForm() {
  const { control, handleSubmit, formState, reset } = useForm<SubmitType>();
  const onSubmit: SubmitHandler<SubmitType> = (data) => {
    console.log(data);
    reset();
  };

  return (
    <>
      <CompleteInformationCustomTitle
        icon={<IdCard />}
        title="اطلاعات هویتی (حقیقی)"
      />

      <form
        id="real-person-form"
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <FormInputField control={control} name="firstName" label="نام" />
        <FormInputField
          control={control}
          name="lastName"
          label="نام خانوادگی"
        />
        <FormInputField
          control={control}
          name="nationalityCode"
          label="کد ملی"
        />
        <FormDatePickerField
          control={control}
          name="dateOfBirth"
          label="تاریخ تولد"
          placeholder="13xx/xx/xx"
        />
      </form>

      <ContactInformation />
      <AuthenticationStatus />
      <CompleteInformationFooter
        formId="real-person-form"
        isSubmitting={formState.isSubmitting}
      />
    </>
  );
}
