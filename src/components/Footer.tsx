import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-wood-200 bg-wood-100/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <p className="font-display text-xl font-semibold text-forest-800">
              Deck<span className="text-wood-600">Lab</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-wood-700">
              Custom decks attached to your home and pergolas built to last. Licensed, insured, and
              focused on craftsmanship from design through final walkthrough.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wood-500">Services</p>
            <ul className="mt-4 space-y-2 text-sm text-wood-800">
              <li>
                <Link href="/decks" className="hover:text-forest-700">
                  House-attached decks
                </Link>
              </li>
              <li>
                <Link href="/pergolas" className="hover:text-forest-700">
                  Pergolas & shade structures
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-forest-700">
                  Instant price estimate
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wood-500">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-wood-800">
              <li>
                <a href="tel:+15551234567" className="hover:text-forest-700">
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:hello@decklab.com" className="hover:text-forest-700">
                  hello@decklab.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-wood-200 pt-8 text-center text-xs text-wood-500">
          © {new Date().getFullYear()} DeckLab. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
