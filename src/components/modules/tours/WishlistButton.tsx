"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleWishlistAction } from "@/services/wishlist/wishlist.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function WishlistButton({
  listingId,
  initialSaved = false,
}: {
  listingId: string;
  initialSaved?: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleToggle = async () => {
    setLoading(true);
    try {
      const res = await toggleWishlistAction(listingId);
      if (res?.requiresAuth) {
        toast.error("Please log in to save tours.");
        router.push(`/login?redirect=/tours/${listingId}`);
        return;
      }
      if (res?.success) {
        setSaved(Boolean(res.data?.saved));
        toast.success(res.data?.saved ? "Saved to wishlist" : "Removed from wishlist");
      } else {
        toast.error(res?.message || "Could not update wishlist");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={loading}
      onClick={handleToggle}
      className="gap-2"
    >
      <Heart
        className={`h-4 w-4 ${
          saved ? "fill-red-500 text-red-500" : "text-muted-foreground"
        }`}
      />
      {saved ? "Saved" : "Save Tour"}
    </Button>
  );
}
