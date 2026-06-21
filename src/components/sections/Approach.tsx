import { CheckCircle2, ShieldCheck, Clock } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

const cards = [
  {
    icon: CheckCircle2,
    title: "Root cause, not symptoms",
    desc: "We find what is actually driving the pattern — then resolve it there, instead of managing the surface.",
    metric: "Root-cause focus",
    value: 95,
  },
  {
    icon: CheckCircle2,
    title: "NLP + Time Line Therapy®",
    desc: "Two proven frameworks combined: language and behaviour work paired with releasing the emotion behind the memory.",
    metric: "Proven frameworks",
    value: 100,
  },
  {
    icon: ShieldCheck,
    title: "Subconscious reprogramming",
    desc: "Limiting beliefs and mental loops are rewritten at the subconscious level, where lasting change really happens.",
    metric: "Lasting change",
    value: 90,
  },
  {
    icon: Clock,
    title: "Fast, deep change",
    desc: "Structured, results-oriented work — deep transformation in focused sessions, not endless therapy cycles.",
    metric: "Speed of results",
    value: 85,
  },
];

export function Approach() {
  return (
    <section id="approach" className="relative bg-cream py-20 overflow-hidden">
      <BrainBackdrop className="-right-20 -top-16 w-136 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <h2 className="text-4xl lg:text-4xl font-bold text-center text-navy mb-4 leading-[1.1]">
            Change at the <span className="text-gradient-gold">root</span>,
            <br className="hidden sm:block" /> not the surface
          </h2>
        </div>

        {/* Cards */}
        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ icon: Icon, title, desc, metric, value }) => (
            <div
              key={title}
              className="card-lift group bg-cream-card rounded-2xl border border-cream-tag/60 p-6 flex flex-col gap-5 hover:border-teal/30"
            >
              <div className="size-12 rounded-xl bg-teal-light/30 flex items-center justify-center transition-all duration-300 group-hover:bg-teal group-hover:scale-105">
                <Icon className="size-5 text-teal transition-colors duration-300 group-hover:text-cream-card" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-navy mb-2 text-base leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-navy/50 leading-relaxed">{desc}</p>
              </div>

              {/* 0–100 progress bar */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-navy/45">
                    {metric}
                  </span>
                  <span className="text-xs font-bold text-teal tabular-nums">
                    {value}
                    <span className="text-navy/30">/100</span>
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-cream-tag overflow-hidden">
                  <div
                    className="progress-fill h-full rounded-full bg-linear-to-r from-teal to-gold"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
