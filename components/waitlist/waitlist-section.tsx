import { WaitlistForm } from "./waitlist-form";
import { type AudienceRole } from "./waitlist-context";
import { sectionSpaceClass, wrapClass } from "@/components/ui-classes";

export function WaitlistSection({
  role,
  collectionEnabled = false,
}: {
  role: AudienceRole;
  collectionEnabled?: boolean;
}) {
  const isCreator = role === "creator";

  return (
    <section
      className={
        isCreator
          ? "border-b border-[#5f514a] bg-text print:bg-white"
          : "border-b border-line bg-background"
      }
      id="waitlist"
      aria-label="Join the waitlist"
    >
      <div className={`${wrapClass} ${sectionSpaceClass} pt-0 min-[601px]:pt-0 min-[821px]:pt-0`}>
        <div
          className={`w-full min-w-0 border-2 bg-surface px-5.25 py-6.25 min-[601px]:p-6.25 min-[821px]:p-9.5 print:hidden ${
            isCreator
              ? "border-primary shadow-[6px_6px_0_var(--orange)] min-[601px]:shadow-[8px_8px_0_var(--orange)]"
              : "border-border shadow-[6px_6px_0_var(--ink)] min-[601px]:shadow-[8px_8px_0_var(--ink)]"
          }`}
        >
          <WaitlistForm role={role} collectionEnabled={collectionEnabled} />
        </div>
      </div>
    </section>
  );
}