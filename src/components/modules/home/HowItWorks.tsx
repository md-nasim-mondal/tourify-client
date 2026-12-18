import { Search, CalendarCheck, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover authentic routes",
    description:
      "Search by city, language, price, or theme and inspect real guide credentials and traveler reviews.",
  },
  {
    icon: CalendarCheck,
    title: "Book with live capacity",
    description:
      "Check available group spots for your exact date, request your slot, and pay securely via Stripe.",
  },
  {
    icon: Star,
    title: "Experience & review",
    description:
      "Meet your guide at the confirmed meeting point, download your receipt, and leave a verified review.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20 border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            How It Works
          </p>
          <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
            From discovery to local immersion
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-xl border border-border bg-background p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
