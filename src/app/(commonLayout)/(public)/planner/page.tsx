import TripPlannerClient from "@/components/modules/planner/TripPlannerClient";

export const metadata = {
  title: "Grounded Trip Planner | Tourify",
  description:
    "Build an editable day-by-day travel itinerary grounded in real, active Tourify experiences and verified guide pricing.",
};

export default function TripPlannerPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
            Intelligent Travel Planning
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Grounded Trip Planner
          </h1>
          <p className="text-slate-600 max-w-2xl">
            Plan your trip by destination, days, group size, and budget. Every tour suggestion is pulled directly from live Tourify listings so prices and guide details remain accurate.
          </p>
        </div>

        <TripPlannerClient />
      </div>
    </main>
  );
}
