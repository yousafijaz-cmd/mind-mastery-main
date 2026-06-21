import { Tv, ImageIcon, Play } from "lucide-react";

const YOUTUBE_CHANNEL = "https://www.youtube.com/@yousafijazmunawar";
const INSTAGRAM_PROFILE = "https://www.instagram.com/yousafmunawartrainings/";

const mainVideo = {
  id: "prHpiJY8_uM",
  url: "https://youtu.be/prHpiJY8_uM",
  title: "Rewiring an anxious mind",
};

const gridItems = [
  {
    type: "youtube" as const,
    id: "aAgS-KOPLGk",
    url: "https://youtu.be/aAgS-KOPLGk",
    label: "Video",
  },
  {
    type: "youtube" as const,
    id: "1a4HQgmyP8s",
    url: "https://youtu.be/1a4HQgmyP8s",
    label: "Video",
  },
  {
    type: "youtube" as const,
    id: "_6Hr68Otmtg",
    url: "https://youtu.be/_6Hr68Otmtg",
    label: "Video",
  },
  {
    type: "youtube" as const,
    id: "G3uVeddSwdY",
    url: "https://youtu.be/G3uVeddSwdY",
    label: "Video",
  },
];

export function Media() {
  return (
    <section className="relative bg-navy py-20 border-t border-cream-card/5 overflow-hidden">
      <div className="glow-orb -left-20 top-20 size-96 bg-teal/10" />
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Label */}
        <div className="reveal">
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-[0.18em] uppercase text-gold">
              <span className="size-1.5 rounded-full bg-gold" />
              Watch · Learn · Follow
            </span>
          </div>

          <h2 className="text-4xl lg:text-4xl font-bold text-center text-cream-card mb-4 leading-[1.1]">
            A calmer mind,{" "}
            <span className="text-gradient-gold">every week</span>
          </h2>
          <p className="text-center text-cream-card/50 max-w-xl mx-auto text-base leading-relaxed mb-14">
            Free talks on anxiety, overthinking and emotional healing — plus
            daily moments of calm on Instagram.
          </p>
        </div>

        <div className="reveal grid lg:grid-cols-2 gap-8">
          {/* YouTube */}
          <div>
            <a
              href={mainVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-2xl overflow-hidden border border-cream-card/10 group cursor-pointer shadow-xl ring-1 ring-gold/10"
            >
              <img
                src={`https://img.youtube.com/vi/${mainVideo.id}/maxresdefault.jpg`}
                alt={`YouTube — ${mainVideo.title}`}
                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors flex items-center justify-center">
                <div className="size-16 rounded-full bg-cream-card/90 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-cream-card transition-all duration-300">
                  <span className="ml-1 text-navy text-xl">▶</span>
                </div>
              </div>
            </a>
            <div className="flex items-center justify-between mt-4">
              <div>
                <p className="font-semibold text-cream-card">
                  {mainVideo.title}
                </p>
                <p className="text-sm text-cream-card/50 mt-0.5">
                  YouTube · @yousafijazmunawar
                </p>
              </div>
              <a
                href={YOUTUBE_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-card/10 text-cream-card text-sm font-medium hover:bg-cream-card/20 transition-colors"
              >
                <Tv className="size-4 text-red-400" />
                Subscribe
              </a>
            </div>
          </div>

          {/* Reels & videos grid */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {gridItems.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-xl overflow-hidden bg-navy-light/80 border border-cream-card/10 flex items-center justify-center transition-all duration-300 hover:border-gold/30 cursor-pointer"
                >
                  {item.type === "youtube" ? (
                    <img
                      src={`https://img.youtube.com/vi/${item.id}/hqdefault.jpg`}
                      alt={`YouTube ${item.label}`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-teal/20 via-navy-light to-gold/10" />
                  )}
                  <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/25 transition-colors" />
                  <div className="relative flex flex-col items-center gap-1.5 text-cream-card">
                    {item.type === "youtube" ? (
                      <Play className="size-7 fill-cream-card/90 text-cream-card/90 transition-transform duration-300 group-hover:scale-110" />
                    ) : (
                      <ImageIcon className="size-7 transition-transform duration-300 group-hover:scale-110" />
                    )}
                    <span className="text-xs font-medium tracking-wide">
                      {item.label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <a
              href={INSTAGRAM_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-teal text-navy-light text-sm font-semibold hover:bg-teal/90 transition-colors"
            >
              <ImageIcon className="size-4" />
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
