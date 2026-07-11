"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { AccountInformation } from "@/components/pages/main/AccountSettings/AccountInformation";
import { LanguageSettings } from "@/components/pages/main/AccountSettings/LanguageSettings";
import { ThemeSettings } from "@/components/pages/main/AccountSettings/ThemeSettings";
import { SecuritySettings } from "@/components/pages/main/AccountSettings/SecuritySettings";
import { SaveButton } from "@/components/pages/main/AccountSettings/SaveButtopn";
import { settingsSchema, SettingsFormValues } from "@/lib/validation/AccountSeetings.validation";
import AccountSettingsHeader from "@/components/pages/main/AccountSettings/AccountSettingsHeader";
import Container from "@/components/ui/Container";

export default function AccountSettings() {
  const methods = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      company: "",
      email: "",
      mobile: "",
      language: "fa",
      theme: "light",
      twoFactor: false,
    },
  });

  const onSubmit = (data: SettingsFormValues) => {
    console.log(data);
  };

  return (
    <Container>
        <AccountSettingsHeader />
        <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <AccountInformation />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <LanguageSettings />
          <ThemeSettings />
        </div>

        <SecuritySettings />

        <SaveButton
          isSubmitting={methods.formState.isSubmitting}
          onCancel={() => methods.reset()}
        />
      </form>
    </FormProvider>
    </Container>
   
  );
}