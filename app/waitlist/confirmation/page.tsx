import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter, SkipLink } from "@/components/site-shell";
import {
  sectionSpaceClass,
  textActionClass,
  wrapClass,
} from "@/components/ui-classes";

export const metadata: Metadata = {
  title: "Waitlist email confirmation",
  robots: { index: false, follow: false },
};

export default function ConfirmationPage() {
  return (
    <>
      <SkipLink />
      <SiteHeader mode="subpage" />
      <main
        className={`${wrapClass} ${sectionSpaceClass} max-w-190`}
        id="main"
      >
        <h1 className="font-display text-[clamp(3rem,7vw,5rem)] font-extrabold leading-[1.05] tracking-[0.02em] overflow-anywhere">
          Thank you for confirming.
        </h1>
        <p className="mt-7 max-w-[65ch] text-muted">
          Thank you for your interest in 9inetales. We look forward to sharing
          our progress with you.
        </p>
        <p className="mt-4 max-w-[65ch]">
          Confirming your email through the link in your inbox completes your
          signup. You can unsubscribe at any time using the link in each email.
        </p>
        <Link className={`${textActionClass} mt-6`} href="/">
          Return to 9inetales <span aria-hidden="true">→</span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}