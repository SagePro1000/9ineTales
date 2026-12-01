import Link from "next/link";
import {
  eyebrowClass,
  sectionSpaceClass,
  textActionClass,
  wrapClass,
} from "@/components/ui-classes";

export function CreatorSection() {
  return (
    <section
      className="bg-text text-background print:bg-white print:text-text"
      id="creators"
      aria-labelledby="creator-title"
    >
      <div className={`${wrapClass} ${sectionSpaceClass}`}>
        <div className="mb-8 min-[821px]:mb-12 print:hidden">
          <Link
            className={`${textActionClass} text-background hover:text-primary`}
            href="/"
            scroll={false}
          >
            ← Back to home
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-9 min-[601px]:grid-cols-[1.05fr_1fr] min-[601px]:gap-10 min-[821px]:gap-15 min-[1151px]:gap-27.5">
          <div className="min-w-0">
            <h1
              id="creator-title"
              className="font-display text-[3.4rem] font-extrabold leading-[1.05] tracking-[0.02em] text-primary min-[601px]:text-[clamp(3rem,5vw,4.9rem)] print:text-text"
            >
              You build the world.
              <br />
              Let’s help it find
              <br />
              its readers.
            </h1>
            <p className="mt-7 max-w-108.75 text-lg text-[#d7cfc9] print:text-text">
              You bring the characters, the craft, and the imagination. We’re
              building a place where independent comic artists and writers can
              publish and grow an audience.
            </p>
          </div>
          <div className="min-w-0 self-center">
            <article className="border-b border-[#5f514a] pt-0 pb-5.5 min-[601px]:pb-6">
              <h2 className="text-[1.3rem] font-semibold leading-tight text-primary min-[601px]:text-[1.4rem] print:text-text">
                Your work, thoughtfully presented.
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-[1.0625rem] text-[#d7cfc9] print:text-text">
                Publish in a space designed for serial storytelling. We review
                every submission for rights, quality, and reader fit so your
                series gets the showcase it deserves.
              </p>
            </article>
            <article className="border-b border-[#5f514a] py-5.5 min-[601px]:py-6">
              <h2 className="text-[1.3rem] font-semibold leading-tight text-primary min-[601px]:text-[1.4rem] print:text-text">
                A clear approach to earnings.
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-[1.0625rem] text-[#d7cfc9] print:text-text">
                Earn from the audience you build. We’re designing a transparent
                revenue-sharing model—and we’ll share full rates, eligibility,
                and payout terms before you ever monetize.
              </p>
            </article>
            <article className="border-b border-[#5f514a] py-5.5 min-[601px]:py-6">
              <h2 className="text-[1.3rem] font-semibold leading-tight text-primary min-[601px]:text-[1.4rem] print:text-text">
                Know the terms before you commit.
              </h2>
              <p className="mt-2.5 max-w-[65ch] text-[1.0625rem] text-[#d7cfc9] print:text-text">
                Keep full control of your IP. Joining this waitlist doesn’t
                submit your work, transfer any rights, or lock you in—you’ll
                review full creator terms before onboarding begins.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}