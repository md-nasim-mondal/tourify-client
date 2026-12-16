"use server";

import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";
import { cookies } from "next/headers";

export const setCookie = async (
  key: string,
  value: string,
  options: Partial<ResponseCookie> = {}
) => {
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production";

  const defaultOptions: Partial<ResponseCookie> = {
    secure: isProd,
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };

  cookieStore.set(key, value, { ...defaultOptions, ...options });
};

export const getCookie = async (key: string): Promise<string | null> => {
  try {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(key);
    return cookie?.value || null;
  } catch {
    return null;
  }
};

export const deleteCookie = async (key: string) => {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(key);
  } catch {
    // Ignore cookie delete errors in read-only contexts
  }
};

export const clearAuthCookies = async () => {
  await deleteCookie("accessToken");
  await deleteCookie("refreshToken");
  await deleteCookie("userRole");
  await deleteCookie("userEmail");
};
