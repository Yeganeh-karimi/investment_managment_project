
import "server-only";

import { cookies } from "next/headers";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";
const TOKEN_TYPE_COOKIE = "token_type";
const ACCESS_TOKEN_EXPIRES_AT_COOKIE = "access_token_expires_at";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax" as const,
  path: "/",
};

/**
 * ذخیره Session در Cookie
 */
export async function setSession(
  accessToken: string,
  refreshToken: string,
  tokenType = "Bearer",
  expiresAt?: Date,
): Promise<void> {
  const cookieStore = await cookies();

  const expires =
    expiresAt ?? new Date(Date.now() + 15 * 60 * 1000);

  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    ...cookieOptions,
    expires,
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    ...cookieOptions,
    expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  cookieStore.set(TOKEN_TYPE_COOKIE, tokenType, {
    ...cookieOptions,
    expires,
  });

  cookieStore.set(
    ACCESS_TOKEN_EXPIRES_AT_COOKIE,
    expires.toISOString(),
    {
      ...cookieOptions,
      httpOnly: true,
      expires,
    },
  );
}

/**
 * دریافت Access Token
 */
export async function getSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();

  return (
    cookieStore.get(ACCESS_TOKEN_COOKIE)?.value ?? null
  );
}

/**
 * دریافت Refresh Token
 */
export async function getRefreshToken(): Promise<string | null> {
  const cookieStore = await cookies();

  return (
    cookieStore.get(REFRESH_TOKEN_COOKIE)?.value ?? null
  );
}

/**
 * دریافت نوع Token
 */
export async function getTokenType(): Promise<string> {
  const cookieStore = await cookies();

  return (
    cookieStore.get(TOKEN_TYPE_COOKIE)?.value ?? "Bearer"
  );
}

/**
 * دریافت زمان انقضای Access Token
 */
export async function getAccessTokenExpiresAt(): Promise<Date | null> {
  const cookieStore = await cookies();

  const value = cookieStore.get(
    ACCESS_TOKEN_EXPIRES_AT_COOKIE,
  )?.value;

  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * دریافت Authorization Header
 */
export async function getAuthorizationHeaderValue(): Promise<string | null> {
  const accessToken = await getSessionToken();

  if (!accessToken) {
    return null;
  }

  const tokenType = await getTokenType();

  return `${tokenType} ${accessToken}`;
}

/**
 * بررسی اینکه کاربر Session دارد یا نه
 */
export async function isAuthenticated(): Promise<boolean> {
  return Boolean(await getSessionToken());
}

/**
 * پاک کردن کامل Session
 */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
  cookieStore.delete(TOKEN_TYPE_COOKIE);
  cookieStore.delete(ACCESS_TOKEN_EXPIRES_AT_COOKIE);
}

