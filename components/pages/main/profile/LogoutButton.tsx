"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/lib/auth/auth.actions";

export default function LogoutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await logoutAction();

      window.location.href = "/login";
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
      setIsLoggingOut(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isLoggingOut}
      className="flex h-11 items-center justify-center gap-2 rounded-xl border border-red-200 px-5 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
    >
      <LogOut className="h-4 w-4" />

      {isLoggingOut ? "در حال خروج..." : "خروج از حساب"}
    </button>
  );
}
