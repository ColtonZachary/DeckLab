import { Button } from "@/components/ui/Button";

interface CTABannerProps {
  title: string;
  description: string;
}

export function CTABanner({ title, description }: CTABannerProps) {
  return (
    <section className="bg-forest-800 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-wood-100/90">{description}</p>
        <div className="mt-8">
          <Button href="/quote" variant="secondary" className="!bg-white !text-forest-800 hover:!bg-wood-50">
            Start your estimate
          </Button>
        </div>
      </div>
    </section>
  );
}
