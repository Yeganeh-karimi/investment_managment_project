import CompleteInformationCustomTitle from "@/components/ui/CompleteInformationCustomTitle";
import FormInputContext from "@/components/ui/FormInputContext";
import { BookOpenText } from "lucide-react";
import FormSelectContext from "./FormSelectContext";
export default function RegisterComponyInformation() {
  return (
    <>
      <CompleteInformationCustomTitle
        title="اطلاعات ثبتی"
        icon={<BookOpenText />}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FormSelectContext
          name="country"
          label="کشور"
          options={[{ label: "ایران", value: "iran" }]}
          placeholder="انتخاب کشور"
        />
        <FormInputContext name="province" label="استان" />
        <FormInputContext name="city" label="شهر" />
        <FormInputContext name="postalCode" label="کد پستی" />
        <FormInputContext
          name="phone"
          label="شماره تلفن"
          placeholder="021-xxxxxxxx"
        />
        <FormInputContext
          name="fax"
          label="شماره نمابر (Fax)"
          placeholder="021-xxxxxxxx"
        />
      </div>
    </>
  );
}
