import { ArrowUpRight, Play } from "lucide-react";
import Image from "next/image";
import type { VideoLink } from "@/data/media";
import { Reveal } from "@/components/ui/reveal";

export function VideoLinkSection({ video }: { video: VideoLink }) {
  if (video.src) return <VideoPlayerSection video={video} src={video.src} />;
  if (!video.href) return null;

  return (
    <section aria-label={video.title} className="bg-paper pt-20 md:pt-28">
      <div className="content-shell">
        <Reveal>
          <a
            href={video.href}
            target="_blank"
            rel="noreferrer"
            className="group grid overflow-hidden border border-ink/12 bg-[#fffaf5] shadow-[0_30px_80px_-48px_rgba(36,55,45,0.55)] md:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="relative aspect-video overflow-hidden bg-forest">
              <Image
                src={video.poster}
                alt={video.posterAlt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
                style={{ objectPosition: video.posterPosition ?? "center" }}
              />
              <div className="absolute inset-0 bg-[rgba(19,30,24,0.38)] transition group-hover:bg-[rgba(19,30,24,0.28)]" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/15 text-[#fffaf5] backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:bg-white/25">
                <Play size={28} strokeWidth={1.4} className="translate-x-0.5" fill="currentColor" />
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
              <p className="eyebrow">{video.eyebrow}</p>
              <p className="mt-5 font-display text-3xl leading-[1.08] text-ink md:text-4xl lg:text-5xl">{video.title}</p>
              <p className="mt-5 text-[0.9rem] leading-7 text-ink-soft">{video.text}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase text-terracotta">
                Assistir ao vídeo <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function VideoPlayerSection({ video, src }: { video: VideoLink; src: string }) {
  return (
    <section aria-label={video.title} className="bg-paper pt-20 md:pt-28">
      <div className="content-shell">
        <Reveal>
          <div className="grid overflow-hidden border border-ink/12 bg-[#fffaf5] shadow-[0_30px_80px_-48px_rgba(36,55,45,0.55)] md:grid-cols-[minmax(0,22rem)_1fr] md:items-center">
            <div className="bg-forest">
              <video
                src={src}
                poster={video.poster}
                controls
                playsInline
                preload="metadata"
                className="mx-auto block aspect-[9/16] w-full max-w-[calc(78vh*9/16)] object-cover md:max-w-none"
              >
                Seu navegador não reproduz este vídeo.
              </video>
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10 lg:p-14">
              <p className="eyebrow">{video.eyebrow}</p>
              <p className="mt-5 font-display text-3xl leading-[1.08] text-ink md:text-4xl lg:text-5xl">{video.title}</p>
              <p className="mt-5 text-[0.9rem] leading-7 text-ink-soft">{video.text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
