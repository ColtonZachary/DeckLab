"use client";

import { useState } from "react";
import {
  calculatePriceRange,
  formatCurrency,
  type Features,
  type Material,
  type ProjectType,
  type QuoteAnswers,
  type SizeRange,
  type Timeline,
} from "@/lib/quote";
import { Button } from "@/components/ui/Button";

const STEPS = ["Project", "Size & material", "Add-ons", "Timeline", "Contact", "Your estimate"];

const initialAnswers: Partial<QuoteAnswers> = {
  features: [],
};

type Step = 0 | 1 | 2 | 3 | 4 | 5;

export function QuoteForm() {
  const [step, setStep] = useState<Step>(0);
  const [answers, setAnswers] = useState<Partial<QuoteAnswers>>(initialAnswers);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const progress = ((step + 1) / STEPS.length) * 100;

  function update<K extends keyof QuoteAnswers>(key: K, value: QuoteAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function toggleFeature(feature: Features) {
    setAnswers((prev) => {
      const current = prev.features ?? [];
      const next = current.includes(feature)
        ? current.filter((f) => f !== feature)
        : [...current, feature];
      return { ...prev, features: next };
    });
  }

  function canAdvance(): boolean {
    switch (step) {
      case 0:
        return !!answers.projectType;
      case 1:
        return !!answers.size && !!answers.material;
      case 2:
        return true;
      case 3:
        return !!answers.timeline;
      case 4:
        return !!(answers.name?.trim() && answers.email?.trim() && answers.phone?.trim() && answers.zip?.trim());
      default:
        return true;
    }
  }

  async function handleSubmit() {
    if (!isComplete(answers)) return;
    setLoading(true);
    setError(null);

    // Always show the estimate — GitHub Pages has no server/API.
    setSubmitted(true);
    setStep(5);

    const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
    if (!isStatic) {
      const range = calculatePriceRange(answers);
      const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      try {
        await fetch(`${basePath}/api/leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...answers, priceRange: range }),
        });
      } catch {
        // Estimate is already visible; API is optional (local dev only).
      }
    }

    setLoading(false);
  }

  const priceRange =
    isComplete(answers) ? calculatePriceRange(answers) : null;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="flex justify-between text-xs font-medium text-wood-600">
          <span>
            Step {step + 1} of {STEPS.length}
          </span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-wood-200">
          <div
            className="h-full rounded-full bg-forest-700 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-wood-200 bg-white p-6 shadow-lg shadow-wood-900/5 sm:p-10">
        {step === 0 && (
          <StepProject
            value={answers.projectType}
            onChange={(v) => update("projectType", v)}
          />
        )}
        {step === 1 && (
          <StepSizeMaterial
            size={answers.size}
            material={answers.material}
            onSize={(v) => update("size", v)}
            onMaterial={(v) => update("material", v)}
          />
        )}
        {step === 2 && (
          <StepFeatures selected={answers.features ?? []} onToggle={toggleFeature} />
        )}
        {step === 3 && (
          <StepTimeline value={answers.timeline} onChange={(v) => update("timeline", v)} />
        )}
        {step === 4 && (
          <StepContact
            answers={answers}
            onChange={update}
            notes={answers.notes}
            onNotes={(v) => update("notes", v)}
          />
        )}
        {step === 5 && priceRange && (
          <StepResult
            range={priceRange}
            submitted={submitted}
            onRestart={() => {
              setAnswers(initialAnswers);
              setStep(0);
              setSubmitted(false);
            }}
          />
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
            {error}
          </p>
        )}

        {step < 5 && (
          <div className="mt-8 flex justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1) as Step)}
              disabled={step === 0}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-wood-700 disabled:opacity-40 hover:text-forest-800"
            >
              Back
            </button>
            {step === 4 ? (
              <Button
                type="button"
                variant="primary"
                disabled={!canAdvance() || loading}
                onClick={handleSubmit}
                className={loading ? "opacity-70" : ""}
              >
                {loading ? "Sending…" : "See my estimate"}
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                disabled={!canAdvance()}
                onClick={() => setStep((s) => Math.min(5, s + 1) as Step)}
              >
                Continue
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function isComplete(a: Partial<QuoteAnswers>): a is QuoteAnswers {
  return !!(
    a.projectType &&
    a.size &&
    a.material &&
    a.timeline &&
    a.name?.trim() &&
    a.email?.trim() &&
    a.phone?.trim() &&
    a.zip?.trim() &&
    Array.isArray(a.features)
  );
}

function OptionCard({
  selected,
  onClick,
  title,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border-2 p-4 text-left transition ${
        selected
          ? "border-forest-700 bg-forest-700/5 ring-1 ring-forest-700"
          : "border-wood-200 hover:border-wood-400"
      }`}
    >
      <span className="font-semibold text-wood-950">{title}</span>
      <span className="mt-1 block text-sm text-wood-600">{description}</span>
    </button>
  );
}

function StepProject({
  value,
  onChange,
}: {
  value?: ProjectType;
  onChange: (v: ProjectType) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-wood-950">What are you building?</h2>
      <p className="mt-2 text-wood-600">Choose the project that best matches your plans.</p>
      <div className="mt-6 space-y-3">
        <OptionCard
          selected={value === "house-deck"}
          onClick={() => onChange("house-deck")}
          title="House-attached deck"
          description="A deck connected to your home — perfect for dining and entertaining."
        />
        <OptionCard
          selected={value === "pergola"}
          onClick={() => onChange("pergola")}
          title="Pergola"
          description="Freestanding or attached shade structure over a patio or deck."
        />
        <OptionCard
          selected={value === "both"}
          onClick={() => onChange("both")}
          title="Deck + pergola"
          description="A complete outdoor living package with deck and overhead shade."
        />
      </div>
    </div>
  );
}

function StepSizeMaterial({
  size,
  material,
  onSize,
  onMaterial,
}: {
  size?: SizeRange;
  material?: Material;
  onSize: (v: SizeRange) => void;
  onMaterial: (v: Material) => void;
}) {
  const sizes: { value: SizeRange; label: string; hint: string }[] = [
    { value: "small", label: "Small", hint: "Up to ~150 sq ft" },
    { value: "medium", label: "Medium", hint: "~150–300 sq ft" },
    { value: "large", label: "Large", hint: "~300–500 sq ft" },
    { value: "xl", label: "Extra large", hint: "500+ sq ft" },
  ];
  const materials: { value: Material; label: string }[] = [
    { value: "pressure-treated", label: "Pressure-treated pine" },
    { value: "cedar", label: "Cedar" },
    { value: "composite", label: "Composite decking" },
    { value: "premium-composite", label: "Premium composite / PVC" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-wood-950">Size & materials</h2>
      <p className="mt-2 text-wood-600">Rough estimates help us give you a realistic range.</p>
      <p className="mt-6 text-sm font-semibold text-wood-800">Approximate size</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {sizes.map((s) => (
          <OptionCard
            key={s.value}
            selected={size === s.value}
            onClick={() => onSize(s.value)}
            title={s.label}
            description={s.hint}
          />
        ))}
      </div>
      <p className="mt-8 text-sm font-semibold text-wood-800">Preferred material</p>
      <div className="mt-3 space-y-3">
        {materials.map((m) => (
          <OptionCard
            key={m.value}
            selected={material === m.value}
            onClick={() => onMaterial(m.value)}
            title={m.label}
            description=""
          />
        ))}
      </div>
    </div>
  );
}

function StepFeatures({
  selected,
  onToggle,
}: {
  selected: Features[];
  onToggle: (f: Features) => void;
}) {
  const options: { value: Features; label: string }[] = [
    { value: "railing", label: "Custom railing" },
    { value: "stairs", label: "Stairs to yard / grade" },
    { value: "lighting", label: "Integrated lighting" },
    { value: "shade", label: "Shade sails or louvers" },
    { value: "built-in-seating", label: "Built-in bench seating" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-wood-950">Add-ons</h2>
      <p className="mt-2 text-wood-600">Select any extras — skip if none apply.</p>
      <div className="mt-6 space-y-3">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 ${
              selected.includes(opt.value)
                ? "border-forest-700 bg-forest-700/5"
                : "border-wood-200"
            }`}
          >
            <input
              type="checkbox"
              checked={selected.includes(opt.value)}
              onChange={() => onToggle(opt.value)}
              className="h-4 w-4 rounded border-wood-400 text-forest-700 focus:ring-forest-700"
            />
            <span className="font-medium text-wood-900">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function StepTimeline({
  value,
  onChange,
}: {
  value?: Timeline;
  onChange: (v: Timeline) => void;
}) {
  const options: { value: Timeline; label: string; description: string }[] = [
    { value: "asap", label: "As soon as possible", description: "Ready to start within weeks" },
    { value: "1-3months", label: "1–3 months", description: "Planning and permits in progress" },
    { value: "3-6months", label: "3–6 months", description: "Early design phase" },
    { value: "flexible", label: "Flexible", description: "Exploring options and budget" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-wood-950">When do you want to build?</h2>
      <p className="mt-2 text-wood-600">Timeline helps us prioritize your consultation.</p>
      <div className="mt-6 space-y-3">
        {options.map((opt) => (
          <OptionCard
            key={opt.value}
            selected={value === opt.value}
            onClick={() => onChange(opt.value)}
            title={opt.label}
            description={opt.description}
          />
        ))}
      </div>
    </div>
  );
}

function StepContact({
  answers,
  onChange,
  notes,
  onNotes,
}: {
  answers: Partial<QuoteAnswers>;
  onChange: <K extends keyof QuoteAnswers>(key: K, value: QuoteAnswers[K]) => void;
  notes?: string;
  onNotes: (v: string) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-wood-950">Almost done</h2>
      <p className="mt-2 text-wood-600">We will send your estimate range and follow up within one business day.</p>
      <div className="mt-6 space-y-4">
        <Field label="Full name" required>
          <input
            type="text"
            value={answers.name ?? ""}
            onChange={(e) => onChange("name", e.target.value)}
            className={inputClass}
            autoComplete="name"
          />
        </Field>
        <Field label="Email" required>
          <input
            type="email"
            value={answers.email ?? ""}
            onChange={(e) => onChange("email", e.target.value)}
            className={inputClass}
            autoComplete="email"
          />
        </Field>
        <Field label="Phone" required>
          <input
            type="tel"
            value={answers.phone ?? ""}
            onChange={(e) => onChange("phone", e.target.value)}
            className={inputClass}
            autoComplete="tel"
          />
        </Field>
        <Field label="ZIP code" required>
          <input
            type="text"
            value={answers.zip ?? ""}
            onChange={(e) => onChange("zip", e.target.value)}
            className={inputClass}
            autoComplete="postal-code"
            maxLength={10}
          />
        </Field>
        <Field label="Anything else? (optional)">
          <textarea
            value={notes ?? ""}
            onChange={(e) => onNotes(e.target.value)}
            rows={3}
            className={inputClass}
            placeholder="Lot slope, HOA requirements, inspiration links…"
          />
        </Field>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-wood-800">
        {label}
        {required && <span className="text-forest-700"> *</span>}
      </span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-wood-300 px-4 py-2.5 text-wood-950 placeholder:text-wood-400 focus:border-forest-700 focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-forest-700/30";

function StepResult({
  range,
  submitted,
  onRestart,
}: {
  range: { low: number; high: number };
  submitted: boolean;
  onRestart: () => void;
}) {
  return (
    <div className="text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">
        Your estimated range
      </p>
      <p className="font-display mt-4 text-4xl font-semibold text-wood-950 sm:text-5xl">
        {formatCurrency(range.low)} – {formatCurrency(range.high)}
      </p>
      <p className="mx-auto mt-4 max-w-md text-sm text-wood-600">
        This is a ballpark based on your answers. A DeckLab specialist will confirm scope, site
        conditions, and permits for a firm quote.
      </p>
      {submitted ? (
        <p className="mt-6 rounded-lg bg-forest-700/10 px-4 py-3 text-sm font-medium text-forest-800">
          {process.env.NEXT_PUBLIC_STATIC_EXPORT === "true"
            ? "Save this range for your records — call or email us to schedule a site visit and firm quote."
            : "Thanks — we received your info and will be in touch shortly."}
        </p>
      ) : null}
      <div className="mt-8">
        <button
          type="button"
          onClick={onRestart}
          className="text-sm font-medium text-forest-700 hover:underline"
        >
          Start a new estimate
        </button>
      </div>
    </div>
  );
}
