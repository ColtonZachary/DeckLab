import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "Custom Pergolas",
  description:
    "Attached and freestanding pergolas built to complement your deck, patio, or backyard.",
};

const features = [
  {
    title: "Shade & comfort",
    description:
      "Open rafter pergolas, fabric canopies, or adjustable louvers — choose the shade level you want.",
  },
  {
    title: "Attached or freestanding",
    description: "Tie into the roofline or anchor independently over an existing deck or patio.",
  },
  {
    title: "Finish options",
    description: "Cedar, pressure-treated, or painted aluminum accents to match your home.",
  },
];

export default function PergolasPage() {
  return (
    <>
      <Hero
        eyebrow="Pergolas & shade structures"
        title="Define your outdoor room with a custom pergola"
        description="From classic timber pergolas attached to the house to modern shade systems over your deck, DeckLab builds structures that look intentional and stand up to weather."
        primaryCta={{ label: "Get a pergola estimate", href: "/quote" }}
        secondaryCta={{ label: "See house decks", href: "/decks" }}
      />

      <FeatureGrid
        title="Pergolas that pair with your deck"
        subtitle="Many clients add a pergola during a deck build — or upgrade an existing patio later."
        features={features}
      />

      <section className="bg-wood-100/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-2xl border border-wood-200 bg-white p-8 sm:p-12">
            <h2 className="font-display text-2xl font-semibold text-wood-950 sm:text-3xl">
              Popular pergola configurations
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                "Attached to the home over a patio or deck",
                "Freestanding over an existing concrete pad",
                "Integrated with a new house-attached deck build",
                "Covered outdoor kitchen or dining zones",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-wood-800">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-forest-700" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ballpark your pergola investment"
        description="Tell us about size, materials, and add-ons — we will show a range and follow up with a site-specific quote."
      />
    </>
  );
}
