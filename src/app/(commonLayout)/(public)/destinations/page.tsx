import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getDestinations } from "@/services/destination/destination.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Destinations — Tourify",
  description: "Explore curated cities and local tour destinations.",
};

interface DestinationItem {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  coverImage: string;
  activeToursCount: number;
}

export default async function DestinationsPage() {
  const destinations: DestinationItem[] = await getDestinations(false);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Destinations
          </p>
          <h1 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
            All curated destinations
          </h1>
          <p className="mt-2 text-muted-foreground">
            Choose a city to browse active tours led by verified local guides.
          </p>
        </div>

        {destinations.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No destinations available yet.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={dest.coverImage}
                    alt={`${dest.name}, ${dest.country}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      {dest.country}
                    </span>
                    <span className="font-mono font-medium text-foreground">
                      {dest.activeToursCount}{" "}
                      {dest.activeToursCount === 1 ? "tour" : "tours"}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-foreground group-hover:text-primary">
                    {dest.name}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {dest.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
