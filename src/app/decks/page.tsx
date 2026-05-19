import type { Metadata } from "next";
import { CTABanner } from "@/components/CTABanner";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "House-Attached Decks",
  description:
    "Custom decks built flush to your home with proper flashing, structural ties, and premium decking materials.",
};

const features = [
  {
    title: "Structural integration",
    description:
      "Ledger attachment, joist hangers, and waterproof flashing protect your home for decades.",
  },
  {
    title: "Custom layouts",
    description:
      "Single-level entertaining decks, multi-tier designs, and transitions to patios or yards.",
  },
  {
    title: "Code & permits",
    description: "We pull permits, coordinate inspections, and build to local residential codes.",
  },
];

export default function DecksPage() {
  return (
    <>
      <Hero
        eyebrow="House-attached decks"
        title="Decks that feel like an extension of your home"
        description="DeckLab designs and builds decks connected to your house — engineered for drainage, durability, and the way you actually live outdoors."
        primaryCta={{ label: "Estimate your deck", href: "/quote" }}
        secondaryCta={{ label: "View pergolas", href: "/pergolas" }}
      />

      <FeatureGrid
        title="Built for Michigan homes — and yours"
        subtitle="Replace region copy with your service area. Every project starts with a site visit and structural assessment."
        features={features}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-wood-950">Our deck process</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "Consult", text: "Walk the site, discuss layout, materials, and budget." },
              { step: "02", title: "Design", text: "3D-ready plans with railing, stairs, and finish selections." },
              { step: "03", title: "Build", text: "Footings, framing, decking, and punch-list quality checks." },
              { step: "04", title: "Enjoy", text: "Final walkthrough and care guide for your new deck." },
            ].map((item) => (
              <li key={item.step} className="relative">
                <span className="font-display text-5xl font-bold text-wood-200">{item.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-wood-950">{item.title}</h3>
                <p className="mt-2 text-sm text-wood-600">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner
        title="How much will your deck cost?"
        description="Use our guided estimator — project type, size, materials, and add-ons — to see a realistic range in under two minutes."
      />
    </>
  );
}
