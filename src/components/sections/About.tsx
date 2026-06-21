import { CheckCircle2 } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

const highlights = [
  "60+ clients transformed",
  "NLP + Time Line Therapy®",
  "Root-cause focused",
  "100+ sessions delivered",
];

export function About() {
  return (
    <section className="relative bg-cream-card py-20 border-t border-cream-tag/60 overflow-hidden">
      <BrainBackdrop className="-right-28 top-1/2 w-136 -translate-y-1/2 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div className="reveal relative">
            {/* decorative gold frame offset */}
            <div className="absolute -inset-3 -z-10 rounded-3xl border border-gold/20" />
            <div className="glow-orb -left-10 top-10 size-72 bg-teal/10" />
            <div className="relative rounded-2xl overflow-hidden border border-cream-tag/60 bg-cream shadow-xl ring-1 ring-gold/10">
              <img
                src="/coach-hero.jpg"
                alt="Yousaf — NLP Coach"
                className="w-full object-cover aspect-[4/5] max-h-[520px]"
              />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy/80 to-transparent pointer-events-none" />

            </div>
            {/* Floating badge */}
            <div className="absolute bottom-3 right-3 rounded-xl bg-navy px-5 py-4 shadow-xl ring-1 ring-gold/15">
              <div className="text-3xl font-bold text-gradient-gold">100+</div>
              <div className="text-xs text-cream-card/60 mt-0.5">
                1:1 sessions
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal space-y-6">
            <div className="flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
                <span className="size-1.5 rounded-full bg-gold" />
                Your Guide to Transformation
              </span>
            </div>

            <h2 className="text-4xl lg:text-4xl font-bold text-navy leading-[1.1]">
              Meet your coach,{" "}
              <span className="text-gradient-gold">Yousaf</span>
            </h2>

            <p className="text-navy/60 leading-relaxed">
              Yousaf Ijaz Munawar is an ABNLP-certified NLP &amp; Time Line
              Therapy® Master Coach based in Pakistan. He works with people who
              feel stuck in overthinking, anxiety and old emotional patterns —
              and helps them break the loop for good.
            </p>
            <p className="text-navy/60 leading-relaxed">
              Across 4–5 years and 100+ sessions his focus has never changed:
              real change at the root cause. He works on the subconscious
              patterns driving your emotions — not surface-level advice or
              motivation.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-teal shrink-0" />
                  <span className="text-sm text-navy/70">{h}</span>
                </div>
              ))}
            </div>

            <a
              href="#register"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal text-cream-card text-sm font-medium shadow-lg shadow-teal/25 hover:shadow-xl hover:shadow-teal/40 hover:-translate-y-0.5 transition-all duration-300 mt-2"
            >
              Book a free session
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
