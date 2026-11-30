import type { Metadata } from "next";
import { ReaderSection } from "@/components/waitlist/reader-section";
import { WaitlistSection } from "@/components/waitlist/waitlist-section";
import { SiteFooter, SkipLink } from "@/components/site-shell";
import { getWaitlistConfig } from "@/lib/waitlist/config";

export const metadata: Metadata = {
  title: "For Readers — 9inetales",
  description:
    "Discover new voices, follow characters you care about, and join the 9inetales reader waitlist.",
};

export default function ReaderPage() {
  const collectionEnabled = getWaitlistConfig() !== null;
  return (
    <>
      <SkipLink />
      <main id="main">
        <ReaderSection />
        <WaitlistSection
          role="reader"
          collectionEnabled={collectionEnabled}
        />
      </main>
      <SiteFooter />
    </>
  );
}