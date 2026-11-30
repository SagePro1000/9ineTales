import type { Metadata } from "next";
import { CreatorSection } from "@/components/waitlist/creator-section";
import { WaitlistSection } from "@/components/waitlist/waitlist-section";
import { SiteFooter, SkipLink } from "@/components/site-shell";
import { getWaitlistConfig } from "@/lib/waitlist/config";

export const metadata: Metadata = {
  title: "For Creators — 9inetales",
  description:
    "Publish original comics and serial novels and grow your audience on 9inetales.",
};

export default function CreatorPage() {
  const collectionEnabled = getWaitlistConfig() !== null;
  return (
    <>
      <SkipLink />
      <main id="main">
        <CreatorSection />
        <WaitlistSection
          role="creator"
          collectionEnabled={collectionEnabled}
        />
      </main>
      <SiteFooter />
    </>
  );
}