export const dynamic = "force-dynamic";

import { serverFetch } from "@/lib/server-fetch";
import GuideAvailabilityManager, {
  AvailabilitySlot,
} from "@/components/modules/dashboard/GuideAvailabilityManager";

export default async function GuideAvailabilityPage() {
  const res = await serverFetch.get("/availabilities/my-availability", {
    cache: "no-store",
  });
  const json = await res.json();
  const slots: AvailabilitySlot[] = json?.data || [];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Availability Calendar</h1>
        <p className="text-muted-foreground mt-1">
          Block dates when you are unavailable so travelers cannot book conflicting trips.
        </p>
      </div>

      <GuideAvailabilityManager initialSlots={slots} />
    </div>
  );
}
