import Link from "next/link";
import { textActionClass, wrapClass } from "./ui-classes";

type Mode = "waitlist" | "subpage";

export function SkipLink() {
  return (
    <a
      className="fixed top-2 left-2 z-50 translate-y-[-160%] bg-text px-5 py-2.5 text-surface focus:translate-y-0 focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
      href="#main"
    >
      Skip to content
    </a>
  );
}

export function SiteHeader({ mode = "waitlist" }: { mode?: Mode }) {
  return (
    <header
      className={`${wrapClass} flex h-auto min-h-22 flex-wrap items-center justify-between gap-4 py-4 min-[821px]:h-28 min-[821px]:flex-nowrap min-[821px]:gap-6 min-[821px]:py-0`}
    >
      <Link
        className="shrink-0 focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
        href="/"
        aria-label="9inetales home"
      >
        <img
          className="block h-auto w-40 max-w-full min-[821px]:w-49"
          src="/assets/logos/horizontal.svg"
          width={196}
          height={48}
          alt="9inetales"
        />
      </Link>
      {mode === "subpage" ? (
        <Link className={textActionClass} href="/" scroll={false}>
          ← Back to home
        </Link>
      ) : (
        <nav
          className="flex gap-5.5 text-base font-semibold min-[1151px]:gap-8 print:hidden"
          aria-label="Main navigation"
        >
          <Link
            className="hover:text-secondary focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
            href="/reader"
            scroll={false}
          >
            For readers
          </Link>
          <Link
            className="hover:text-secondary focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
            href="/creator"
            scroll={false}
          >
            For creators
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer
      className={`${wrapClass} grid grid-cols-1 items-start justify-between gap-4.5 py-7.5 min-[601px]:grid-cols-[1fr_auto] min-[601px]:items-center min-[601px]:gap-6.25 min-[601px]:py-10`}
    >
      <div className="flex min-w-0 flex-col items-start gap-2.5">
        <Link
          className="min-w-0 shrink-0 focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
          href="/"
          aria-label="9inetales home"
        >
          <img
            className="block h-auto w-40 max-w-full min-[601px]:w-49"
            src="/assets/logos/horizontal.svg"
            width={180}
            height={44}
            alt="9inetales"
          />
        </Link>
        <p className="min-w-0 max-w-[65ch] text-base text-muted">
          Original voices. A world of possibility.
        </p>
        <small className="min-w-0 text-sm text-muted">
          © 2026 9inetales. In development.
        </small>
      </div>

      <div className="flex min-w-0 gap-3.75 text-[0.9375rem] min-[601px]:justify-self-end min-[821px]:gap-6 print:hidden">
        <Link
          className="focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]"
          href="/privacy/"
        >
          Privacy
        </Link>
      </div>
    </footer>
  );
}