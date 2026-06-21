import { CheckCircle2 } from "lucide-react";

const features = [
  "Stop overthinking — quiet the mental noise",
  "Emotional mastery — respond, don't react",
  "Subconscious reprogramming — rewire limiting beliefs",
];

export function Course() {
  return (
    <section id="course" className="relative bg-navy py-20 overflow-hidden">
      <div className="glow-orb -right-20 top-20 size-96 bg-gold/10" />
      <div className="glow-orb -left-24 bottom-0 size-80 bg-teal/10" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — course image */}
          <div className="reveal group relative rounded-2xl overflow-hidden border border-cream-card/10 shadow-2xl ring-1 ring-gold/10">
            <span className="absolute top-5 left-5 z-10 px-3 py-1.5 rounded-full bg-gold-muted text-navy text-xs font-medium shadow-lg">
              Self-paced course
            </span>
            <img
              src="/course-cover.webp"
              alt="Master Your Mind Course"
              className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-navy/40 to-transparent pointer-events-none" />
          </div>

          {/* Right */}
          <div className="reveal space-y-6">
            <div className="flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
                <span className="size-1.5 rounded-full bg-gold" />
                Learn at Your Own Pace
              </span>
            </div>

            <h2 className="text-4xl lg:text-4xl font-bold text-cream-card leading-[1.1]">
              Master Your <span className="text-gradient-gold">Mind</span>
            </h2>
            <p className="text-lg font-medium text-gold leading-snug">
              Stop Overthinking, Control Emotions &amp; Reprogram Your Life
            </p>

            <p className="text-cream-card/60 leading-relaxed">
              The same NLP and Time Line Therapy® principles from the 1:1 work,
              distilled into a structured self-paced programme — so you can
              start transforming on your own schedule.
            </p>

            <ul className="space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-teal mt-0.5 shrink-0" />
                  <span className="text-cream-card/70 text-sm">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-navy text-sm font-semibold shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="text-xs">▶</span> Get the course
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
