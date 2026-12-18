import Link from "next/link";
import {
  Utensils,
  Castle,
  Mountain,
  Palette,
  Moon,
  ShoppingBag,
  Trees,
  Camera,
  Landmark,
} from "lucide-react";

const categories = [
  { icon: Utensils, name: "Food", label: "Food & Culinary" },
  { icon: Castle, name: "History", label: "History & Heritage" },
  { icon: Landmark, name: "Cultural", label: "Cultural Walks" },
  { icon: Camera, name: "Photography", label: "Photography" },
  { icon: Palette, name: "Art", label: "Art & Craft" },
  { icon: Mountain, name: "Adventure", label: "Adventure" },
  { icon: Trees, name: "Nature", label: "Nature" },
  { icon: Moon, name: "Nightlife", label: "Nightlife" },
  { icon: ShoppingBag, name: "Shopping", label: "Local Markets" },
];

export default function Categories() {
  return (
    <section className="py-16 md:py-20 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Interests
          </p>
          <h2 className="mt-1 text-3xl font-bold text-foreground md:text-4xl">
            Browse by theme
          </h2>
          <p className="mt-2 text-muted-foreground">
            Filter live tours across our supported experience categories.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/explore?category=${encodeURIComponent(category.name)}`}
              className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <category.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                {category.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
