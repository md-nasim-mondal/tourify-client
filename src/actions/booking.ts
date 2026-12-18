"use server";

import { cookies } from "next/headers";
import { serverFetch } from "@/lib/server-fetch";

export async function createSingleBooking(payload: {
  listingId: string;
  date: string;
  groupSize: number;
}) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) {
    return {
      success: false,
      requiresAuth: true,
      message: "You must be logged in to book.",
    };
  }

  try {
    const res = await serverFetch.post("/bookings", {
      body: JSON.stringify(payload),
      headers: { "Content-Type": "application/json" },
    });
    return await res.json();
  } catch {
    return {
      success: false,
      message: "An error occurred during booking. Please try again.",
    };
  }
}

export async function submitBulkBooking(
  bookings: Array<{ listingId: string; date: string; groupSize: number }>
) {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) {
    return { success: false, message: "Unauthorized. Please login." };
  }

  try {
    const results = await Promise.all(
      bookings.map(async (item) => {
        const bookingDate = new Date(item.date);
        if (isNaN(bookingDate.getTime())) {
          return { success: false, message: "Invalid date" };
        }

        const payload = {
          listingId: item.listingId,
          date: bookingDate.toISOString(),
          groupSize: item.groupSize,
        };

        const res = await serverFetch.post("/bookings", {
          body: JSON.stringify(payload),
          headers: {
            "Content-Type": "application/json",
          },
        });
        return await res.json();
      })
    );

    const successful = results.filter((r) => r.success || r.data);
    if (successful.length === 0 && bookings.length > 0) {
      return {
        success: false,
        message: "All bookings failed. Please check availability.",
      };
    }

    return {
      success: true,
      count: successful.length,
      message: `Successfully requested ${successful.length} bookings!`,
    };
  } catch {
    return { success: false, message: "Failed to process bookings." };
  }
}
