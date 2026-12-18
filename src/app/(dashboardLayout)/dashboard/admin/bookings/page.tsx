import { revalidatePath } from "next/cache";
import { CalendarCheck } from "lucide-react";
import { serverFetch } from "@/lib/server-fetch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

async function updateBookingStatusAction(id: string, formData: FormData) {
  "use server";
  const status = String(formData.get("status") || "PENDING");
  await serverFetch.patch(`/bookings/${id}/status`, {
    body: JSON.stringify({ status }),
    headers: { "Content-Type": "application/json" },
  });
  revalidatePath("/dashboard/admin/bookings");
}

interface AdminBooking {
  id: string;
  date: string;
  status: string;
  totalPrice?: number;
  listing?: { title?: string; location?: string };
  tourist?: { name?: string; email?: string };
}

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "COMPLETED":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "PENDING":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-rose-50 text-rose-700 border-rose-200";
  }
}

export default async function AdminBookingsPage() {
  const res = await serverFetch.get("/bookings?limit=50", { cache: "no-store" });
  const json = res.ok ? await res.json().catch(() => null) : null;
  const bookings: AdminBooking[] = json?.data || [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Admin Console
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Manage Bookings
        </h1>
        <p className="text-sm text-muted-foreground">
          Review reservation statuses across the marketplace and intervene when needed.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-xs overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Tour & Location</TableHead>
              <TableHead>Traveler</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Update Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>
                    <div className="font-medium text-foreground">
                      {b.listing?.title || "Booked Tour"}
                    </div>
                    {b.listing?.location && (
                      <div className="text-xs text-muted-foreground">
                        {b.listing.location}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">
                      {b.tourist?.name || "Traveler"}
                    </div>
                    {b.tourist?.email && (
                      <div className="text-xs text-muted-foreground">
                        {b.tourist.email}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {new Date(b.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm font-medium tabular-nums">
                    ${Number(b.totalPrice || 0).toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`text-[11px] font-medium ${getStatusBadgeClass(b.status)}`}
                    >
                      {b.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <form
                      action={updateBookingStatusAction.bind(null, b.id)}
                      className="inline-flex items-center justify-end gap-2"
                    >
                      <select
                        name="status"
                        defaultValue={b.status}
                        aria-label={`Status for booking ${b.id}`}
                        className="h-8 rounded-md border border-input bg-background px-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="CONFIRMED">CONFIRMED</option>
                        <option value="COMPLETED">COMPLETED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                      <Button type="submit" size="sm" variant="outline" className="h-8">
                        Update
                      </Button>
                    </form>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-36 text-center">
                  <CalendarCheck className="mx-auto h-8 w-8 text-muted-foreground/40" />
                  <p className="mt-2 text-sm font-medium text-foreground">
                    No bookings found
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Reservations will appear here once travelers request tours.
                  </p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
