"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Star,
  Users,
  Clock,
  Globe,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

interface TourDetailsProps {
  listing: {
    id: string;
    title?: string;
    description?: string;
    location?: string;
    price?: number;
    images?: string[];
    duration?: string | number;
    maxGroupSize?: number;
    category?: string;
    languages?: string[];
    meetingPoint?: string;
    latitude?: number | null;
    longitude?: number | null;
    averageRating?: number;
    totalReviews?: number;
    guide?: {
      id?: string;
      name?: string;
      email?: string;
      photo?: string | null;
      bio?: string | null;
      contactNo?: string | null;
      languagesSpoken?: string[];
      expertise?: string[];
      _count?: {
        listings?: number;
        reviews?: number;
      };
    };
  };
}

export default function TourDetails({ listing }: TourDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(
    listing?.images?.[0] ||
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1000&auto=format&fit=crop",
  );

  return (
    <div className="space-y-6">
      {/* Interactive Image Gallery */}
      <div className="space-y-4">
        <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden rounded-2xl border border-border/50 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full"
            >
              <Image
                src={selectedImage}
                alt={listing?.title || "Tour Image"}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {listing?.images && listing?.images?.length > 1 && (
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {listing?.images?.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  selectedImage === image
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tour Info */}
      <Card>
        <CardContent className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              {listing?.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="font-bold">
                    {listing?.averageRating?.toFixed(1)}
                  </span>
                  <span className="text-gray-500">
                    ({listing?.totalReviews} reviews)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-gray-400" />
                <span>{listing?.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <span>{listing?.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-gray-400" />
                <span>Max {listing?.maxGroupSize} people</span>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6 rounded-lg bg-primary/5 p-4">
            <div className="text-3xl font-bold text-primary">
              ${listing?.price}
            </div>
            <p className="text-gray-600">per person</p>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="mb-3 text-xl font-bold text-gray-900">
              About this tour
            </h2>
            <div className="prose max-w-none text-gray-600">
              {listing?.description?.split("\n")?.map((para, idx) => (
                <p key={idx} className="mb-3">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Languages */}
          {listing?.languages && listing?.languages?.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {listing?.languages?.map((lang) => (
                  <span
                    key={lang}
                    className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800"
                  >
                    <Globe className="h-3 w-3" />
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Meeting Point */}
          {listing?.meetingPoint && (
            <div className="mb-6">
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                Meeting Point
              </h3>
              <p className="text-gray-600">{listing?.meetingPoint}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Map View */}
      {(listing?.meetingPoint || listing?.location) && (
        <Card>
          <CardContent className="p-0">
            <div className="h-96 w-full overflow-hidden rounded-xl">
              <iframe
                title="Tour Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  listing?.meetingPoint || listing?.location || "",
                )}&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Guide Info */}
      <Card>
        <CardContent className="p-6">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            About your guide
          </h2>
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full">
              <Image
                src={listing?.guide?.photo || "/placeholder-avatar.jpg"}
                alt={listing?.guide?.name || ""}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/guides/${listing?.guide?.id}`}
                  className="text-lg font-bold text-gray-900 hover:text-primary hover:underline"
                >
                  {listing?.guide?.name}
                </Link>
                <Link
                  href={`/guides/${listing?.guide?.id}`}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  View Guide Profile →
                </Link>
              </div>
              {/* Guide Verification Badge */}
              <div className="mt-2 flex flex-wrap gap-2">
                {(listing?.guide as { guideVerificationStatus?: string })
                  ?.guideVerificationStatus === "VERIFIED" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Guide
                  </span>
                )}
                {(listing?.averageRating as number) >= 4.5 &&
                  (listing?.totalReviews as number) >= 3 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Top Rated
                    </span>
                  )}
              </div>
              <p className="mt-1 text-gray-600">{listing?.guide?.bio}</p>

              <div className="mt-4">
                <h4 className="font-semibold text-gray-900">Expertise</h4>
                {listing?.guide?.expertise &&
                listing?.guide?.expertise?.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {listing?.guide?.expertise?.map((exp) => (
                      <span
                        key={exp}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-gray-500">
                    No expertise listed
                  </p>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="text-lg font-bold">
                    {listing?.guide?._count?.listings ?? 0}
                  </div>
                  <div className="text-sm text-gray-600">Tours hosted</div>
                </div>
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="text-lg font-bold">
                    {listing?.guide?._count?.reviews ?? 0}
                  </div>
                  <div className="text-sm text-gray-600">Total reviews</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Reviews rendered in parent page */}
    </div>
  );
}
