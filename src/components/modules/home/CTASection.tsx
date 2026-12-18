import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="rounded-2xl border border-border bg-slate-900 p-8 text-white md:p-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                For Local Experts
              </p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">
                Share your city on your own schedule
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300 leading-relaxed">
                Publish small-group walking tours, manage group capacity per date,
                verify your guide profile, and track bookings and payouts from one
                dedicated dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Become a Guide
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Browse Tours
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
