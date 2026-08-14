"use client";

import { Control, FieldValues, Path } from "react-hook-form";

import ProfileField from "./ProfileField";
import { FormScrollableSelectField } from "@/components/ui/FormScrollableSelectField";

export interface LegalProfileData {
  company_name_persian: string;
  company_name_latin: string;
  ceo_name: string;
  surname: string;
  entity_type: "COMPANY" | "ORGANIZATION";
  country: string;
  province: string;
  postal_code: string;
  contact_number: string;
  email: string;
}

interface LegalProfileProps<T extends FieldValues = LegalProfileData> {
  profile: LegalProfileData;
  isEditing: boolean;
  control: Control<T>;
}

const entityTypeOptions = [
  {
    value: "COMPANY" as const,
    label: "شرکت",
  },
  {
    value: "ORGANIZATION" as const,
    label: "سازمان",
  },
];

export default function LegalProfile<T extends FieldValues = LegalProfileData>({
  profile,
  isEditing,
  control,
}: LegalProfileProps<T>) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <ProfileField
        name="company_name_persian"
        label="نام شرکت"
        value={profile.company_name_persian}
        disabled={!isEditing}
      />

      <ProfileField
        name="company_name_latin"
        label="نام شرکت به لاتین"
        value={profile.company_name_latin}
        disabled={!isEditing}
      />

      <ProfileField
        name="ceo_name"
        label="نام مدیرعامل"
        value={profile.ceo_name}
        disabled={!isEditing}
      />

      <ProfileField
        name="surname"
        label="نام خانوادگی مدیر"
        value={profile.surname}
        disabled={!isEditing}
      />

      <div className={!isEditing ? "pointer-events-none opacity-70" : ""}>
        <FormScrollableSelectField
          control={control}
          name={"entity_type" as Path<T>}
          label="نوع شخصیت حقوقی"
          options={entityTypeOptions}
          placeholder="انتخاب نوع شخصیت حقوقی"
          getOptionLabel={(option) => option.label}
          getOptionValue={(option) => option.value}
        />
      </div>

      <ProfileField
        name="country"
        label="کشور"
        value={profile.country}
        disabled={!isEditing}
      />

      <ProfileField
        name="province"
        label="استان"
        value={profile.province}
        disabled={!isEditing}
      />

      <ProfileField
        name="postal_code"
        label="کد پستی"
        value={profile.postal_code}
        disabled={!isEditing}
      />

      <ProfileField
        name="contact_number"
        label="شماره تماس"
        value={profile.contact_number}
        type="tel"
        disabled={!isEditing}
      />

      <ProfileField
        name="email"
        label="ایمیل"
        value={profile.email}
        type="email"
        disabled={!isEditing}
      />
    </div>
  );
}
