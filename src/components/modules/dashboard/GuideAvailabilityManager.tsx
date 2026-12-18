"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import { createAvailabilityBlock, deleteAvailabilityBlock } from "@/actions/availability";

export interface AvailabilitySlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export default function GuideAvailabilityManager({
  initialSlots,
}: {
  initialSlots: AvailabilitySlot[];
}) {
  const [date, setDate] = useState("");
  const [isAvailable, setIsAvailable] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      toast.error("Please select a date.");
      return;
    }
    setLoading(true);
    const isoDate = new Date(`${date}T00:00:00.000Z`).toISOString();
    const startTime = new Date(`${date}T09:00:00.000Z`).toISOString();
    const endTime = new Date(`${date}T17:00:00.000Z`).toISOString();

    const res = await createAvailabilityBlock({
      date: isoDate,
      startTime,
      endTime,
      isAvailable,
    });
    setLoading(false);

    if (res.success) {
      toast.success(isAvailable ? "Availability slot added." : "Date blocked successfully.");
      setDate("");
    } else {
      toast.error(res.message || "Could not update availability.");
    }
  };

  const handleDelete = async (id: string) => {
    const res = await deleteAvailabilityBlock(id);
    if (res.success) {
      toast.success("Availability entry removed.");
    } else {
      toast.error(res.message || "Failed to remove entry.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-end gap-4"
      >
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="availability-date">
            Select Date
          </label>
          <Input
            id="availability-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-slate-700" htmlFor="availability-mode">
            Status
          </label>
          <select
            id="availability-mode"
            value={isAvailable ? "available" : "blocked"}
            onChange={(e) => setIsAvailable(e.target.value === "available")}
            className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm"
          >
            <option value="blocked">Block Date (Unavailable)</option>
            <option value="available">Open Slot (Available)</option>
          </select>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Schedule"}
        </Button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
        {initialSlots.length === 0 ? (
          <p className="p-6 text-sm text-slate-500 text-center">
            No custom availability overrides yet. All active tours remain bookable by default.
          </p>
        ) : (
          initialSlots.map((slot) => (
            <div key={slot.id} className="flex items-center justify-between p-4 gap-4">
              <div>
                <p className="font-medium text-slate-900">
                  {new Date(slot.date).toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(slot.startTime).toISOString().slice(11, 16)} –{" "}
                  {new Date(slot.endTime).toISOString().slice(11, 16)} UTC
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={slot.isAvailable ? "default" : "destructive"}>
                  {slot.isAvailable ? "Available" : "Blocked"}
                </Badge>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => handleDelete(slot.id)}
                  aria-label="Delete availability entry"
                >
                  <Trash2 className="h-4 w-4 text-slate-500" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
