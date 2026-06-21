import { CheckCircle2, Users, Clock } from "lucide-react"

const stats = [
  { icon: CheckCircle2, label: "ABNLP NLP Master Coach" },
  { icon: CheckCircle2, label: "Time Line Therapy® Master Coach" },
  { icon: Users, label: "60+ clients · 100+ sessions" },
  { icon: Clock, label: "4–5 years of practice" },
]

export function StatsBar() {
  return (
    <div className="relative bg-linear-to-r from-navy-light via-navy to-navy-light border-y border-cream-card/5">
      <div className="mx-auto max-w-7xl px-6 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6">
          {stats.map(({ icon: Icon, label }) => (
            <div key={label} className="group flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gold/10 ring-1 ring-gold/15 transition-colors duration-300 group-hover:bg-gold/20">
                <Icon className="size-4 text-gold" />
              </span>
              <span className="text-sm text-cream-card/70 transition-colors duration-300 group-hover:text-cream-card/90">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
