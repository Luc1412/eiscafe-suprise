import { adventHoursLabel } from "../opening-hours";

export function AdventAnnouncement() {
  return (
    <section
      id="advent"
      aria-labelledby="advent-heading"
      className="scroll-mt-20 py-12 sm:py-16"
    >
      <div className="section-shell">
        <div className="relative isolate overflow-hidden rounded-2xl border border-[#a78043] bg-[#123a2c] bg-[radial-gradient(ellipse_at_top,#24533e,transparent_75%)] px-6 py-10 text-center text-[#fff7e8] shadow-sm sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 -z-10 rounded-xl border border-[#eacb8b]/40"
          />
          <div
            aria-hidden="true"
            className="mx-auto mb-4 flex max-w-36 items-center gap-3 text-[#f3d696] before:h-px before:flex-1 before:bg-current/60 after:h-px after:flex-1 after:bg-current/60"
          >
            <svg viewBox="0 0 56 32" className="h-8 w-14 shrink-0" fill="none">
              <path
                d="M25 19C15 23 8 18 3 10c5 1 7-2 7-6 4 4 7 5 10 2 0 6 2 10 5 13Zm6 0c10 4 17-1 22-9-5 1-7-2-7-6-4 4-7 5-10 2 0 6-2 10-5 13Z"
                fill="#547960"
                stroke="#f3d696"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="m9 12 15 7m23-7-15 7"
                stroke="#f3d696"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <g fill="#df6b73" stroke="#123a2c" strokeWidth="1.2">
                <circle cx="24" cy="21" r="4.5" />
                <circle cx="32" cy="21" r="4.5" />
                <circle cx="28" cy="26" r="4.5" />
              </g>
            </svg>
          </div>
          <h2
            id="advent-heading"
            className="font-display mx-auto max-w-3xl text-3xl font-bold text-balance hyphens-manual sm:text-5xl"
          >
            An den Advents&shy;wochenenden geöffnet
          </h2>
          <p className="mt-4 text-lg font-semibold">Samstags und sonntags</p>
          <p className="mt-1 font-display text-4xl font-bold text-[#f3d696] sm:text-6xl">
            {adventHoursLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
