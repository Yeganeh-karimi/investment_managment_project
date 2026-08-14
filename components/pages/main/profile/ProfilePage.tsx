"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Pencil, Save, X, UserRound } from "lucide-react";

import IndividualProfile from "./IndividualProfile";
import LegalProfile from "./LegalProfile";
import LogoutButton from "./LogoutButton";

export type ProfileType = "INDIVIDUAL" | "LEGAL";

export interface IndividualProfileData {
  first_name: string;
  last_name: string;
  national_id: string;
  date_of_birth: string;
  email: string;
  contact_number: string;
}

export interface LegalProfileData {
  company_name_persian: string;
  company_name_latin: string;
  ceo_name: string;
  surname: string;
  entity_type: "COMPANY" | "ORGANIZATION" | "";
  country: string;
  province: string;
  postal_code: string;
  contact_number: string;
  email: string;
}

export type ProfileFormValues = IndividualProfileData | LegalProfileData;

interface ProfilePageProps {
  profileType?: ProfileType;
}

const mockIndividualProfile: IndividualProfileData = {
  first_name: "علی",
  last_name: "محمدی",
  national_id: "",
  date_of_birth: "",
  email: "",
  contact_number: "",
};
const mockLegalProfile = {
  company_name_persian: "",
  company_name_latin: "",
  ceo_name: "",
  surname: "",
  entity_type: "COMPANY" as const,
  country: "",
  province: "",
  postal_code: "",
  contact_number: "",
  email: "",
};

export default function ProfilePage({
  profileType = "INDIVIDUAL",
}: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);

  const initialValues =
    profileType === "INDIVIDUAL" ? mockIndividualProfile : mockLegalProfile;

  const methods = useForm<ProfileFormValues>({
    defaultValues: initialValues,
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    methods.reset(initialValues);
    setIsEditing(false);
  };

  const handleSave = methods.handleSubmit(async (data) => {
    try {
      console.log("PROFILE DATA:", data);

      // بعداً API PUT اینجا قرار می‌گیرد.

      setIsEditing(false);
    } catch (error: unknown) {
      console.error("UPDATE PROFILE ERROR:", error);
    }
  });

  return (
    <FormProvider {...methods}>
      <div className="mx-auto w-full max-w-5xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <UserRound className="h-7 w-7 text-primary" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-text-main">
                پروفایل کاربری
              </h1>

              <p className="mt-1 text-sm text-text-muted">
                مشاهده و ویرایش اطلاعات حساب کاربری
              </p>
            </div>
          </div>

          {!isEditing ? (
            <button
              type="button"
              onClick={handleEdit}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              <Pencil className="h-4 w-4" />
              ویرایش پروفایل
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCancel}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold text-text-main transition hover:bg-gray-50"
              >
                <X className="h-4 w-4" />
                انصراف
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={methods.formState.isSubmitting}
                className="flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50"
              >
                <Save className="h-4 w-4" />

                {methods.formState.isSubmitting
                  ? "در حال ذخیره..."
                  : "ذخیره تغییرات"}
              </button>
            </div>
          )}
        </div>

        {/* Profile */}
        <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-text-main">اطلاعات کاربری</h2>

            <p className="mt-1 text-sm text-text-muted">
              اطلاعات ثبت‌شده در حساب شما
            </p>
          </div>

          {profileType === "INDIVIDUAL" ? (
            <IndividualProfile
              profile={mockIndividualProfile}
              isEditing={isEditing}
            />
          ) : (
            <LegalProfile
              profile={mockLegalProfile}
              isEditing={isEditing}
              control={methods.control}
            />
          )}
        </section>

        {/* Logout */}
        <div className="mt-6 flex justify-end">
          <LogoutButton />
        </div>
      </div>
    </FormProvider>
  );
}
