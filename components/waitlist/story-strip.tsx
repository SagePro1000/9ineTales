"use client";

import { useState } from "react";

const phrases = [
  "Comics",
  "Serial novels",
  "African creators",
  "New voices",
  "Worlds to discover",
  "Endless possibility",
];

export function StoryStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="flex items-center gap-4 border-y-2 border-border bg-primary py-4 pr-5 pl-0 min-[601px]:py-5 print:bg-white print:px-0"
      aria-label="The world of 9inetales"
    >
      <p className="sr-only">{phrases.join(". ")}.</p>
      <div className="group min-w-0 flex-1 overflow-hidden">
        <div
          className={`flex w-max animate-[story-strip-slide_36s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:transform-none print:w-full print:animate-none print:transform-none ${
            paused ? "[animation-play-state:paused]" : ""
          }`}
        >
          {[0, 1].map((copy) => (
            <div
              className={`flex shrink-0 items-center justify-around min-w-screen gap-[clamp(28px,4vw,64px)] px-[clamp(28px,4vw,64px)] font-display text-[clamp(1.2rem,1.4vw+0.4rem,1.6rem)] font-bold uppercase tracking-[0.02em] motion-reduce:w-full motion-reduce:min-w-0 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-3 motion-reduce:px-5 print:w-full print:min-w-0 print:flex-wrap print:justify-center print:gap-x-6 print:gap-y-3 print:px-5 ${
                copy === 1 ? "motion-reduce:hidden print:hidden" : ""
              }`}
              aria-hidden="true"
              key={copy}
            >
              {phrases.map((phrase) => (
                <div
                  className="flex shrink-0 items-center gap-[clamp(28px,4vw,64px)] whitespace-nowrap motion-reduce:shrink motion-reduce:gap-4 motion-reduce:whitespace-normal print:shrink print:gap-4 print:whitespace-normal"
                  key={phrase}
                >
                  <span>{phrase}</span>
                  <span className="font-body text-[1.2rem] min-[601px]:text-[1.6rem]">
                    ✳
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-border bg-primary p-0 text-text hover:bg-background focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px] motion-reduce:hidden print:hidden"
        aria-label={paused ? "Resume story strip" : "Pause story strip"}
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          {paused ? (
            <path d="M4 2L13 8L4 14Z" fill="currentColor" />
          ) : (
            <path d="M4 2V14M12 2V14" stroke="currentColor" strokeWidth="3" />
          )}
        </svg>
      </button>
    </section>
  );
}