import CompleteInformationCustomTitle from "@/components/ui/CompleteInformationCustomTitle";
import FormInputContext from "@/components/ui/FormInputContext";
import { AtSign } from "lucide-react";
import FormSelectContext from "./FormSelectContext";
export default function CompanyEmailAddress() {
  return (
    <>
      <CompleteInformationCustomTitle
        title="نشانی پست الکترونیک"
        icon={<AtSign />}
      />
      <div className="grid grid-cols-1 gap-6">
        <FormInputContext
          name="email"
          label="پست الکترونیک رسمی شرکت"
          placeholder="info@company.com"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormSelectContext
            name="question"
            label="پرسش محرمانه"
            options={[{ label: "نام اولین مدرسه شماچیست؟", value: "1" }]}
            placeholder="یک پرسش انتخاب کنید ..."
          />
          <FormInputContext name="answer" label="پاسخ محرمانه" />
        </div>
      </div>
    </>
  );
}
