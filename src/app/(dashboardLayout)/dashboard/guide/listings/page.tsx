import { cookies } from "next/headers";
import Link from "next/link";
import { Compass, MapPin, Plus } from "lucide-react";
import { envVariables } from "@/lib/env";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import DeleteListingButton from "@/components/modules/listing/DeleteListingButton";

export const dynamic = "force-dynamic";

interface GuideListing {
  id: string;
  title: string;
  location: string;
  price: number;
  status?: string;
}

export default async function GuideListingsPage() {
  const token = (await cookies()).get("accessToken")?.value;
  const res = await fetch(`${envVariables.BASE_API_URL}/listings/my-create`, {
    cache: "no-store",
    headers: token ? { authorization: token } : undefined,
  });
  const json = res.ok ? await res.json().catch(() => null) : null;
  const listings: GuideListing[] = json?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Guide Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            My Listings
          </h1>
          <p className="text-sm text-muted-foreground">
            Create, edit, and manage the tours you offer to travelers.
          </p>
        </div>
        <Button asChild size="sm" className="gap-1.5 w-fit">
          <Link href="/dashboard/guide/listings/create">
            <Plus className="h-4 w-4" />
            Create New Listing
          </Link>
        </Button>
      </div>

      {listings.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((it) => (
            <Card key={it.id} className="border-border shadow-xs flex flex-col justify-between">
              <CardContent className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-base text-foreground line-clamp-2">
                    {it.title}
                  </h3>
                  <Badge
                    variant={it.status === "ACTIVE" ? "default" : "secondary"}
                    className="text-[11px] shrink-0"
                  >
                    {it.status || "ACTIVE"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {it.location}
                </p>
                <p className="text-lg font-bold tabular-nums text-foreground pt-1">
                  ${Number(it.price || 0).toFixed(2)}
                  <span className="text-xs font-normal text-muted-foreground"> / person</span>
                </p>
              </CardContent>
              <CardFooter className="bg-muted/30 border-t border-border/60 px-5 py-3 flex items-center justify-end gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/dashboard/guide/listings/edit/${it.id}`}>
                    Edit
                  </Link>
                </Button>
                <DeleteListingButton listingId={it.id} />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card p-12 text-center">
          <Compass className="mx-auto h-9 w-9 text-muted-foreground/40" />
          <h2 className="mt-3 text-base font-semibold text-foreground">
            No listings created yet
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Publish your first local tour experience to start receiving booking requests.
          </p>
          <Button asChild size="sm" className="mt-5 gap-1.5">
            <Link href="/dashboard/guide/listings/create">
              <Plus className="h-4 w-4" />
              Create Your First Listing
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
