import { BrainBackdrop } from "@/components/BrainBackdrop";

const sessions = [
  {
    num: 1,
    phase: "Foundation",
    title: "Guidance & Counseling",
    desc: "History taking and establishing a foundation for the coaching journey.",
  },
  {
    num: 2,
    phase: "Emotional healing",
    title: "Anger & Sadness",
    desc: "Addressing and healing negative emotions like anger and sadness.",
  },
  {
    num: 3,
    phase: "Emotional healing",
    title: "Guilt & Fears",
    desc: "Continuing the emotional healing process — releasing guilt and fears.",
  },
  {
    num: 4,
    phase: "Emotional healing",
    title: "Betrayal",
    desc: "The final emotional-healing session: healing betrayal and consolidating progress.",
  },
  {
    num: 5,
    phase: "Mindset",
    title: "Thoughts Restructuring",
    desc: "Breaking overthinking patterns and restructuring thought processes for clarity.",
  },
  {
    num: 6,
    phase: "Future",
    title: "Future Pace & Goal Setting",
    desc: "Setting future goals and establishing a positive outlook moving forward.",
  },
];

const TOTAL = sessions.length;

export function SessionSeries() {
  return (
    <section
      id="about"
      className="relative bg-cream py-20 border-t border-cream-tag/60 overflow-hidden"
    >
      <BrainBackdrop className="-right-24 top-10 w-136 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />6 Session Series
            </span>
          </div>

          <h2 className="text-4xl lg:text-4xl font-bold text-center text-navy mb-4 leading-[1.1]">
            A clear path through
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-gold">emotional healing</span>
          </h2>
       
        </div>

        {/* Session cards */}
        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sessions.map(({ num, phase, title, desc }) => {
            const progress = Math.round((num / TOTAL) * 100);
            return (
              <div
                key={num}
                className="card-lift group relative bg-cream-card rounded-2xl border border-cream-tag/60 p-6 flex flex-col gap-4 hover:border-gold/40 overflow-hidden"
              >
                {/* watermark number */}
                <span className="pointer-events-none absolute -right-3 -top-4 text-8xl font-bold text-cream-tag/40 select-none transition-colors duration-300 group-hover:text-gold/10">
                  {num}
                </span>

                {/* Top row: step badge + phase tag */}
                <div className="relative flex items-center justify-between">
                  <div className="size-11 shrink-0 rounded-xl border-2 border-gold flex items-center justify-center transition-all duration-300 group-hover:bg-gold group-hover:scale-105 shadow-sm">
                    <span className="text-base font-bold text-gold transition-colors duration-300 group-hover:text-navy">
                      {num}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-light/30 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-teal">
                    <span className="size-1.5 rounded-full bg-teal" />
                    {phase}
                  </span>
                </div>

                <div className="relative flex-1">
                  <h3 className="font-semibold text-navy text-base mb-1.5 leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-navy/50 leading-relaxed">{desc}</p>
                </div>

                {/* Journey progress */}
                <div className="relative pt-1">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-navy/45">
                      Step {num} of {TOTAL}
                    </span>
                    <span className="text-xs font-bold text-gold tabular-nums">
                      {progress}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-cream-tag overflow-hidden">
                    <div
                      className="progress-fill h-full rounded-full bg-linear-to-r from-gold to-teal"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
