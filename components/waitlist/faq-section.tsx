// import {
//   eyebrowClass,
//   h2Class,
//   sectionSpaceClass,
//   wrapClass,
// } from "@/components/ui-classes";

// export function FaqSection({
//   collectionEnabled = false,
// }: {
//   collectionEnabled?: boolean;
// }) {
//   const detailsClass = "group border-t border-line py-5 last:border-b";
//   const summaryClass =
//     "flex min-h-[28px] cursor-pointer list-none justify-between gap-5 text-[1.0625rem] font-semibold min-[601px]:text-lg [&::-webkit-details-marker]:hidden after:shrink-0 after:text-[1.4rem] after:leading-none after:content-['+'] group-open:after:content-['−'] focus-visible:outline-[3px] focus-visible:outline-secondary focus-visible:outline-offset-[5px]";
//   const answerClass =
//     "mt-[14px] max-w-[65ch] pr-[25px] text-[1.0625rem] text-muted print:block";

//   return (
//     <section
//       className={`${wrapClass} ${sectionSpaceClass} grid grid-cols-1 gap-9 min-[601px]:grid-cols-[1fr_1.1fr] min-[601px]:gap-10 min-[821px]:gap-15 min-[1151px]:gap-27.5`}
//       id="questions"
//       aria-labelledby="faq-title"
//     >
//       <div className="mb-0 min-w-0">
//         <p className={eyebrowClass}>A little more context</p>
//         <h2 id="faq-title" className={h2Class}>
//           Before the
//           <br />
//           first chapter.
//         </h2>
//         <p className="mt-6 max-w-100 text-muted min-[601px]:max-w-87.5">
//           Where we are today, and what we’re working toward.
//         </p>
//       </div>
//       <div className="min-w-0">
//         <details className={detailsClass}>
//           <summary className={summaryClass}>
//             Is 9inetales available to read now?
//           </summary>
//           <p className={answerClass}>
//             The reading platform is in development.{" "}
//             {collectionEnabled
//               ? "This page collects interest ahead of onboarding."
//               : "This page is a waitlist design prototype."}{" "}
//             We have not announced a launch date.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>
//             Will there be comics and novels?
//           </summary>
//           <p className={answerClass}>
//             That’s the plan: original comics and serial novels, starting with a
//             curated pilot. The first collection and supported formats will be
//             confirmed as we test with creators and readers.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>Will reading be free?</summary>
//           <p className={answerClass}>
//             We’re exploring a free, advertising-supported starting experience,
//             including optional rewarded access. The access model is still being
//             tested and will be explained before launch.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>Can I read offline?</summary>
//           <p className={answerClass}>
//             Saved offline chapters are a planned feature. We’ll test download
//             sizes, supported devices, and any access limits before confirming
//             what will be available.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>
//             How will creators get paid?
//           </summary>
//           <p className={answerClass}>
//             We’re developing a revenue-sharing model. Joining the waitlist does
//             not qualify someone for payment. The calculation, eligibility,
//             payout threshold, and schedule will be published before monetised
//             participation.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>
//             Can I submit my work yet?
//           </summary>
//           <p className={answerClass}>
//             This is a creator interest list, not a submission portal. Submission
//             dates, requirements, and publishing agreements will be shared before
//             the pilot opens.
//           </p>
//         </details>
//         <details className={detailsClass}>
//           <summary className={summaryClass}>
//             Is this only for Nigerian creators?
//           </summary>
//           <p className={answerClass}>
//             Our first focus is Nigerian creators and readers, with a wider
//             African and global ambition. Specific pilot eligibility will be
//             announced when submissions open.
//           </p>
//         </details>
//       </div>
//     </section>
//   );
// }