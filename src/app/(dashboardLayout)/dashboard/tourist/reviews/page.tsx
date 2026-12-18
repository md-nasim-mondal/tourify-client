import Link from "next/link";
import { cookies } from "next/headers";
import { Star } from "lucide-react";
import { envVariables } from "@/lib/env";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

interface ReviewItem {
  id: string;
  rating: number;
  comment: string;
  createdAt?: string;
  listing?: { title?: string; location?: string };
}

export default async function TouristReviewsPage() {
  const token = (await cookies()).get("accessToken")?.value;
  const res = await fetch(`${envVariables.BASE_API_URL}/reviews/my`, {
    cache: "no-store",
    headers: token ? { authorization: token } : undefined,
  });
  const json = res.ok ? await res.json().catch(() => null) : null;
  const reviews: ReviewItem[] = json?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Traveler Portal
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            My Reviews
          </h1>
          <p className="text-sm text-muted-foreground">
            Feedback you have shared after completing tours with local guides.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/dashboard/tourist/bookings">View Completed Trips</Link>
        </Button>
      </div>

      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviews.map((r) => (
            <Card key={r.id} className="border-border shadow-xs">
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {r.listing?.title || "Tour Experience"}
                    </h3>
                    {r.listing?.location && (
                      <p className="text-xs text-muted-foreground">
                        {r.listing.location}
                      </p>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-700 shrink-0">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {r.rating}/5
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {r.comment}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <Star className="mx-auto h-9 w-9 text-muted-foreground/40" />
          <h2 className="mt-3 text-base font-semibold text-foreground">
            No reviews submitted yet
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            After completing a paid tour, you can share a verified review from My Trips.
          </p>
          <Button asChild size="sm" className="mt-5">
            <Link href="/dashboard/tourist/bookings">Go to My Trips</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
