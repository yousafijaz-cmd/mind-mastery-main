import { Mail, Phone, MapPin } from "lucide-react";

const navLinks = ["Approach", "What I help with", "About", "Pricing", "Visit"];

export function Footer() {
  return (
    <footer className="relative bg-navy border-t border-cream-card/5 overflow-hidden">
      <div className="glow-orb -left-24 -bottom-24 size-80 bg-teal/8" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="group flex items-center gap-3">
              <div className="relative size-10 flex items-center justify-center rounded-full border-2 border-gold transition-transform duration-300 group-hover:scale-105">
                <div className="size-3 rounded-full bg-teal transition-colors duration-300 group-hover:bg-gold" />
                <div className="absolute size-6 rounded-full border border-gold/50" />
              </div>
              <div className="flex flex-col leading-none">
                <div className="text-base font-semibold">
                  <span className="text-cream-card">Mind </span>
                  <span className="text-gold">Mastery</span>
                </div>
                <span className="text-[0.55rem] font-medium tracking-[0.15em] uppercase text-cream-card/40">
                  Coaching with Yousaf
                </span>
              </div>
            </div>
            <p className="text-sm text-cream-card/50 leading-relaxed max-w-xs">
              Coaching with Yousaf Ijaz Munawar. Internationally certified NLP
              &amp; Time Line Therapy® practitioner.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-cream-card/40">
            © 2026 Mind Mastery. All rights reserved.
          </p>
       
        </div>
      </div>
    </footer>
  );
}
