import { MapPin, Clock, Phone, Calendar, ExternalLink } from "lucide-react";
import { BrainBackdrop } from "@/components/BrainBackdrop";

export function Visit() {
  return (
    <section
      id="visit"
      className="relative bg-cream-card py-20 border-t border-cream-tag/60 overflow-hidden"
    >
      <BrainBackdrop className="-left-28 -bottom-20 w-136 opacity-5" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="reveal space-y-8">
            <div>
              <div className="flex mb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
                  <span className="size-1.5 rounded-full bg-gold" />
                  Visit in Person
                </span>
              </div>
              <h2 className="text-4xl font-bold text-navy mb-4 leading-[1.1]">
                Onsite sessions in{" "}
                <span className="text-gradient-gold">Lahore</span>
              </h2>
              <p className="text-navy/55 leading-relaxed">
                Prefer to meet face to face? Sessions are held in a calm,
                private studio. Online sessions are available Pakistan-wide and
                internationally.
              </p>
            </div>

            {/* Info list */}
            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="size-10 rounded-xl bg-teal-light/30 flex items-center justify-center shrink-0">
                  <MapPin className="size-4 text-teal" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-navy/40 mb-0.5">
                    Onsite Studio
                  </p>
                  <p className="text-navy font-medium">
                    Gulberg III, Lahore, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-10 rounded-xl bg-teal-light/30 flex items-center justify-center shrink-0">
                  <Clock className="size-4 text-teal" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-navy/40 mb-0.5">
                    Hours
                  </p>
                  <p className="text-navy font-medium">
                    Mon–Sat · 10:00 am – 8:00 pm
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="size-10 rounded-xl bg-teal-light/30 flex items-center justify-center shrink-0">
                  <Phone className="size-4 text-teal" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-navy/40 mb-0.5">
                    Call or WhatsApp
                  </p>
                  <p className="text-navy font-medium">+92 323 4342541</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal text-cream-card text-sm font-semibold shadow-lg shadow-teal/25 hover:shadow-xl hover:shadow-teal/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Calendar className="size-4" />
                Book a free 20-min session
              </a>
              <a
                href="https://www.google.com/maps/@31.4773841,74.2776787,15.04z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-navy/20 text-navy text-sm font-medium hover:bg-cream-tag transition-colors"
              >
                Get directions
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Right — map */}
          <div className="reveal relative rounded-2xl overflow-hidden border border-cream-tag/60 aspect-[4/3] shadow-xl ring-1 ring-gold/10">
            <iframe
              title="Gulberg III, Lahore — onsite studio location"
              src="https://www.google.com/maps?q=31.4773841,74.2776787&z=15&output=embed"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
