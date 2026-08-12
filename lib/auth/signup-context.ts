"use server";

import { cookies } from "next/headers";

const SIGNUP_ROLE_COOKIE = "signup_role";
const SIGNUP_MOBILE_COOKIE = "signup_mobile";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export type SignupRole = "investor" | "executor";

export async function saveSignupContext(
  mobile: string,
  role: SignupRole,
): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SIGNUP_MOBILE_COOKIE, mobile, {
    ...cookieOptions,
  });

  cookieStore.set(SIGNUP_ROLE_COOKIE, role, {
    ...cookieOptions,
  });
}

export async function getSignupContext(): Promise<{
  mobile: string | null;
  role: SignupRole | null;
}> {
  const cookieStore = await cookies();

  const mobile = cookieStore.get(SIGNUP_MOBILE_COOKIE)?.value ?? null;

  const roleValue = cookieStore.get(SIGNUP_ROLE_COOKIE)?.value ?? null;

  const role: SignupRole | null =
    roleValue === "investor" || roleValue === "executor" ? roleValue : null;

  return {
    mobile,
    role,
  };
}

export async function clearSignupContext(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(SIGNUP_MOBILE_COOKIE);
  cookieStore.delete(SIGNUP_ROLE_COOKIE);
}
