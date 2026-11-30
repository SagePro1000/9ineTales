import { AudienceLink } from "./waitlist-context";
import { buttonClass, textActionClass, wrapClass } from "@/components/ui-classes";

export function HeroSection({
  collectionEnabled = false,
}: {
  collectionEnabled?: boolean;
}) {
  return (
    <section
      className={`${wrapClass} grid grid-cols-1 items-center gap-10 pt-8 pb-10.5 min-[601px]:grid-cols-2 min-[601px]:gap-7.5 min-[601px]:pt-7 min-[601px]:pb-12.5 min-[821px]:grid-cols-[1.15fr_1fr] min-[821px]:gap-11.25 min-[821px]:pt-9.5 min-[821px]:pb-19.5 min-[1151px]:gap-17.5 print:py-6.25`}
      aria-labelledby="hero-title"
    >
      <div className="min-w-0">
        <h1
          id="hero-title"
          className="mb-6 font-display text-[clamp(3.4rem,14.3vw,5.8rem)] font-extrabold leading-[1.02] tracking-[0.02em] whitespace-normal min-[601px]:mb-7.5 min-[601px]:text-[6.7vw] min-[1151px]:text-[clamp(4rem,7.2vw,7rem)] print:text-[4rem]"
        >
          OUR STORIES.
          <br />
          <span className="text-secondary">NEW WORLDS.</span>
        </h1>
        <p className="max-w-100 text-lg leading-normal min-[601px]:max-w-112.5 min-[1151px]:text-xl">
          A new home for original comics and serial novels by African creators. 
          Made for the stories you can’t put down.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-5 min-[601px]:mt-8 min-[601px]:gap-2 min-[821px]:gap-5.5 min-[1151px]:gap-7 print:hidden">
          <AudienceLink className={buttonClass} role="creator">
            Join as a creator
            <svg
              className="shrink-0"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                d="M5 15L15 5M5 5H15V15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </AudienceLink>
          <AudienceLink
            className={`${textActionClass} min-h-11`}
            role="reader"
          >
            Join as a reader
            <svg
              className="shrink-0"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                d="M4 10H16M11 5L16 10L11 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </AudienceLink>
        </div>
      </div>

      <figure className="relative m-0 min-w-0 pr-2.5 pl-0.75 min-[601px]:pr-2.25 min-[601px]:pl-0">
        <div className="relative h-auto rotate-1 overflow-hidden border-[3px] border-border bg-primary shadow-[10px_10px_0_var(--orange)] min-[601px]:rotate-2">
          <img
            className="block h-auto w-full max-w-full object-contain object-[center_47%]"
            src="/assets/hero-comic-splash.jpeg"
            width="736"
            height="920"
            alt="Comic splash illustration of four young Black characters, with glowing symbols and swirling white energy."
            fetchPriority="high"
          />
          <div className="static flex flex-col gap-1 bg-text px-3.5 py-3 text-background min-[601px]:px-4.5 min-[601px]:py-4">
            <span className="text-sm font-bold tracking-[0.075em]">
              IMAGINATION, ILLUSTRATED.
            </span>
            <span className="text-xs min-[601px]:text-[0.8125rem]">
              Reference artwork. Not a confirmed 9inetales title.
            </span>
          </div>
        </div>
        <figcaption className="mt-5 text-right text-[0.8125rem] text-muted min-[601px]:mt-6.25 min-[601px]:text-sm">
          Artwork: @mohammedawwall.
        </figcaption>
      </figure>
    </section>
  );
}