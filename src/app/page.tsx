import { CTABanner } from "@/components/CTABanner";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Hero } from "@/components/Hero";

const features = [
  {
    title: "House-connected design",
    description:
      "Every deck is engineered to tie into your home’s structure — ledger boards, flashing, and code-compliant connections included.",
  },
  {
    title: "Pergolas & shade",
    description:
      "Extend your season with pergolas attached to the home or freestanding over patios and existing decks.",
  },
  {
    title: "Licensed & insured",
    description:
      "Permits, inspections, and workmanship warranty — we handle the paperwork so you can enjoy the build.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Outdoor living, built right"
        title="Decks and pergolas crafted for your home"
        description="DeckLab specializes in decks attached to houses and custom pergolas — from first sketch to the final board. Get a ballpark price in minutes, then talk with our team for a firm quote."
        primaryCta={{ label: "Get your price range", href: "/quote" }}
        secondaryCta={{ label: "Explore house decks", href: "/decks" }}
      />

      <section className="border-y border-wood-200 bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-12 px-4 text-center sm:px-6">
          {[
            { stat: "15+", label: "Years experience" },
            { stat: "200+", label: "Projects completed" },
            { stat: "5.0", label: "Average rating" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-display text-3xl font-semibold text-forest-800">{item.stat}</p>
              <p className="mt-1 text-sm text-wood-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <FeatureGrid
        title="Why homeowners choose DeckLab"
        subtitle="We focus on two things done exceptionally well: decks tied to your home and pergolas that complete the space."
        features={features}
      />

      <section className="bg-wood-100/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold text-wood-950 sm:text-4xl">
                Two specialties. One team.
              </h2>
              <p className="mt-4 text-lg text-wood-700">
                Whether you need a new back deck off the kitchen or a pergola over the patio, we design
                and build structures that feel like they were always part of your home.
              </p>
              <ul className="mt-8 space-y-4 text-wood-800">
                <li className="flex gap-3">
                  <span className="text-forest-700">→</span>
                  <span>
                    <strong className="text-wood-950">House decks</strong> — multi-level, wraparound,
                    and seamless indoor-outdoor flow
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-forest-700">→</span>
                  <span>
                    <strong className="text-wood-950">Pergolas</strong> — attached, freestanding, and
                    integrated with existing decks
                  </span>
                </li>
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href="/decks"
                className="group rounded-2xl border border-wood-200 bg-white p-8 shadow-sm transition hover:border-forest-700 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                  Decks
                </p>
                <h3 className="mt-2 text-xl font-semibold text-wood-950 group-hover:text-forest-800">
                  House decks
                </h3>
                <p className="mt-2 text-sm text-wood-600">Learn about our deck builds →</p>
              </a>
              <a
                href="/pergolas"
                className="group rounded-2xl border border-wood-200 bg-white p-8 shadow-sm transition hover:border-forest-700 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                  Shade
                </p>
                <h3 className="mt-2 text-xl font-semibold text-wood-950 group-hover:text-forest-800">
                  Pergolas
                </h3>
                <p className="mt-2 text-sm text-wood-600">Explore pergola options →</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready for your ballpark estimate?"
        description="Answer a few quick questions and see a realistic price range — no commitment required."
      />
    </>
  );
}
