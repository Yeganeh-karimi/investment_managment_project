"use client";

import { useState } from "react";

import AuthCard from "@/components/pages/auth/login/AuthCard";
import ForgotPasswordForm from "@/components/pages/auth/forgot-password/ForgotPasswordForm";
import ForgotPasswordOtpForm from "@/components/pages/auth/forgot-password/ForgotPasswordOtpForm";
import ResetPasswordForm from "@/components/pages/auth/forgot-password/ResetPasswordForm";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"phone" | "otp" | "reset">("phone");
  const [mobile, setMobile] = useState("");

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background-light p-4 overflow-hidden">

      {/* background blobs (هماهنگ با لاگین) */}
      <div className="absolute right-0 top-0 h-[500px] w-[500px] translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/4 translate-y-1/2 rounded-full bg-blue-500/10 blur-[80px]" />

      <div className="relative z-10 w-full max-w-[480px]">
        <AuthCard>
          {step === "phone" && (
            <ForgotPasswordForm
              onSendOtp={(m) => {
                setMobile(m);
                setStep("otp");
              }}
            />
          )}

          {step === "otp" && (
            <ForgotPasswordOtpForm
              mobile={mobile}
              onBack={() => setStep("phone")}
              onConfirm={() => setStep("reset")}
            />
          )}

          {step === "reset" && <ResetPasswordForm />}
        </AuthCard>

        <div className="mt-8 text-center">
          <p className="text-xs text-text-muted">
            © 2024 پلتفرم سرمایه‌گذاری. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </main>
  );
}