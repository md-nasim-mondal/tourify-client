import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ShieldCheck, MapPin, Star, Globe, Calendar } from "lucide-react";
import { getPublicGuideById } from "@/services/user/guide.service";
import ListingCard from "@/components/modules/listing/ListingCard";
import ReviewCard from "@/components/modules/reviews/ReviewCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const guide = await getPublicGuideById(id);
  if (!guide) return { title: "Guide Not Found — Tourify" };
  return {
    title: `${guide.name} — Local Guide on Tourify`,
    description: guide.bio || `Explore tours led by ${guide.name}`,
  };
}

export default async function GuidePublicProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const guide = await getPublicGuideById(id);

  if (!guide) {
    notFound();
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 space-y-10">
        {/* Profile Header */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-border">
              <Image
                src={guide.photo || "/default-avatar.png"}
                alt={guide.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-bold text-foreground">
                  {guide.name}
                </h1>
                {guide.guideVerificationStatus === "VERIFIED" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Guide
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {guide.address && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-primary" />
                    {guide.address}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  {guide.averageRating > 0
                    ? guide.averageRating.toFixed(1)
                    : "New"}{" "}
                  ({guide.totalReviewsReceived} reviews)
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Member since {new Date(guide.createdAt).getFullYear()}
                </span>
              </div>

              {guide.bio && (
                <p className="max-w-3xl text-sm text-muted-foreground leading-relaxed">
                  {guide.bio}
                </p>
              )}

              <div className="flex flex-wrap gap-6 pt-2">
                {guide.languagesSpoken?.length > 0 && (
                  <div className="flex items-center gap-2 text-xs">
                    <Globe className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">
                      Languages:
                    </span>
                    <span className="text-muted-foreground">
                      {guide.languagesSpoken.join(", ")}
                    </span>
                  </div>
                )}
                {guide.expertise?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {guide.expertise.map((exp: string) => (
                      <span
                        key={exp}
                        className="rounded-md border border-border bg-background px-2.5 py-0.5 text-xs text-foreground"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hosted Active Tours */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Tours hosted by {guide.name} ({guide.listings?.length || 0})
          </h2>
          {guide.listings && guide.listings.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {guide.listings.map((listing: Record<string, unknown>) => (
                <ListingCard
                  key={String(listing.id)}
                  listing={
                    listing as Parameters<typeof ListingCard>[0]["listing"]
                  }
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No active tours published yet.
            </p>
          )}
        </section>

        {/* Received Reviews */}
        <section>
          <h2 className="mb-6 text-2xl font-bold text-foreground">
            Traveler Reviews ({guide.totalReviewsReceived || 0})
          </h2>
          {guide.receivedReviews && guide.receivedReviews.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {guide.receivedReviews.map((review: Record<string, unknown>) => (
                <ReviewCard
                  key={String(review.id)}
                  review={review as Parameters<typeof ReviewCard>[0]["review"]}
                />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No traveler reviews yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
