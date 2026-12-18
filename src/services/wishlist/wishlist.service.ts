"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/server-fetch";

export async function getMyWishlist() {
  try {
    const res = await serverFetch.get("/wishlists", { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch {
    return [];
  }
}

export async function toggleWishlistAction(listingId: string) {
  try {
    const res = await serverFetch.post(`/wishlists/${listingId}/toggle`);
    const json = await res.json();
    if (res.status === 401) {
      return { success: false, requiresAuth: true, message: "Please log in to save tours." };
    }
    revalidatePath("/dashboard/tourist/wishlist");
    revalidatePath(`/tours/${listingId}`);
    return json;
  } catch {
    return { success: false, message: "Unable to update wishlist." };
  }
}
