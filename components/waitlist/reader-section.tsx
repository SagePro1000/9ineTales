import Link from "next/link";
import {
  eyebrowClass,
  h2Class,
  sectionSpaceClass,
  textActionClass,
  wrapClass,
} from "@/components/ui-classes";

export function ReaderSection() {
  return (
    <section id="readers" aria-labelledby="reader-title">
      <div className={`${wrapClass} ${sectionSpaceClass}`}>
        <div className="mb-8 min-[821px]:mb-12 print:hidden">
          <Link
            className={`${textActionClass} text-text hover:text-secondary`}
            href="/"
            scroll={false}
          >
            ← Back to home
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-9 min-[601px]:grid-cols-[1fr_1.1fr] min-[601px]:gap-10 min-[821px]:gap-15 min-[1151px]:gap-27.5">
          <div className="min-w-0">
            <h1 id="reader-title" className={`${h2Class} text-secondary`}>
              Your next obsession
              <br />
              could start here.
            </h1>
            <p className="mt-6 max-w-100 text-muted min-[601px]:max-w-87.5">
              Discover new voices, follow characters you care about, and come back
              for the next chapter.
            </p>
          </div>
          <div className="min-w-0">
            <article className="flex items-start gap-5 border-b border-line pt-0 pb-6 min-[601px]:gap-6">
              <span className="shrink-0 font-display text-[1.2rem] font-bold leading-normal text-secondary">
                01
              </span>
              <div>
                <h2 className="text-[1.45rem] font-semibold leading-tight text-secondary">
                  Stories closer to home.
                </h2>
                <p className="mt-2.25 max-w-[65ch] text-[1.0625rem] text-muted">
                  Original comics and serial novels rooted in African imagination,
                  featuring fresh voices and worlds that feel familiar yet brand
                  new.
                </p>
              </div>
            </article>
            <article className="flex items-start gap-5 border-b border-line py-6 min-[601px]:gap-6">
              <span className="shrink-0 font-display text-[1.2rem] font-bold leading-normal text-secondary">
                02
              </span>
              <div>
                <h2 className="text-[1.45rem] font-semibold leading-tight text-secondary">
                  A chapter at a time.
                </h2>
                <p className="mt-2.25 max-w-[65ch] text-[1.0625rem] text-muted">
                  Jump into a series, get hooked on the characters, and get
                  notified the moment new chapters drop.
                </p>
              </div>
            </article>
            <article className="flex items-start gap-5 border-b border-line py-6 min-[601px]:gap-6">
              <span className="shrink-0 font-display text-[1.2rem] font-bold leading-normal text-secondary">
                03
              </span>
              <div>
                <h2 className="text-[1.45rem] font-semibold leading-tight text-secondary">
                  Built around your connection.
                </h2>
                <p className="mt-2.25 max-w-[65ch] text-[1.0625rem] text-muted">
                  Enjoy smooth, lightweight mobile reading with smaller downloads
                  and offline chapter saves—so a weak signal never interrupts a
                  cliffhanger.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}