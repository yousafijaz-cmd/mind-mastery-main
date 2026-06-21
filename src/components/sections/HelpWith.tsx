import { CheckCircle2 } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

const categories = [
  {
    title: "Mental & emotional challenges",
    items: [
      "Overthinking",
      "Anxiety",
      "Negative thought patterns",
      "Emotional instability",
    ],
  },
  {
    title: "Emotional healing & release",
    items: ["Anger", "Sadness", "Fear", "Guilt", "Betrayal"],
  },
  {
    title: "Cognitive & behavioural change",
    items: [
      "Limiting beliefs",
      "Mental loops",
      "Pattern interruption",
      "Mindset shifts",
    ],
  },
  {
    title: "Life optimization",
    items: ["Goal setting", "Clarity", "Identity", "Performance"],
  },
];

export function HelpWith() {
  return (
    <section
      id="what-i-help-with"
      className="relative bg-cream py-20 border-t border-cream-tag/60 overflow-hidden"
    >
      <BrainBackdrop className="-left-24 top-24 w-120 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />
              What I Help You With
            </span>
          </div>

          <h2 className="text-4xl lg:text-4xl font-bold text-center text-navy mb-4 leading-[1.1]">
            If your mind feels stuck,
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-gold">start here</span>
          </h2>
        </div>

        {/* Category grid */}
        <div className="reveal grid sm:grid-cols-2 gap-5">
          {categories.map(({ title, items }) => (
            <div
              key={title}
              className="card-lift bg-cream-card rounded-2xl border border-cream-tag/60 p-7 hover:border-gold/30"
            >
              <h3 className="font-semibold text-navy text-base mb-5 flex items-center gap-2.5">
                <span className="h-4 w-1 rounded-full bg-gold" />
                {title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-tag text-sm text-navy/70 transition-colors duration-200 hover:bg-teal-light/40 hover:text-navy"
                  >
                    <CheckCircle2 className="size-3.5 text-teal shrink-0" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
