import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-cream-tag/50">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="group flex items-center gap-3">
          <div className="relative size-10 flex items-center justify-center rounded-full border-2 border-gold transition-transform duration-300 group-hover:scale-105">
            <div className="size-3 rounded-full bg-teal transition-colors duration-300 group-hover:bg-gold" />
            <div className="absolute size-6 rounded-full border border-gold/50" />
          </div>
          <div className="flex flex-col leading-none">
            <div className="text-base font-semibold tracking-tight">
              <span className="text-navy">Mind </span>
              <span className="text-gold">Mastery</span>
            </div>
            <span className="text-[0.55rem] font-medium tracking-[0.15em] uppercase text-navy/50">
              Coaching with Yousaf
            </span>
          </div>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-7">
          {["Approach", "What I help with", "About", "Pricing", "Visit"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="relative text-sm text-navy/60 hover:text-navy transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <Button
          asChild
          className="rounded-full bg-navy text-cream-card hover:bg-navy-light px-5 shadow-md shadow-navy/20 hover:shadow-lg hover:shadow-navy/30 hover:-translate-y-0.5 transition-all duration-300"
          size="sm"
        >
          <a href="#register">Register Now</a>
        </Button>
      </div>
    </nav>
  )
}
