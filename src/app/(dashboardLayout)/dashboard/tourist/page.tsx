import { Metadata } from "next";
import Link from "next/link";
import {
  Calendar,
  Compass,
  CreditCard,
  Heart,
  MapPin,
  Sparkles,
  Star,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getBookings } from "@/services/booking/booking.service";
import { getDashboardMetadata } from "@/services/meta/meta.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Traveler Dashboard | Tourify",
  description: "Overview of your upcoming tours, booking history, and trip planning.",
};

interface RecentBooking {
  id: string;
  date: string;
  totalPrice: number;
  status: string;
  listing?: { title?: string; location?: string };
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

export default async function TouristDashboardPage() {
  const [bookingsRes, metadataResponse] = await Promise.all([
    getBookings({ limit: 5 }).catch(() => ({ data: [] })),
    getDashboardMetadata().catch(() => ({ data: null })),
  ]);

  const bookings: RecentBooking[] = bookingsRes?.data || [];
  const stats = metadataResponse?.data;

  const kpis = [
    {
      label: "Total Bookings",
      value: stats?.totalBookings ?? bookings.length,
      helper: "All-time reservations",
      icon: Calendar,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Upcoming Trips",
      value: stats?.upcomingTrips ?? 0,
      helper: "Confirmed or pending",
      icon: MapPin,
      tone: "bg-emerald-500/10 text-emerald-700",
    },
    {
      label: "Completed Trips",
      value: stats?.completedTrips ?? 0,
      helper: "Ready to review",
      icon: Star,
      tone: "bg-amber-500/10 text-amber-700",
    },
    {
      label: "Total Spend",
      value: `$${Number(stats?.totalSpend || 0).toFixed(2)}`,
      helper: "Across paid bookings",
      icon: TrendingUp,
      tone: "bg-sky-500/10 text-sky-700",
    },
  ];

  const quickLinks = [
    {
      href: "/explore",
      title: "Explore Tours",
      description: "Browse verified local guides and curated experiences.",
      icon: Compass,
    },
    {
      href: "/planner",
      title: "AI Trip Planner",
      description: "Build a grounded day-by-day itinerary in seconds.",
      icon: Sparkles,
    },
    {
      href: "/dashboard/tourist/wishlist",
      title: "Saved Tours",
      description: "Compare routes and dates you bookmarked.",
      icon: Heart,
    },
    {
      href: "/dashboard/tourist/payments",
      title: "Payments & Receipts",
      description: "View payment status and download PDF receipts.",
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Traveler Portal
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Your Travel Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Track upcoming departures, manage reservations, and plan your next adventure.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild variant="outline" size="sm">
            <Link href="/planner">AI Trip Planner</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/explore">Explore Tours</Link>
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

      {/* Recent Bookings */}
      <Card className="border-border shadow-xs">
        <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-4">
          <div>
            <CardTitle className="text-lg font-semibold">Recent Bookings</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">
              Your latest tour reservations and payment statuses.
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/dashboard/tourist/bookings">
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="pt-5">
          {bookings.length > 0 ? (
            <div className="divide-y divide-border/70">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-0.5">
                    <Link
                      href="/dashboard/tourist/bookings"
                      className="font-medium text-foreground hover:text-primary transition-colors line-clamp-1"
                    >
                      {booking.listing?.title || "Booked Tour"}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {new Date(booking.date).toLocaleDateString(undefined, {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                      {booking.listing?.location ? ` · ${booking.listing.location}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <span className="font-semibold tabular-nums text-sm">
                      ${Number(booking.totalPrice || 0).toFixed(2)}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[11px] font-medium ${getStatusBadgeClass(booking.status)}`}
                    >
                      {booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border py-10 px-4 text-center">
              <Compass className="mx-auto h-9 w-9 text-muted-foreground/40" />
              <p className="mt-3 text-sm font-medium text-foreground">No bookings yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Discover curated local tours and request your first departure.
              </p>
              <Button asChild size="sm" className="mt-4">
                <Link href="/explore">Explore Tours</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-xl border border-border bg-card p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-sm text-foreground flex items-center justify-between">
                {action.title}
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {action.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
