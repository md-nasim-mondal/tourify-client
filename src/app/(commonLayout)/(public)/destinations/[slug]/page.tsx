import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";
import { getDestinationBySlug } from "@/services/destination/destination.service";
import ListingCard from "@/components/modules/listing/ListingCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = await getDestinationBySlug(slug);
  if (!dest) return { title: "Destination Not Found — Tourify" };
  return {
    title: `${dest.name}, ${dest.country} — Tourify`,
    description: dest.description,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <div className="min-h-screen pb-16">
      <div className="relative h-72 w-full overflow-hidden border-b border-border bg-slate-900 md:h-96">
        <Image
          src={destination.coverImage}
          alt={destination.name}
          fill
          priority
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="container relative z-10 mx-auto flex h-full flex-col justify-end px-4 pb-8 text-white">
          <Link
            href="/destinations"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Destinations
          </Link>
          <div className="flex items-center gap-1.5 text-sm text-white/90">
            <MapPin className="h-4 w-4 text-teal-400" />
            <span>{destination.country}</span>
          </div>
          <h1 className="mt-1 text-3xl font-bold md:text-5xl">
            {destination.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/90 md:text-base">
            {destination.description}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">
            Available tours in {destination.name} ({destination.listings?.length || 0})
          </h2>
          <Link
            href={`/explore?city=${encodeURIComponent(destination.name)}`}
            className="text-sm font-medium text-primary hover:underline"
          >
            Filter in Explore →
          </Link>
        </div>

        {destination.listings && destination.listings.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destination.listings.map((listing: Record<string, unknown>) => (
              <ListingCard
                key={String(listing.id)}
                listing={listing as Parameters<typeof ListingCard>[0]["listing"]}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No active tours in {destination.name} yet.
          </div>
        )}
      </div>
    </div>
  );
}
