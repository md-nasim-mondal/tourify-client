"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Sparkles, MapPin, Users, Calendar, DollarSign, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { envVariables } from "@/lib/env";

interface GroundedTourItem {
  listingId: string;
  title: string;
  location: string;
  pricePerPerson: number;
  estimatedGroupTotal: number;
  duration: string | null;
  category: string | null;
  image: string | null;
  guideName: string;
}

interface ItineraryDay {
  day: number;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
  recommendedTour: GroundedTourItem | null;
}

interface TripPlanResult {
  destination: string;
  days: number;
  travelersCount: number;
  budget: number;
  estimatedTourSpend: number;
  source: "ai" | "deterministic-fallback";
  isAiGenerated: boolean;
  itinerary: ItineraryDay[];
  availableMatchingTours: GroundedTourItem[];
}

const INTEREST_OPTIONS = ["Culture", "Food", "History", "Walking", "Nature", "Adventure", "Photography"];

export default function TripPlannerClient() {
  const [destination, setDestination] = useState("Kyoto");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(600);
  const [travelersCount, setTravelersCount] = useState(2);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["Culture", "Food"]);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<TripPlanResult | null>(null);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${envVariables.BASE_API_URL}/ai/plan-trip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: destination.trim(),
          days: Number(days),
          budget: Number(budget),
          travelersCount: Number(travelersCount),
          interests: selectedInterests,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        toast.error(json.message || "Failed to generate itinerary.");
      } else {
        setPlan(json.data);
        toast.success("Itinerary generated from verified Tourify listings.");
      }
    } catch {
      toast.error("Network error while generating itinerary.");
    } finally {
      setLoading(false);
    }
  };

  const updateDayField = (
    dayNum: number,
    field: "theme" | "morning" | "afternoon" | "evening",
    value: string
  ) => {
    if (!plan) return;
    setPlan({
      ...plan,
      itinerary: plan.itinerary.map((d) =>
        d.day === dayNum ? { ...d, [field]: value } : d
      ),
    });
  };

  const swapDayTour = (dayNum: number, listingId: string) => {
    if (!plan) return;
    const tour =
      listingId === "none"
        ? null
        : plan.availableMatchingTours.find((t) => t.listingId === listingId) || null;
    const updatedItinerary = plan.itinerary.map((d) =>
      d.day === dayNum ? { ...d, recommendedTour: tour } : d
    );
    const recalculatedSpend = updatedItinerary.reduce(
      (sum, d) => sum + (d.recommendedTour ? d.recommendedTour.estimatedGroupTotal : 0),
      0
    );
    setPlan({
      ...plan,
      itinerary: updatedItinerary,
      estimatedTourSpend: recalculatedSpend,
    });
  };

  return (
    <div className="space-y-10">
      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5" htmlFor="planner-dest">
              <MapPin className="h-4 w-4 text-teal-700" /> Destination
            </label>
            <Input
              id="planner-dest"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Kyoto, Lisbon, Paris"
              minLength={2}
              maxLength={100}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5" htmlFor="planner-days">
              <Calendar className="h-4 w-4 text-teal-700" /> Days (1–7)
            </label>
            <Input
              id="planner-days"
              type="number"
              min={1}
              max={7}
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5" htmlFor="planner-budget">
              <DollarSign className="h-4 w-4 text-teal-700" /> Total Budget ($)
            </label>
            <Input
              id="planner-budget"
              type="number"
              min={20}
              max={100000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5" htmlFor="planner-travelers">
              <Users className="h-4 w-4 text-teal-700" /> Travelers
            </label>
            <Input
              id="planner-travelers"
              type="number"
              min={1}
              max={20}
              value={travelersCount}
              onChange={(e) => setTravelersCount(Number(e.target.value))}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">Interests</p>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const active = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? "bg-teal-700 text-white border-teal-700"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Tour suggestions and prices are strictly grounded in live, active Tourify listings—never fabricated.
          </p>
          <Button type="submit" disabled={loading} className="bg-teal-700 hover:bg-teal-800 text-white">
            <Sparkles className="h-4 w-4 mr-2" />
            {loading ? "Building Itinerary..." : "Build Grounded Itinerary"}
          </Button>
        </div>
      </form>

      {plan && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl font-semibold text-slate-900">
                  {plan.days}-Day {plan.destination} Itinerary
                </h2>
                <Badge variant={plan.isAiGenerated ? "default" : "secondary"}>
                  {plan.isAiGenerated ? "AI-Suggested Draft" : "Rule-Based Fallback"}
                </Badge>
              </div>
              <p className="text-sm text-slate-600">
                {plan.travelersCount} traveler{plan.travelersCount > 1 ? "s" : ""} · Budget ${plan.budget} ·{" "}
                Estimated grounded tour spend:{" "}
                <span className="font-semibold text-slate-900">${plan.estimatedTourSpend}</span>
              </p>
            </div>
            <p className="text-xs text-slate-500">
              All fields below are editable. Swap or remove any tour at any time.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {plan.itinerary.map((day) => (
              <div
                key={day.day}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-teal-700 text-white text-sm font-semibold shrink-0">
                      {day.day}
                    </span>
                    <Input
                      value={day.theme}
                      onChange={(e) => updateDayField(day.day, "theme", e.target.value)}
                      className="font-semibold text-slate-900"
                      aria-label={`Day ${day.day} theme`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Morning
                    </label>
                    <textarea
                      rows={3}
                      value={day.morning}
                      onChange={(e) => updateDayField(day.day, "morning", e.target.value)}
                      className="w-full rounded-md border border-slate-200 p-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Afternoon
                    </label>
                    <textarea
                      rows={3}
                      value={day.afternoon}
                      onChange={(e) => updateDayField(day.day, "afternoon", e.target.value)}
                      className="w-full rounded-md border border-slate-200 p-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Evening
                    </label>
                    <textarea
                      rows={3}
                      value={day.evening}
                      onChange={(e) => updateDayField(day.day, "evening", e.target.value)}
                      className="w-full rounded-md border border-slate-200 p-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {day.recommendedTour ? (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[11px] bg-white">
                          Verified Tourify Listing
                        </Badge>
                        <span className="text-xs text-slate-500">
                          Guided by {day.recommendedTour.guideName}
                        </span>
                      </div>
                      <p className="font-semibold text-slate-900">{day.recommendedTour.title}</p>
                      <p className="text-xs text-slate-600">
                        {day.recommendedTour.location} · ${day.recommendedTour.pricePerPerson}/person · Est. group{" "}
                        <span className="font-semibold">${day.recommendedTour.estimatedGroupTotal}</span>
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No tour attached to Day {day.day}. Select a verified listing or keep as free exploration.
                    </p>
                  )}

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    {plan.availableMatchingTours.length > 0 && (
                      <select
                        value={day.recommendedTour?.listingId || "none"}
                        onChange={(e) => swapDayTour(day.day, e.target.value)}
                        className="h-9 rounded-md border border-slate-200 bg-white px-2.5 text-xs"
                        aria-label={`Select tour for day ${day.day}`}
                      >
                        <option value="none">Free exploration (no tour)</option>
                        {plan.availableMatchingTours.map((t) => (
                          <option key={t.listingId} value={t.listingId}>
                            {t.title} (${t.pricePerPerson}/pp)
                          </option>
                        ))}
                      </select>
                    )}

                    {day.recommendedTour && (
                      <>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          onClick={() => swapDayTour(day.day, "none")}
                          aria-label="Remove tour from day"
                        >
                          <Trash2 className="h-4 w-4 text-slate-500" />
                        </Button>
                        <Link
                          href={`/tours/${day.recommendedTour.listingId}`}
                          className="inline-flex items-center gap-1 rounded-md bg-teal-700 px-3 py-2 text-xs font-medium text-white hover:bg-teal-800"
                        >
                          View &amp; Book <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
