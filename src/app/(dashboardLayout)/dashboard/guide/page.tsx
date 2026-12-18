import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Compass,
  Plus,
  Wallet,
} from "lucide-react";
import { serverFetch } from "@/lib/server-fetch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BookingActionButtons from "@/components/modules/dashboard/BookingActionButtons";

export const dynamic = "force-dynamic";

interface GuideBooking {
  id: string;
  status: string;
  date: string;
  totalPrice?: number;
  listing: { id: string; title: string };
  tourist: { name?: string; photo?: string };
}

interface GuideListing {
  id: string;
  title: string;
  status?: string;
}

export default async function GuideDashboardPage() {
  const [bookingsRes, listingsRes] = await Promise.all([
    serverFetch.get("/bookings"),
    serverFetch.get("/listings/my-create"),
  ]);

  const bookingsJson = bookingsRes.ok ? await bookingsRes.json().catch(() => null) : null;
  const listingsJson = listingsRes.ok ? await listingsRes.json().catch(() => null) : null;

  const bookings: GuideBooking[] = bookingsJson?.data || [];
  const listings: GuideListing[] = listingsJson?.data || [];

  const pendingBookings = bookings.filter((b) => b.status === "PENDING");
  const confirmedBookings = bookings.filter((b) => b.status === "CONFIRMED");
  const completedBookings = bookings.filter((b) => b.status === "COMPLETED");

  const kpis = [
    {
      label: "Active Listings",
      value: listings.length,
      helper: "Published & draft tours",
      icon: Compass,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Pending Requests",
      value: pendingBookings.length,
      helper: "Awaiting your decision",
      icon: CalendarClock,
      tone: "bg-amber-500/10 text-amber-700",
    },
    {
      label: "Confirmed Tours",
      value: confirmedBookings.length,
      helper: "Upcoming scheduled trips",
      icon: CheckCircle2,
      tone: "bg-emerald-500/10 text-emerald-700",
    },
    {
      label: "Completed Tours",
      value: completedBookings.length,
      helper: "Finished experiences",
      icon: Wallet,
      tone: "bg-sky-500/10 text-sky-700",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Guide Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Guide Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Respond to incoming traveler requests, manage your tours, and track payouts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/guide/availability">Availability</Link>
          </Button>
          <Button asChild size="sm" className="gap-1.5">
            <Link href="/dashboard/guide/listings/create">
              <Plus className="h-4 w-4" />
              Create Listing
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-border shadow-xs">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </span>
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.tone}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-foreground">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{item.helper}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pending Booking Requests */}
      <Card className="border-border shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              Pending Booking Requests
              {pendingBookings.length > 0 && (
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                  {pendingBookings.length}
                </Badge>
              )}
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              Accept or decline traveler requests to release or hold tour dates.
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/dashboard/guide/bookings">
              All Bookings
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="pt-5">
          {pendingBookings.length > 0 ? (
            <div className="divide-y divide-border/70">
              {pendingBookings.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Image
                      src={b.tourist?.photo || "/default-avatar.png"}
                      alt={b.tourist?.name || "Traveler"}
                      width={44}
                      height={44}
                      className="h-11 w-11 rounded-full object-cover border border-border shrink-0"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-medium text-sm text-foreground truncate">
                        {b.tourist?.name || "A traveler"}{" "}
                        <span className="font-normal text-muted-foreground">requested</span>{" "}
                        <span className="font-semibold">{b.listing?.title}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Departure:{" "}
                        {new Date(b.date).toLocaleDateString(undefined, {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                        {b.totalPrice !== undefined ? ` · $${Number(b.totalPrice).toFixed(2)}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <BookingActionButtons bookingId={b.id} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border py-10 px-4 text-center">
              <ClipboardList className="mx-auto h-9 w-9 text-muted-foreground/40" />
              <p className="mt-3 text-sm font-medium text-foreground">
                No pending booking requests
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                New traveler requests will appear here for your approval.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
