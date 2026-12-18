export const dynamic = "force-dynamic";

import { Map } from "lucide-react";
import { getListings } from "@/services/listing/listing.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import ListingManagementActions from "@/components/modules/admin/ListingManagementActions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function AdminListingsPage() {
  const res = await getListings().catch(() => ({ data: [] }));
  const listings = res?.data || [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Admin Console
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Manage Listings
        </h1>
        <p className="text-sm text-muted-foreground">
          Review, approve, or suspend tour listings across the marketplace.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-xs overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40">
              <TableHead>Listing Details</TableHead>
              <TableHead>Guide</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listings.length > 0 ? (
              listings.map(
                (listing: {
                  id: string;
                  title: string;
                  location: string;
                  price: number;
                  status: string;
                  guide?: { name?: string; photo?: string };
                }) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <div className="font-medium text-foreground">{listing.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {listing.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-7 w-7 border border-border">
                          <AvatarImage src={listing.guide?.photo} />
                          <AvatarFallback className="text-xs">
                            {listing.guide?.name?.charAt(0) || "G"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{listing.guide?.name || "Unknown"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">
                      ${Number(listing.price || 0).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={listing.status === "ACTIVE" ? "default" : "destructive"}
                        className="text-[11px]"
                      >
                        {listing.status || "ACTIVE"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <ListingManagementActions listing={listing} />
                    </TableCell>
                  </TableRow>
                )
              )
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-36 text-center">
                  <Map className="mx-auto h-8 w-8 text-muted-foreground/40" />
                  <p className="mt-2 text-sm font-medium text-foreground">
                    No listings found
                  </p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
