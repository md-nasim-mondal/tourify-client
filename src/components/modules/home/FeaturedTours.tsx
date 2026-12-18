import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getListings } from "@/services/listing/listing.service";
import ListingCard from "@/components/modules/listing/ListingCard";

interface ListingSummary {
  id: string;
  title?: string;
  location?: string;
  price?: number;
  images?: string[];
  duration?: string | number;
  maxGroupSize?: number;
  category?: string;
  averageRating?: number;
  totalReviews?: number;
}

export default async function FeaturedTours() {
  const res = await getListings({ limit: "6" });
  const listings: ListingSummary[] = res?.data || [];

  return (
    <section className="py-16 md:py-20 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Experiences
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
              Featured local tours
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Explore all tours
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {listings.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No tours published yet. Check back soon or{" "}
            <Link href="/register" className="text-primary underline">
              join as a local guide
            </Link>
            .
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
