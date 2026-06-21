import { Star } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

const testimonials = [
  {
    quote:
      "I walked in carrying years of anxiety. By the final session I felt genuinely lighter — and it has lasted.",
    name: "Ayesha K.",
    detail: "Lahore · 6 Session graduate",
    initials: "A",
  },
  {
    quote:
      "Yousaf gave me practical tools, not just talk. The thoughts-restructuring session changed how I handle stress daily.",
    name: "Bilal R.",
    detail: "Karachi",
    initials: "B",
  },
  {
    quote:
      "Calm, patient and deeply skilled. I finally let go of anger I had held onto for a decade.",
    name: "Sana M.",
    detail: "Islamabad",
    initials: "S",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="size-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative bg-cream py-20 border-t border-cream-tag/60 overflow-hidden">
      <BrainBackdrop className="-left-24 -bottom-16 w-136 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />
              Real Results, Real People
            </span>
          </div>

          <h2 className="text-4xl lg:text-4xl font-bold text-center text-navy mb-4 leading-[1.1]">
            Lives transformed,
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-gold">one session at a time</span>
          </h2>
          <p className="text-center text-navy/50 max-w-xl mx-auto text-base leading-relaxed mb-14">
            Join the growing community who have moved from pain to clarity. Your
            success story could be next.
          </p>
        </div>

        {/* Cards */}
        <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map(({ quote, name, detail, initials }) => (
            <div
              key={name}
              className="card-lift group relative bg-cream-card rounded-2xl border border-cream-tag/60 p-7 flex flex-col gap-5 hover:border-gold/30 overflow-hidden"
            >
              <span className="pointer-events-none absolute -top-4 right-4 font-serif text-8xl leading-none text-gold/10 select-none transition-colors duration-300 group-hover:text-gold/20">
                &rdquo;
              </span>
              <Stars />
              <p className="relative text-navy/70 text-base leading-relaxed flex-1">
                "{quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-full bg-teal-light/40 flex items-center justify-center ring-2 ring-teal/10">
                  <span className="text-sm font-semibold text-teal">
                    {initials}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy">{name}</div>
                  <div className="text-xs text-navy/50">{detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
