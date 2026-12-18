import Image from "next/image";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { CalendarCheck, ExternalLink, FileText } from "lucide-react";
import { serverFetch } from "@/lib/server-fetch";
import { envVariables } from "@/lib/env";
import { updateBookingStatus } from "@/services/booking/updateBookingStatus";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

async function acceptBookingAction(bookingId: string) {
  "use server";
  await updateBookingStatus(bookingId, "CONFIRMED");
  revalidatePath("/dashboard/guide/bookings");
}

async function declineBookingAction(bookingId: string) {
  "use server";
  await updateBookingStatus(bookingId, "CANCELLED");
  revalidatePath("/dashboard/guide/bookings");
}

async function completeBookingAction(bookingId: string) {
  "use server";
  await updateBookingStatus(bookingId, "COMPLETED");
  revalidatePath("/dashboard/guide/bookings");
}

type Booking = {
  id: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  date: string;
  totalPrice?: number;
  listing: { id: string; title: string; images: string[] };
  tourist: { name?: string; photo?: string; email?: string };
  payment?: {
    id: string;
    status: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
    paymentGatewayData?: { receiptUrl?: string } | null;
  } | null;
};

function getStatusBadgeClass(status: Booking["status"]) {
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

export default async function GuideBookingsPage() {
  const res = await serverFetch.get("/bookings");
  const json = res.ok ? await res.json().catch(() => null) : null;
  const bookings: Booking[] = json?.data || [];

  const renderRow = (b: Booking) => {
    const canComplete = b.status === "CONFIRMED";
    const receiptUrl =
      b.payment?.paymentGatewayData?.receiptUrl ||
      (b.payment?.id
        ? `${envVariables.BASE_API_URL}/payments/${b.payment.id}/receipt`
        : undefined);

    return (
      <div
        key={b.id}
        className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 last:border-b-0"
      >
        <div className="flex items-start gap-4 min-w-0">
          <Image
            src={b.listing?.images?.[0] || "/default-avatar.png"}
            alt={b.listing?.title || "Tour"}
            width={64}
            height={64}
            className="h-16 w-16 rounded-lg object-cover border border-border shrink-0"
          />
          <div className="min-w-0 space-y-1">
            <p className="font-semibold text-foreground truncate">
              {b.listing?.title || "Booked Tour"}
            </p>
            <p className="text-xs text-muted-foreground">
              Traveler: <span className="font-medium text-foreground">{b.tourist?.name || "A tourist"}</span>
              {b.totalPrice !== undefined ? ` · $${Number(b.totalPrice).toFixed(2)}` : ""}
            </p>
            <p className="text-xs text-muted-foreground">
              Date:{" "}
              {new Date(b.date).toLocaleDateString(undefined, {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Badge
                variant="outline"
                className={`text-[11px] font-medium ${getStatusBadgeClass(b.status)}`}
              >
                {b.status}
              </Badge>
              {b.payment?.status && (
                <Badge variant="secondary" className="text-[11px]">
                  Payment: {b.payment.status}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {b.payment?.status === "PAID" && receiptUrl && (
            <Button asChild size="sm" variant="outline" className="gap-1.5">
              <a href={receiptUrl} target="_blank" rel="noreferrer">
                <FileText className="h-3.5 w-3.5" />
                Receipt
              </a>
            </Button>
          )}
          {b.status === "PENDING" && (
            <>
              <form action={acceptBookingAction.bind(null, b.id)}>
                <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Accept
                </Button>
              </form>
              <form action={declineBookingAction.bind(null, b.id)}>
                <Button size="sm" variant="destructive">
                  Decline
                </Button>
              </form>
            </>
          )}
          {canComplete && (
            <form action={completeBookingAction.bind(null, b.id)}>
              <Button size="sm" variant="outline">
                Mark Completed
              </Button>
            </form>
          )}
          {b.listing?.id && (
            <Button asChild size="sm" variant="ghost" className="gap-1">
              <Link href={`/tours/${b.listing.id}`}>
                View Tour
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Guide Studio
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Booking Management
        </h1>
        <p className="text-sm text-muted-foreground">
          Review incoming requests, confirm departures, and mark completed tours.
        </p>
      </div>

      <Card className="border-border shadow-xs overflow-hidden">
        {bookings.length > 0 ? (
          <div>{bookings.map(renderRow)}</div>
        ) : (
          <div className="py-14 px-4 text-center">
            <CalendarCheck className="mx-auto h-9 w-9 text-muted-foreground/40" />
            <p className="mt-3 text-sm font-medium text-foreground">
              No bookings found
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Traveler requests for your tours will appear here.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
