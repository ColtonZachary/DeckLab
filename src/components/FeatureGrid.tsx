interface Feature {
  title: string;
  description: string;
}

interface FeatureGridProps {
  title: string;
  subtitle?: string;
  features: Feature[];
}

export function FeatureGrid({ title, subtitle, features }: FeatureGridProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold text-wood-950 sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-wood-700">{subtitle}</p>}
        </div>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-wood-200 bg-white p-8 shadow-sm shadow-wood-900/5"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700/10 font-display text-sm font-semibold text-forest-800"
                aria-hidden
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-wood-950">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-wood-700">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
