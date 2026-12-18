import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShieldCheck, CalendarCheck, Compass } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative flex h-[38vh] min-h-[320px] items-center justify-center overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-10 bg-slate-950/60" />
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
          alt="Traveler exploring open road"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 space-y-3 px-4 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            About Tourify
          </h1>
          <p className="mx-auto max-w-2xl text-base text-white/90 md:text-lg">
            Connecting curious travelers with independent local guides through
            transparent scheduling and verified reviews.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Our Mission
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Small-group travel rooted in local knowledge
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Tourify empowers independent local experts—historians, chefs,
              photographers, and neighborhood storytellers—to publish their own
              experiences, control group capacity, and connect directly with
              travelers.
            </p>
            <div className="pt-2">
              <Button asChild size="lg">
                <Link href="/explore">Explore Active Tours</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-[360px] overflow-hidden rounded-2xl border border-border">
            <Image
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1887&auto=format&fit=crop"
              alt="Travelers walking together"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card py-16">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-background p-6">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-bold">Verified Guides</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Guide profiles and tour listings go through moderation before
              appearing in public search.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6">
            <CalendarCheck className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-bold">Live Capacity</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Every tour enforces maximum group size per date to keep experiences
              personal.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6">
            <Compass className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-bold">Real Reviews</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Only travelers with completed bookings can publish ratings and
              feedback.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
