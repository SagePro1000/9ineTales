import { HeroSection } from "@/components/waitlist/hero-section";
import { SiteHeader, SiteFooter, SkipLink } from "@/components/site-shell";
import { getWaitlistConfig } from "@/lib/waitlist/config";

export default function HomePage() {
  const collectionEnabled = getWaitlistConfig() !== null;
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <HeroSection collectionEnabled={collectionEnabled} />
      </main>
      <SiteFooter />
    </>
  );
}