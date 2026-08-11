"use server";

import { setSession, clearSession } from "./session";

export async function saveSessionAction(
  accessToken: string,
  refreshToken: string,
  tokenType = "Bearer",
): Promise<void> {
  await setSession(accessToken, refreshToken, tokenType);
}

export async function logoutAction(): Promise<void> {
  await clearSession();
}
