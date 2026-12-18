"use client";

import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), {
  ssr: false,
});

const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapListing {
  id: string;
  title: string;
  location: string;
  price: number;
  latitude?: number | null;
  longitude?: number | null;
}

const emptySubscribe = () => () => {};

export default function TourMap({ listings }: { listings: MapListing[] }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const mappableListings = listings.filter(
    (l) =>
      typeof l.latitude === "number" &&
      typeof l.longitude === "number" &&
      Number.isFinite(l.latitude) &&
      Number.isFinite(l.longitude)
  );

  if (!mounted) {
    return (
      <div className="h-[420px] w-full rounded-xl bg-muted animate-pulse" />
    );
  }

  if (mappableListings.length === 0) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center rounded-xl border border-dashed border-border bg-card p-6 text-center text-sm text-muted-foreground">
        No tours in the current filter set have map coordinates configured.
      </div>
    );
  }

  const center: [number, number] = [
    mappableListings[0].latitude!,
    mappableListings[0].longitude!,
  ];

  return (
    <div className="h-[460px] w-full overflow-hidden rounded-xl border border-border">
      <MapContainer
        center={center}
        zoom={3}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {mappableListings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.latitude!, listing.longitude!]}
            icon={icon}
          >
            <Popup>
              <div className="space-y-1">
                <div className="text-sm font-semibold">{listing.title}</div>
                <div className="text-xs text-muted-foreground">
                  {listing.location}
                </div>
                <div className="font-mono text-sm font-bold text-primary">
                  ${listing.price}
                </div>
                <Link
                  href={`/tours/${listing.id}`}
                  className="inline-block text-xs font-medium text-primary underline"
                >
                  View Tour
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
