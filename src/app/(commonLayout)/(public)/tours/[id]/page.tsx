import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import TourDetails from "@/components/modules/tours/TourDetails";
import BookingWidget from "@/components/modules/tours/BookingWidget";
import WishlistButton from "@/components/modules/tours/WishlistButton";
import { getSingleListing, getListings } from "@/services/listing/listing.service";
import { serverFetch } from "@/lib/server-fetch";
import ReviewList from "@/components/modules/reviews/ReviewList";
import ListingCard from "@/components/modules/listing/ListingCard";

interface TourPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getReviews(listingId: string) {
  const res = await serverFetch.get(`/reviews/listing/${listingId}`);
  const result = await res.json();
  if (result.success) {
    return result.data;
  }
  return [];
}

export async function generateMetadata({
  params,
}: TourPageProps): Promise<Metadata> {
  const { id } = await params;
  const { data: listing } = await getSingleListing(id);

  if (!listing) {
    return {
      title: "Tour Not Found — Tourify",
    };
  }

  return {
    title: `${listing.title} — Tourify`,
    description: listing.description?.substring(0, 160),
    openGraph: {
      title: listing.title,
      description: listing.description?.substring(0, 160),
      images: listing.images,
    },
  };
}

export default async function TourPage({ params }: TourPageProps) {
  const { id } = await params;
  const [{ data: listing }, reviews] = await Promise.all([
    getSingleListing(id),
    getReviews(id),
  ]);

  if (!listing) {
    notFound();
  }

  const { data: suggestedListingsData } = await getListings({
    category: listing.categories?.[0] || listing.category,
    limit: "4",
  });

  const suggestedTours =
    (suggestedListingsData as Array<{ id: string }>)
      ?.filter((item) => item.id !== id)
      .slice(0, 3) || [];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/explore"
            className="text-sm font-medium text-muted-foreground hover:text-primary"
          >
            ← Back to Explore
          </Link>
          <WishlistButton listingId={listing.id} />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <TourDetails listing={listing} />

            <div id="reviews">
              <ReviewList reviews={reviews} />
            </div>
          </div>

          <div className="lg:col-span-1">
            <BookingWidget listing={listing} />
          </div>
        </div>

        {suggestedTours.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="mb-8 text-2xl font-bold">Similar Experiences</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {suggestedTours.map((tour) => (
                <div key={tour.id} className="h-full">
                  <ListingCard listing={tour} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
