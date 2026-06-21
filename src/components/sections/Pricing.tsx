import { CheckCircle2, Clock } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

const plans = [
  {
    id: "free",
    badge: "FREE INTRO",
    price: "Free",
    priceSub: "· 20 minutes",
    desc: "A relaxed call to see if coaching is right for you.",
    features: [
      "One-to-one 20-minute session",
      "Understand your goals together",
      "No pressure, no commitment",
    ],
    cta: "Book free session",
    ctaHref: "#register",
    featured: false,
  },
  {
    id: "monthly",
    badge: "MONTHLY MEMBERSHIP",
    price: "3,000",
    priceSub: "PKR / month",
    desc: "Ongoing support to keep your growth alive.",
    features: [
      "2 live group sessions every month",
      "Private community & monthly Q&A",
      "Guided meditations & resources",
      "Cancel anytime",
    ],
    cta: "Join membership",
    ctaHref: "#register",
    featured: true,
    popularBadge: "Most popular",
  },
  {
    id: "series",
    badge: "6 SESSION SERIES",
    price: "12,880",
    priceSub: "PKR one-time",
    desc: "The complete 1:1 deep-healing programme. Save 57%.",
    features: [
      "Six guided one-to-one sessions",
      "Personalised strategies & exercises",
      "Lifetime access to your techniques",
    ],
    cta: "Register now",
    ctaHref: "#register",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-cream py-20 border-t border-cream-tag/60 overflow-hidden"
    >
      <BrainBackdrop className="-right-24 -top-16 w-120 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />
              Pricing
            </span>
          </div>
          <h2 className="text-4xl lg:text-4xl font-bold text-center text-navy mb-4 leading-[1.1]">
            Choose the path that{" "}
            <span className="text-gradient-gold">fits you</span>
          </h2>
          <p className="text-center text-navy/50 max-w-xl mx-auto text-base leading-relaxed mb-14">
            Start free, stay supported month to month, or commit to the complete
            transformation. Every path is calm, guided and judgement-free.
          </p>
        </div>

        <div className="reveal grid sm:grid-cols-3 gap-5 items-center">
          {plans.map(
            ({
              id,
              badge,
              price,
              priceSub,
              desc,
              features,
              cta,
              ctaHref,
              featured,
              popularBadge,
            }) => (
              <div
                key={id}
                className={[
                  "card-lift relative rounded-2xl p-7 flex flex-col gap-6",
                  featured
                    ? "bg-navy text-cream-card shadow-2xl ring-1 ring-gold/20 sm:scale-105 z-10"
                    : "bg-cream-card border border-cream-tag/60 hover:border-gold/30",
                ].join(" ")}
              >
                {featured && (
                  <div className="glow-orb left-1/2 -top-10 size-56 -translate-x-1/2 bg-gold/15" />
                )}
                {popularBadge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gold text-navy text-xs font-semibold">
                    {popularBadge}
                  </span>
                )}

                <div className="relative z-10">
                  <p
                    className={`text-xs font-medium tracking-widest uppercase mb-3 ${featured ? "text-gold" : "text-teal"}`}
                  >
                    {badge}
                  </p>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span
                      className={`text-4xl font-bold ${featured ? "text-cream-card" : "text-navy"}`}
                    >
                      {price}
                    </span>
                    <span
                      className={`text-sm ${featured ? "text-cream-card/60" : "text-navy/50"}`}
                    >
                      {priceSub}
                    </span>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${featured ? "text-cream-card/60" : "text-navy/50"}`}
                  >
                    {desc}
                  </p>
                </div>

                <ul className="relative z-10 space-y-2.5 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`size-4 mt-0.5 shrink-0 ${featured ? "text-teal-light" : "text-teal"}`}
                      />
                      <span
                        className={`text-sm ${featured ? "text-cream-card/70" : "text-navy/60"}`}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={ctaHref}
                  className={[
                    "relative z-10 w-full text-center py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
                    featured
                      ? "bg-gold text-navy shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/40 hover:bg-gold/90"
                      : "border border-navy/20 text-navy hover:bg-cream-tag hover:border-gold/40",
                  ].join(" ")}
                >
                  {cta}
                </a>
              </div>
            ),
          )}
        </div>

        <div className="flex items-center justify-center gap-2 mt-8 text-sm text-navy/50">
          <Clock className="size-4" />
          Not sure where to start? The free 20-minute session is the easiest
          first step.
        </div>
      </div>
    </section>
  );
}
