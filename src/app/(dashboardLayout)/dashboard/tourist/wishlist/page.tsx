import Link from "next/link";
import { Heart } from "lucide-react";
import { getMyWishlist } from "@/services/wishlist/wishlist.service";
import ListingCard from "@/components/modules/listing/ListingCard";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

interface WishlistEntry {
  id: string;
  listing: Parameters<typeof ListingCard>[0]["listing"];
}

export default async function TouristWishlistPage() {
  const items: WishlistEntry[] = await getMyWishlist();

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Saved Tours</h1>
          <p className="text-muted-foreground">
            Experiences you have bookmarked for upcoming trips.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/explore">Explore More</Link>
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-muted-foreground/40" />
          <h2 className="mt-4 text-lg font-semibold">No saved tours yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Save tours while browsing to compare routes and dates later.
          </p>
          <Button asChild className="mt-6">
            <Link href="/explore">Browse Tours</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ListingCard key={item.id} listing={item.listing} />
          ))}
        </div>
      )}
    </div>
  );
}
