"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/server-fetch";

export async function createAvailabilityBlock(payload: {
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}) {
  try {
    const res = await serverFetch.post("/availabilities", {
      body: JSON.stringify(payload),
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    if (!json.success) {
      return { success: false, message: json.message || "Failed to save availability." };
    }
    revalidatePath("/dashboard/guide/availability");
    return { success: true, data: json.data };
  } catch {
    return { success: false, message: "Failed to save availability." };
  }
}

export async function deleteAvailabilityBlock(id: string) {
  try {
    const res = await serverFetch.delete(`/availabilities/${encodeURIComponent(id)}`);
    const json = await res.json();
    if (!json.success) {
      return { success: false, message: json.message || "Failed to delete availability." };
    }
    revalidatePath("/dashboard/guide/availability");
    return { success: true };
  } catch {
    return { success: false, message: "Failed to delete availability." };
  }
}
