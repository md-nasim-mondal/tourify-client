import { envVariables } from "@/lib/env";

export async function getDestinations(featuredOnly = false) {
  try {
    const res = await fetch(
      `${envVariables.BASE_API_URL}/destinations${featuredOnly ? "?featured=true" : ""}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch {
    return [];
  }
}

export async function getDestinationBySlug(slug: string) {
  try {
    const res = await fetch(
      `${envVariables.BASE_API_URL}/destinations/${encodeURIComponent(slug)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch {
    return null;
  }
}
