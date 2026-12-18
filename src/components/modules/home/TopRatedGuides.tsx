import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { getPublicGuides } from "@/services/user/guide.service";

interface PublicGuide {
  id: string;
  name: string;
  photo?: string | null;
  address?: string | null;
  guideVerificationStatus: string;
  expertise: string[];
  toursCount: number;
  totalReviews: number;
  averageRating: number;
}

export default async function TopRatedGuides() {
  const guides: PublicGuide[] = await getPublicGuides(4);

  return (
    <section className="py-16 md:py-20 border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Local Experts
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
              Meet our guides
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Browse experiences
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {guides.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Verified guides will appear here once onboarded.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <Link
                key={guide.id}
                href={`/guides/${guide.id}`}
                className="group flex flex-col rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border">
                    <Image
                      src={guide.photo || "/default-avatar.png"}
                      alt={guide.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate text-base font-bold text-foreground group-hover:text-primary">
                        {guide.name}
                      </h3>
                      {guide.guideVerificationStatus === "VERIFIED" && (
                        <ShieldCheck
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-label="Verified Guide"
                        />
                      )}
                    </div>
                    {guide.address && (
                      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {guide.address}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {guide.averageRating > 0
                      ? guide.averageRating.toFixed(1)
                      : "New"}
                  </span>
                  <span>·</span>
                  <span>
                    {guide.toursCount}{" "}
                    {guide.toursCount === 1 ? "tour" : "tours"}
                  </span>
                  <span>·</span>
                  <span>{guide.totalReviews} reviews</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {guide.expertise.slice(0, 3).map((exp) => (
                    <span
                      key={exp}
                      className="rounded-md border border-border bg-card px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {exp}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
