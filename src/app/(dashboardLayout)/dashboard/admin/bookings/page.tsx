import { serverFetch } from "@/lib/server-fetch";
import { revalidatePath } from "next/cache";
export const dynamic = "force-dynamic";

async function updateBookingStatusAction(id: string, formData: FormData) {
  "use server";
  const status = String(formData.get("status") || "CANCELLED");
  await serverFetch.patch(`/bookings/${id}/status`, {
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status }),
  });
  revalidatePath("/dashboard/admin/bookings");
}

export default async function AdminBookingsPage() {
  const res = await serverFetch.get(`/bookings?limit=50`, {
    cache: "no-store",
  });
  const json = res.ok ? await res.json().catch(() => null) : null;
  const bookings: { id: string; status: string; listing: { title: string } }[] = json?.data || [];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-semibold mb-4">Manage Bookings</h1>
      <div className="space-y-3">
        {bookings.map((b) => (
          <div key={b.id} className="border rounded p-3 flex items-center justify-between">
            <div>
              <p className="font-medium">{b.listing?.title}</p>
              <p className="text-xs">Status: {b.status}</p>
            </div>
            <form action={updateBookingStatusAction.bind(null, b.id)} className="flex gap-2">
              <select name="status" defaultValue={b.status} className="rounded border px-2 py-1">
                <option value="PENDING">PENDING</option>
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
              <button type="submit" className="rounded bg-black text-white px-3 py-1">Update</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
