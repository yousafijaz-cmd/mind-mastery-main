const certs = [
  {
    title: "NLP Master Coach",
    issuer: "American Board of NLP (ABNLP)",
    level: "Master level",
  },
  {
    title: "Time Line Therapy® Master Coach",
    issuer: "American Board of NLP (ABNLP)",
    level: "Master level",
  },
];

const stats = [
  { value: "4–5 yrs", label: "Of practice" },
  { value: "100+", label: "1:1 sessions" },
  { value: "60+", label: "Clients" },
  { value: "2", label: "Master certifications" },
];

export function Credentials() {
  return (
    <section className="relative bg-navy py-20 overflow-hidden">
      {/* Ambient glows */}
      <div className="glow-orb -left-20 top-10 size-96 bg-gold/10" />
      <div className="glow-orb -right-20 bottom-0 size-96 bg-teal/10" />
      <div className="absolute inset-0 dot-grid text-cream-card/4 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />
              Internationally Recognized
            </span>
          </div>

          <h2 className="text-4xl lg:text-4xl font-bold text-center text-cream-card mb-4 leading-[1.1]">
            Credentialed &amp;{" "}
            <span className="text-gradient-gold">experienced</span>
          </h2>
          <p className="text-center text-cream-card/50 max-w-xl mx-auto text-base leading-relaxed mb-14">
            Certified by the American Board of NLP — combining Neuro-Linguistic
            Programming with Time Line Therapy® for fast, root-level change.
          </p>
        </div>

        {/* Cert cards */}
        <div className="reveal grid sm:grid-cols-2 gap-5 mb-14">
          {certs.map(({ title, issuer, level }) => (
            <div
              key={title}
              className="card-lift rounded-2xl bg-cream-card p-7 ring-1 ring-gold/10"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-gold-muted text-navy text-xs font-medium mb-5">
                ABNLP Certified
              </span>
              <h3 className="text-lg font-bold text-navy mb-2">{title}</h3>
              <p className="text-navy/50 text-sm mb-4">{issuer}</p>
              <div className="h-px bg-cream-tag/60 mb-4" />
              <p className="text-navy/40 text-sm">{level}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="h-px bg-linear-to-r from-transparent via-cream-card/15 to-transparent mb-12" />
        <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={label} className="group">
              <div className="text-4xl font-bold text-gradient-gold mb-1 transition-transform duration-300 group-hover:scale-110">
                {value}
              </div>
              <div className="text-sm text-cream-card/50">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
