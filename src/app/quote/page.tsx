import type { Metadata } from "next";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Answer a few questions and receive an estimated price range for your deck or pergola project.",
};

export default function QuotePage() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl font-semibold text-wood-950 sm:text-5xl">
            Your project estimate
          </h1>
          <p className="mt-4 text-lg text-wood-700">
            Six quick steps. We use your answers to calculate a realistic price range — then a DeckLab
            specialist confirms details on a call.
          </p>
        </div>
        <div className="mt-12">
          <QuoteForm />
        </div>
        <p className="mx-auto mt-8 max-w-xl text-center text-xs text-wood-500">
          Estimates are for planning purposes only. Final pricing depends on site conditions, permits,
          and material availability. DeckLab will never share your information with third parties.
        </p>
      </div>
    </section>
  );
}
