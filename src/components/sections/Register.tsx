"use client";

import { CheckCircle2, ShieldCheck, MessageCircle } from "lucide-react";

const features = [
  "All six guided sessions",
  "Personalised strategies & exercises",
  "Lifetime access to your techniques",
];

const WHATSAPP_NUMBER = "923234342541";
const WHATSAPP_MESSAGE =
  "Hi! I'd like to register for the 6 Session Series. Please share the details.";
const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.515 5.26l-.999 3.648 3.973-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function Register() {
  return (
    <section id="register" className="relative bg-navy py-20 overflow-hidden">
      <div className="glow-orb -left-20 top-10 size-96 bg-teal/12" />
      <div className="glow-orb -right-24 bottom-0 size-96 bg-gold/12" />
      <div className="absolute inset-0 dot-grid text-cream-card/4 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="reveal space-y-6">
            <div className="flex">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
                <span className="size-1.5 rounded-full bg-gold" />
                Start Your Transformation Today
              </span>
            </div>

            <h2 className="text-4xl lg:text-4xl font-bold text-cream-card leading-[1.1]">
              The complete{" "}
              <span className="text-gradient-gold">6 Session Series</span>
            </h2>
            <p className="text-cream-card/60 leading-relaxed">
              Take the first step toward a calmer, pain-free life. Secure your
              spot and begin a proven, expert-guided journey.
            </p>

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-gradient-gold">
                12,880
              </span>
              <span className="text-cream-card/60 text-sm">PKR</span>
              <span className="px-3 py-1 rounded-full bg-gold-muted text-navy text-xs font-semibold">
                Save 57%
              </span>
            </div>
            <p className="text-cream-card/40 text-sm -mt-2">
              Regular price <s>30,000 PKR</s> · limited-time offer
            </p>

            <ul className="space-y-3 pt-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 text-teal shrink-0" />
                  <span className="text-cream-card/70 text-sm">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — WhatsApp CTA */}
          <div className="reveal rounded-2xl bg-cream-card p-8 sm:p-10 shadow-2xl ring-1 ring-gold/15 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#25D366]/12 ring-1 ring-[#25D366]/20">
              <WhatsAppIcon className="size-9 text-[#25D366]" />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-navy">
              Register on WhatsApp
            </h3>
            <p className="mt-2 text-navy/55 text-sm leading-relaxed max-w-sm mx-auto">
              Skip the forms. Send us one message and our team will confirm your
              spot and answer any questions — usually within minutes.
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 py-4 rounded-full bg-[#25D366] text-white text-sm font-semibold shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <WhatsAppIcon className="size-5" />
              Chat with us on WhatsApp
            </a>

            <p className="mt-4 text-navy font-semibold tracking-wide">
              +92 323 4342541
            </p>

            <div className="mt-6 flex items-center justify-center gap-5 text-xs text-navy/45">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="size-3.5 text-teal" />
                Instant reply
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-teal" />
                Private &amp; secure
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
