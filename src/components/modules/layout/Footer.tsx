import Link from "next/link";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-white">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">Tourify</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Connecting travelers with vetted local experts for small-group
              experiences, real-time availability, and transparent bookings.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/explore" className="hover:text-white">
                  Explore Tours
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-white">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white">
                  Become a Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Tourify
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/explore?category=Food" className="hover:text-white">
                  Food & Culinary
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=History"
                  className="hover:text-white"
                >
                  History & Heritage
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Cultural"
                  className="hover:text-white"
                >
                  Cultural Walks
                </Link>
              </li>
              <li>
                <Link
                  href="/explore?category=Photography"
                  className="hover:text-white"
                >
                  Photography
                </Link>
              </li>
              <li>
                <Link href="/explore?category=Art" className="hover:text-white">
                  Art & Craft
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Support
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@tourify.com</span>
              </div>
              <p className="text-slate-400">
                Need help with a booking or guide verification?
              </p>
              <Link
                href="/contact"
                className="inline-block rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} Tourify. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-slate-300">
              About
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
