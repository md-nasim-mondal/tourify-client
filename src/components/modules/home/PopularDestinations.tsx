import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { getDestinations } from "@/services/destination/destination.service";

interface DestinationItem {
  id: string;
  name: string;
  slug: string;
  country: string;
  description: string;
  coverImage: string;
  activeToursCount: number;
}

export default async function PopularDestinations() {
  const destinations: DestinationItem[] = await getDestinations(true);

  return (
    <section className="py-16 md:py-20 border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Destinations
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
              Where travelers are exploring
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            View all destinations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {destinations.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Destinations are being curated.{" "}
            <Link href="/explore" className="text-primary underline">
              Explore all active tours
            </Link>
            .
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.slice(0, 6).map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={dest.coverImage}
                    alt={`${dest.name}, ${dest.country}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-1 text-xs font-medium text-white/85">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{dest.country}</span>
                    </div>
                    <div className="mt-0.5 flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-bold">{dest.name}</h3>
                      <span className="font-mono text-xs text-white/90">
                        {dest.activeToursCount}{" "}
                        {dest.activeToursCount === 1 ? "tour" : "tours"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
