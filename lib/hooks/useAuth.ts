"use client";

import { useState } from "react";

export function useAuth() {
  const [mode, setMode] = useState<"login" | "otp">("login");

  const showOtpForm = () => {
    setMode("otp");
  };

  const showLoginForm = () => {
    setMode("login");
  };

  return {
    mode,
    showOtpForm,
    showLoginForm,
  };
}