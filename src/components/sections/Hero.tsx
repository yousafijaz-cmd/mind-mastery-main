import { CheckCircle2, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Ambient glows */}
      <div className="glow-orb mm-float -left-24 -top-24 size-104 bg-teal/20" />
      <div
        className="glow-orb mm-float -right-24 top-32 size-88 bg-gold/15"
        style={{ animationDelay: "1.5s" }}
      />
      {/* Dot texture */}
      <div className="absolute inset-0 dot-grid text-cream-card/4 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-0">
        <div className="flex flex-wrap flex-col-reverse w-full pb-6 md:flex-row justify-center md:justify-between gap-5 items-center">
          {/* Left */}
          <div className="space-y-3">
            {/* Badge */}
            <div className="animate-in-up inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/5 px-3.5 py-1.5">
              <Sparkles className="size-3.5 text-gold" />
              <span className="text-xs font-medium tracking-[0.11em] uppercase text-gold/90">
                ABNLP Certified NLP &amp; Time Line Therapy® Coach
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="animate-in-up delay-1 text-4xl lg:text-6xl font-bold leading-[1.05] text-cream-card">
                Stop
                <br />
                overthinking.
              </h1>
              <h1 className="animate-in-up delay-2 text-4xl lg:text-6xl font-bold leading-[1.05] text-gradient-gold mt-1">
                Reprogram your
                <br />
                mind.
              </h1>
            </div>

            {/* Description */}
            <p className="animate-in-up delay-3 text-base text-cream-card/60 leading-relaxed max-w-md">
              Using NLP and Time Line Therapy®, Yousaf helps you control your
              emotions and rewire limiting patterns at the root — so you live
              with clarity, confidence and emotional freedom.
            </p>

            {/* CTAs */}
            <div className="animate-in-up delay-4 flex flex-wrap gap-3">
              <a
                href="#register"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal text-cream-card text-sm font-medium shadow-lg shadow-teal/25 hover:shadow-xl hover:shadow-teal/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                Book a free session
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="animate-in-up delay-5 flex flex-wrap items-center gap-5 pt-2">
              <div className="flex items-center gap-1.5 text-cream-card/60 text-sm">
                <CheckCircle2 className="size-4 text-gold" />
                Root cause, not symptoms
              </div>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="animate-in-up delay-2 relative flex justify-center lg:justify-end pb-0">
            <div className="relative w-full max-w-md">
              {/* Decorative arcs */}
              <div className="mm-spin absolute -right-8 top-8 w-48 h-48 rounded-full border border-gold/20 pointer-events-none" />
              <div className="absolute -right-16 top-0 w-64 h-64 rounded-full border border-cream-card/5 pointer-events-none" />
              {/* Glow behind photo */}
              <div className="glow-orb left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 bg-teal/20" />

              {/* Photo frame */}
              <div className="relative rounded-2xl overflow-hidden border border-cream-card/10 bg-navy-light shadow-2xl ring-1 ring-gold/10">
                <img
                  src="/coach-hero.jpg"
                  alt="Yousaf — Mind Mastery Coach"
                  className="w-full object-cover object-center aspect-4/3"
                />
                {/* Subtle bottom gradient for depth */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy/80 to-transparent pointer-events-none" />

                {/* Badge overlay */}
                <div className="absolute bottom-1 right-1 rounded-xl bg-navy/90 backdrop-blur-sm border border-gold/15 px-3 py-2 shadow-lg">
                  <div className="text-3xl font-bold text-gradient-gold">
                    100+
                  </div>
                  <div className="text-xs text-cream-card/60 mt-0.5">
                    1:1 sessions delivered
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
