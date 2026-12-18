import { ShieldCheck, Lock, FileText, Award } from "lucide-react";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Verified Reviews Only",
    description:
      "Only travelers with completed bookings can publish ratings and reviews.",
  },
  {
    icon: Lock,
    title: "Server-Verified Stripe Checkout",
    description:
      "Payments are settled via Stripe with webhook verification and instant PDF receipts.",
  },
  {
    icon: Award,
    title: "Guide Verification",
    description:
      "Platform moderators review guide credentials and active listings before publication.",
  },
  {
    icon: FileText,
    title: "Clear Cancellation Rules",
    description:
      "Every reservation tracks capacity, status, and payment state transparently.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Trust & Safety
          </p>
          <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
            Built for reliable travel bookings
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <item.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-base font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
