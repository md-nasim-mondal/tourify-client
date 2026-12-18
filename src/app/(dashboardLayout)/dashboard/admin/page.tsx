import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  DollarSign,
  ListChecks,
  Map,
  ShieldCheck,
  Users,
} from "lucide-react";
import { serverFetch } from "@/lib/server-fetch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

interface AdminUserItem {
  id: string;
  name?: string;
  role?: string;
}

interface AdminListingItem {
  id: string;
  title?: string;
  status?: string;
}

interface AdminBookingItem {
  id: string;
  status?: string;
  listing?: { title?: string };
}

export default async function AdminDashboardPage() {
  const [usersRes, listingsRes, bookingsRes, paymentsRes, metaRes] =
    await Promise.all([
      serverFetch.get("/users?limit=5"),
      serverFetch.get("/listings?limit=5"),
      serverFetch.get("/bookings?limit=5"),
      serverFetch.get("/payments?limit=100"),
      serverFetch.get("/meta"),
    ]);

  const usersJson = usersRes.ok ? await usersRes.json().catch(() => null) : null;
  const listingsJson = listingsRes.ok ? await listingsRes.json().catch(() => null) : null;
  const bookingsJson = bookingsRes.ok ? await bookingsRes.json().catch(() => null) : null;
  const paymentsJson = paymentsRes.ok ? await paymentsRes.json().catch(() => null) : null;
  const metaJson = metaRes.ok ? await metaRes.json().catch(() => null) : null;

  const users: AdminUserItem[] = usersJson?.data || [];
  const listings: AdminListingItem[] = listingsJson?.data || [];
  const bookings: AdminBookingItem[] = bookingsJson?.data || [];

  const totalUsers = metaJson?.data?.totalUsers ?? usersJson?.meta?.total ?? 0;
  const totalListings = metaJson?.data?.totalListings ?? listingsJson?.meta?.total ?? 0;
  const totalBookings = metaJson?.data?.totalBookings ?? bookingsJson?.meta?.total ?? 0;
  const totalPayments = paymentsJson?.meta?.total ?? 0;
  const revenue = Number(
    metaJson?.data?.totalRevenue ??
      metaJson?.data?.revenue ??
      (paymentsJson?.data || []).reduce(
        (acc: number, p: { status?: string; amount?: number }) =>
          p.status === "PAID" ? acc + Number(p.amount || 0) : acc,
        0
      )
  );

  const kpis = [
    {
      label: "Total Users",
      value: totalUsers,
      helper: "Travelers, guides & staff",
      icon: Users,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Tour Listings",
      value: totalListings,
      helper: "Active & moderated tours",
      icon: Map,
      tone: "bg-sky-500/10 text-sky-700",
    },
    {
      label: "Total Bookings",
      value: totalBookings,
      helper: `${totalPayments} recorded payments`,
      icon: CalendarCheck,
      tone: "bg-amber-500/10 text-amber-700",
    },
    {
      label: "Gross Revenue",
      value: `$${revenue.toFixed(2)}`,
      helper: "Verified paid volume",
      icon: DollarSign,
      tone: "bg-emerald-500/10 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Admin Console
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Platform Overview
          </h1>
          <p className="text-sm text-muted-foreground">
            Monitor marketplace health, verify guides, moderate listings, and audit transactions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/dashboard/admin/audit-logs">
              <ListChecks className="h-4 w-4" />
              Audit Logs
            </Link>
          </Button>
          <Button asChild size="sm" className="gap-1.5">
            <Link href="/dashboard/admin/payments">
              <CreditCard className="h-4 w-4" />
              Payments & Refunds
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

      {/* Recent Activity Columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Users */}
        <Card className="border-border shadow-xs flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-3.5">
            <CardTitle className="text-base font-semibold">Recent Users</CardTitle>
            <Button asChild variant="ghost" size="sm" className="h-8 gap-1 text-xs">
              <Link href="/dashboard/admin/users">
                Manage <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-4 flex-1">
            {users.length > 0 ? (
              <ul className="divide-y divide-border/60">
                {users.map((u) => (
                  <li key={u.id} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <span className="text-sm font-medium truncate">{u.name || "Unnamed"}</span>
                    <Badge variant="outline" className="text-[11px] shrink-0">
                      {u.role || "USER"}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground py-6 text-center">No recent users.</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Listings */}
        <Card className="border-border shadow-xs flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-3.5">
            <CardTitle className="text-base font-semibold">Recent Listings</CardTitle>
            <Button asChild variant="ghost" size="sm" className="h-8 gap-1 text-xs">
              <Link href="/dashboard/admin/listings">
                Moderate <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-4 flex-1">
            {listings.length > 0 ? (
              <ul className="divide-y divide-border/60">
                {listings.map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <span className="text-sm font-medium truncate">{l.title || "Untitled Tour"}</span>
                    <Badge
                      variant={l.status === "ACTIVE" ? "default" : "secondary"}
                      className="text-[11px] shrink-0"
                    >
                      {l.status || "ACTIVE"}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground py-6 text-center">No recent listings.</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="border-border shadow-xs flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border/60 pb-3.5">
            <CardTitle className="text-base font-semibold">Recent Bookings</CardTitle>
            <Button asChild variant="ghost" size="sm" className="h-8 gap-1 text-xs">
              <Link href="/dashboard/admin/bookings">
                Manage <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-4 flex-1">
            {bookings.length > 0 ? (
              <ul className="divide-y divide-border/60">
                {bookings.map((b) => (
                  <li key={b.id} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <span className="text-sm font-medium truncate">
                      {b.listing?.title || "Tour Booking"}
                    </span>
                    <Badge variant="outline" className="text-[11px] shrink-0">
                      {b.status || "PENDING"}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground py-6 text-center">No recent bookings.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Admin Controls */}
      <Card className="border-border bg-muted/20 shadow-xs">
        <CardContent className="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Platform Governance & Trust
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Every moderation decision, guide verification, and refund is recorded in the immutable audit log.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <Link href="/dashboard/admin/users">Review Guide Verifications</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
