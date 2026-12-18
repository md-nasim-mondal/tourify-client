import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowRight, ShieldCheck, CalendarCheck, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

const HERO_CATEGORIES = ["Food", "Cultural", "History", "Photography", "Art", "Adventure"];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-stone-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy & Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Compass className="h-3.5 w-3.5" />
              Curated Local Experiences
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-[1.08]">
              Explore cities through the people who{" "}
              <span className="text-primary">actually live there.</span>
            </h1>

            <p className="max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
              Book small-group walks, culinary crawls, and craft workshops directly with vetted local experts—backed by live slot availability and transparent pricing.
            </p>

            {/* Search Bar */}
            <form
              action="/explore"
              method="GET"
              className="mt-4 flex flex-col gap-2 rounded-xl border border-border bg-card p-2 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  name="searchTerm"
                  placeholder="Search a city, neighborhood, or interest..."
                  aria-label="Search tours"
                  className="w-full bg-transparent py-3 pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>
              <select
                name="category"
                aria-label="Category"
                defaultValue=""
                className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none sm:w-40"
              >
                <option value="">All Categories</option>
                {HERO_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <Button type="submit" size="lg" className="h-11 px-6 font-semibold">
                Explore Tours
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            {/* Grounded Trust Pillars */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Verified local guides</span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarCheck className="h-4 w-4 text-primary" />
                <span>Real-time group capacity</span>
              </div>
              <Link
                href="/destinations"
                className="font-medium text-primary hover:underline"
              >
                Browse destinations →
              </Link>
            </div>
          </div>

          {/* Editorial Photography Grid */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=900&auto=format&fit=crop"
                  alt="Kyoto wooden temple lane at dawn"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="mt-6 space-y-3 sm:space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                  <Image
                    src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=900&auto=format&fit=crop"
                    alt="Lisbon sunlit hillside street"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                  <Image
                    src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=900&auto=format&fit=crop"
                    alt="Istanbul Bosphorus waterfront"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
