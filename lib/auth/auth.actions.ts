
"use server";

import {
  setSession,
  clearSession,
} from "./session";

/**
 * ذخیره Session بعد از Login / OTP
 */
export async function saveSessionAction(
  accessToken: string,
  refreshToken: string,
  tokenType = "Bearer",
): Promise<void> {
  await setSession(
    accessToken,
    refreshToken,
    tokenType,
  );
}

/**
 * Logout
 */
export async function logoutAction(): Promise<void> {
  await clearSession();
}

