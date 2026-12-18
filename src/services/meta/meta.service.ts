"use server";
import { serverFetch } from "@/lib/server-fetch";

export const getDashboardMetadata = async () => {
  const res = await serverFetch.get("/meta");
  if (!res.ok) return { data: null };
  return await res.json().catch(() => ({ data: null }));
};
