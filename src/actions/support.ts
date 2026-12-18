"use server";

import { envVariables } from "@/lib/env";

export async function submitContactForm(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  try {
    const res = await fetch(`${envVariables.BASE_API_URL}/support/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch {
    return {
      success: false,
      message: "Failed to send message. Please try again.",
    };
  }
}
