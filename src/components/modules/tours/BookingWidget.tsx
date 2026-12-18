"use client";
import { useEffect, useState } from "react";
import { Calendar, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { toast } from "sonner";
import { createSingleBooking } from "@/actions/booking";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

interface BookingWidgetProps {
  listing: {
    id: string;
    price: number;
    duration?: number | string;
    maxGroupSize?: number;
    guide: { id: string };
    location?: string;
    meetingPoint?: string;
    title?: string;
  };
}

export default function BookingWidget({ listing }: BookingWidgetProps) {
  const [date, setDate] = useState<Date | undefined>();
  const [groupSize, setGroupSize] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [availability, setAvailability] = useState<{
    available: number;
    maxGroupSize: number;
  } | null>(null);

  const router = useRouter();
  const { user } = useUser();

  useEffect(() => {
    const fetchAvailability = async () => {
      if (!date) {
        setAvailability(null);
        return;
      }
      try {
        const baseUrl = `${process.env.NEXT_PUBLIC_BASE_API_URL}/api/v1`;
        const res = await fetch(
          `${baseUrl}/bookings/slots/${listing.id}?date=${date.toISOString()}`
        );
        if (res.ok) {
          const json = await res.json();
          if (json.data) {
            setAvailability(json.data);
            if (json.data.available > 0 && json.data.available < groupSize) {
              setGroupSize(json.data.available);
            }
          }
        }
      } catch {
        setAvailability(null);
      }
    };
    fetchAvailability();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, listing.id]);

  const maxCap = listing.maxGroupSize || 10;
  const totalPrice = listing.price * groupSize;
  const tourDuration = listing.duration || "Flexible";
  const maxBookable = availability ? availability.available : maxCap;

  const handleBookNow = async () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }
    if (!user) {
      toast.error("You must be logged in to book.");
      router.push("/login?redirect=/tours/" + listing.id);
      return;
    }

    setIsLoading(true);
    try {
      const bookingDate = new Date(date);
      bookingDate.setHours(12, 0, 0, 0);

      const bookingResult = await createSingleBooking({
        listingId: listing.id,
        date: bookingDate.toISOString(),
        groupSize,
      });

      if (bookingResult?.requiresAuth) {
        toast.error(bookingResult.message || "You must be logged in to book.");
        router.push("/login?redirect=/tours/" + listing.id);
        return;
      }

      if (!bookingResult.success) {
        toast.error(bookingResult.message || "Booking failed");
        return;
      }

      toast.success("Booking request sent successfully!");
      router.push("/dashboard/tourist/bookings");
    } catch {
      toast.error("An error occurred during booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="sticky top-24 border border-border shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold text-primary">
              ${listing.price}
            </span>
            <span className="text-sm text-muted-foreground">per person</span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{tourDuration}</span>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label className="font-semibold">Select Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                  {date ? (
                    format(date, "PPP")
                  ) : (
                    <span className="text-muted-foreground">Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2 font-semibold">
              <Users className="h-4 w-4" />
              Group Size
            </Label>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
                disabled={groupSize <= 1}
              >
                -
              </Button>
              <Input
                type="number"
                min={1}
                max={Math.max(1, maxBookable)}
                value={groupSize}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (!isNaN(value) && value >= 1 && value <= maxBookable) {
                    setGroupSize(value);
                  }
                }}
                className="w-20 text-center font-mono font-semibold"
              />
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() =>
                  setGroupSize(Math.min(maxBookable, groupSize + 1))
                }
                disabled={groupSize >= maxBookable}
              >
                +
              </Button>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Max group: {maxCap}</span>
              {availability && (
                <span
                  className={`font-medium ${
                    availability.available === 0
                      ? "text-destructive"
                      : "text-primary"
                  }`}
                >
                  {availability.available > 0
                    ? `${availability.available} spots left`
                    : "Fully Booked"}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                ${listing.price} × {groupSize}{" "}
                {groupSize === 1 ? "guest" : "guests"}
              </span>
              <span className="font-mono font-medium">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-bold">
              <span>Total</span>
              <span className="font-mono text-primary">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleBookNow}
            disabled={
              !date ||
              isLoading ||
              (availability ? availability.available === 0 : false)
            }
            className="h-11 w-full text-base font-semibold"
          >
            {isLoading
              ? "Sending Request..."
              : availability && availability.available === 0
              ? "Fully Booked"
              : "Request Booking"}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            You will complete Stripe payment after guide confirmation.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
