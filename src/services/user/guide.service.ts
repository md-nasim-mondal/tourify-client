import { envVariables } from "@/lib/env";

export async function getPublicGuides(limit = 8) {
  try {
    const res = await fetch(
      `${envVariables.BASE_API_URL}/users/guides?limit=${limit}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch {
    return [];
  }
}

export async function getPublicGuideById(id: string) {
  try {
    const res = await fetch(
      `${envVariables.BASE_API_URL}/users/public/${encodeURIComponent(id)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch {
    return null;
  }
}
