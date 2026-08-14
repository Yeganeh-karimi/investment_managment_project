"use client";

import ProfileField from "./ProfileField";

export interface IndividualProfileData {
  first_name: string;
  last_name: string;
  national_id: string;
  date_of_birth: string;
  email: string;
  contact_number?: string;
}

interface IndividualProfileProps {
  profile: IndividualProfileData;
  isEditing: boolean;
}

export default function IndividualProfile({
  profile,
  isEditing,
}: IndividualProfileProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <ProfileField
        name="first_name"
        label="نام"
        value={profile.first_name}
        disabled={!isEditing}
      />

      <ProfileField
        name="last_name"
        label="نام خانوادگی"
        value={profile.last_name}
        disabled={!isEditing}
      />

      <ProfileField
        name="national_id"
        label="کد ملی"
        value={profile.national_id}
        disabled={!isEditing}
      />

      <ProfileField
        name="date_of_birth"
        label="تاریخ تولد"
        value={profile.date_of_birth}
        type="text"
        disabled={!isEditing}
      />

      <ProfileField
        name="email"
        label="ایمیل"
        value={profile.email}
        type="email"
        disabled={!isEditing}
      />

      <ProfileField
        name="contact_number"
        label="شماره تماس"
        value={profile.contact_number}
        type="tel"
        disabled={!isEditing}
      />
    </div>
  );
}
