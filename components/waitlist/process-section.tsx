// import {
//   eyebrowClass,
//   h2Class,
//   sectionSpaceClass,
//   wrapClass,
// } from "@/components/ui-classes";

// const steps = [
//   {
//     num: "01",
//     title: "Creators submit.",
//     body: "Share your work and the details we need to understand it.",
//   },
//   {
//     num: "02",
//     title: "We review.",
//     body: "Check requirements, discuss revisions, and agree publication settings.",
//   },
//   {
//     num: "03",
//     title: "Stories go live.",
//     body: "Approved chapters are published on an agreed schedule.",
//   },
//   {
//     num: "04",
//     title: "Readers discover.",
//     body: "Explore, follow a story, and return for its next release.",
//   },
// ];

// export function ProcessSection() {
//   return (
//     <section
//       className={`${wrapClass} ${sectionSpaceClass}`}
//       aria-labelledby="process-title"
//     >
//       <div className="flex flex-col items-start justify-between gap-5 min-[821px]:flex-row min-[821px]:items-end min-[821px]:gap-10">
//         <div>
//           <p className={eyebrowClass}>03 / The idea is simple</p>
//           <h2 id="process-title" className={h2Class}>
//             From imagination
//             <br />
//             to the next chapter.
//           </h2>
//         </div>
//         <p className="max-w-125 text-muted min-[821px]:max-w-81.25">
//           This is the publishing journey we’re developing. A small, curated
//           pilot comes first.
//         </p>
//       </div>
//       <ol className="mt-8 grid list-none grid-cols-2 gap-x-5 gap-y-7 p-0 min-[601px]:mt-13 min-[601px]:gap-7.5 min-[821px]:grid-cols-4 min-[821px]:gap-6 min-[1151px]:gap-9">
//         {steps.map((step) => (
//           <li key={step.num} className="min-w-0 border-t-2 border-border pt-4.75">
//             <span className="font-display text-[2.1rem] font-bold text-secondary">
//               {step.num}
//             </span>
//             <h3 className="mt-3.75 text-[1.15rem] font-semibold leading-tight min-[601px]:text-[1.25rem]">
//               {step.title}
//             </h3>
//             <p className="mt-2.75 max-w-[65ch] text-base text-muted min-[601px]:text-[1.0625rem]">
//               {step.body}
//             </p>
//           </li>
//         ))}
//       </ol>
//     </section>
//   );
// }