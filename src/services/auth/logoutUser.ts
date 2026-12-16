"use server";

import { redirect } from "next/navigation";
import { deleteCookie, getCookie } from "./tokenHandlers";
import { envVariables } from "@/lib/env";

export const logoutUser = async () => {
  const refreshToken = await getCookie("refreshToken");
  if (refreshToken) {
    try {
      await fetch(`${envVariables.BASE_API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: `refreshToken=${refreshToken}`,
        },
        cache: "no-store",
      });
    } catch {
      // Proceed to clear local cookies even if backend call fails
    }
  }

  await deleteCookie("accessToken");
  await deleteCookie("refreshToken");

  redirect("/login?loggedOut=true");
};
