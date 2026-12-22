import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CorporateCta } from "@/components/corporate/corporate-portfolio";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { VideoLinkSection } from "@/components/ui/video-link-section";
import { corporateSolutions, getCorporateSolution, solutionVideo } from "@/data/corporate";
import { whatsappUrl } from "@/lib/whatsapp";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return corporateSolutions.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCorporateSolution(slug);
  return {
    title: item ? `${item.title} · Para Empresas` : "Para Empresas",
    description: item?.summary ?? "Soluções da Mãe Divina para empresas.",
  };
}

export default async function CorporateSolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getCorporateSolution(slug);
  if (!item) notFound();

  const index = corporateSolutions.findIndex((entry) => entry.slug === item.slug);
  const next = corporateSolutions[(index + 1) % corporateSolutions.length];
  const others = corporateSolutions.filter((entry) => entry.slug !== item.slug);
  const hero = item.heroImage ?? item.image;
  const gallery = [item.galleryCover ?? item.image, ...item.gallery];

  return (
    <main id="conteudo">
      <PageHero
        eyebrow={`Portfólio · ${item.numeral}`}
        title={item.title}
        text={item.hideHeroTagline ? undefined : item.heroTagline ?? item.tagline}
        image={hero.src}
        imageAlt={hero.alt}
        position={hero.position}
        titleClassName="text-[3.4rem] sm:text-[4.8rem] lg:text-[7rem]"
      />

      <VideoLinkSection video={solutionVideo(item)} />

      <section className="bg-paper py-24 md:py-32">
        <div className="content-shell">
          <Link href="/empresas#portfolio" className="inline-flex items-center gap-2 text-[0.65rem] font-bold uppercase text-terracotta">
            <ArrowLeft size={14} /> Voltar ao portfólio
          </Link>

          <div className="mt-12 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <p className="eyebrow">O que é</p>
              <p className="mt-7 font-display text-4xl leading-[1.08] text-terracotta md:text-5xl">{item.tagline}</p>
              <div className="mt-9 space-y-6 text-[0.9625rem] leading-8 text-ink-soft">
                {item.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="border border-ink/12 bg-[#fffaf5] p-7 md:p-10">
              <p className="text-[0.62rem] font-semibold uppercase text-terracotta">Para quem</p>
              <p className="mt-4 text-sm leading-7 text-ink">{item.forWhom}</p>
              <p className="mt-9 text-[0.62rem] font-semibold uppercase text-terracotta">Formatos</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.formats.map((format) => (
                  <li key={format} className="border border-ink/15 px-3 py-2 text-xs text-ink-soft">{format}</li>
                ))}
              </ul>
              <a
                href={whatsappUrl(`Olá, Reinor! Quero saber mais sobre “${item.title}” para minha empresa.`)}
                target="_blank"
                rel="noreferrer"
                className="button-primary mt-10 !bg-forest"
              >
                Falar sobre {item.title} <MessageCircle size={15} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="content-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <h2 className="eyebrow">Benefícios para toda a equipe</h2>
            <ul className="mt-10 border-t border-ink/15">
              {item.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4 border-b border-ink/15 py-5 text-sm leading-6 text-ink">
                  <Check size={17} className="mt-1 shrink-0 text-terracotta" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
          {item.mosaic ? (
            <Reveal delay={0.08} className="relative">
              <div className="grid grid-flow-dense grid-cols-4 gap-1.5 sm:grid-cols-6">
                {item.mosaic.photos.map((photo, photoIndex) => (
                  <div
                    key={photo.src}
                    className={`relative overflow-hidden ${[0, 7, 10].includes(photoIndex) ? "col-span-2 row-span-2" : "aspect-square"}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 34vw, 20vw"
                      className="object-cover"
                      style={{ objectPosition: photo.position ?? "center" }}
                    />
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 border border-gold/40 bg-forest/90 px-7 py-6 text-center shadow-[0_30px_80px_-30px_rgba(19,30,24,0.8)] backdrop-blur-sm md:px-10 md:py-8">
                <p className="text-[0.62rem] font-semibold uppercase text-gold">{item.mosaic.stat.prefix}</p>
                <p className="mt-1 font-display text-6xl font-medium leading-none text-[#fffaf5] md:text-7xl">{item.mosaic.stat.value}</p>
                <p className="mt-3 text-[0.68rem] font-semibold uppercase text-[#fffaf5]/85">{item.mosaic.stat.label}</p>
              </div>
            </Reveal>
          ) : (
            <Reveal delay={0.08} className="grid grid-cols-2 gap-4">
              {gallery.map((photo, photoIndex) => {
                const isWide = photoIndex === 0 && gallery.length % 2 === 1;

                return (
                  <div
                    key={`${photo.src}-${photoIndex}`}
                    className={`relative overflow-hidden ${isWide ? "col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={isWide ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                      className="object-cover"
                      style={{ objectPosition: photo.position ?? "center" }}
                    />
                  </div>
                );
              })}
            </Reveal>
          )}
        </div>
      </section>

      {item.highlight ? (
        <section className="bg-terracotta py-24 text-white md:py-32">
          <div className="content-shell">
            <Reveal>
              <p className="eyebrow !text-gold">{item.highlight.eyebrow}</p>
              <h2 className="display-title mt-6 max-w-4xl text-[3rem] text-[#fffaf5] sm:text-[4.2rem] lg:text-[5.6rem]">{item.highlight.title}</h2>
            </Reveal>
            <div className={`mt-14 grid gap-5 ${item.highlight.items.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {item.highlight.items.map((entry, entryIndex) => (
                <Reveal key={entry.title} delay={Math.min(entryIndex, 5) * 0.06} className="border border-white/20 p-7">
                  <span className="text-[0.6rem] text-white/45">{String(entryIndex + 1).padStart(2, "0")}</span>
                  {entry.text ? (
                    <>
                      <h3 className="mt-8 font-display text-3xl font-semibold text-[#fffaf5]">{entry.title}</h3>
                      <p className="mt-4 text-[0.8125rem] leading-7 text-white/70">{entry.text}</p>
                    </>
                  ) : (
                    <h3 className="mt-6 font-display text-2xl font-semibold leading-snug text-[#fffaf5]">{entry.title}</h3>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper py-24 md:py-32">
        <div className="content-shell">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Portfólio</p>
              <h2 className="display-title mt-5 text-[2.8rem] sm:text-[3.6rem] lg:text-[4.4rem]">Conheça as outras ações.</h2>
            </div>
            <Link href={`/empresas/${next.slug}`} className="inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase text-terracotta">
              Próximo: {next.title} <ArrowRight size={15} />
            </Link>
          </Reveal>
          <ul className="mt-12 grid border-t border-ink/15 md:grid-cols-2 md:gap-x-10">
            {others.map((entry) => (
              <li key={entry.slug} className="border-b border-ink/15">
                <Link href={`/empresas/${entry.slug}`} className="group flex items-center gap-5 py-5">
                  <span className="w-9 shrink-0 font-display text-xl text-terracotta">{entry.numeral}</span>
                  <span className="flex-1 font-display text-2xl text-ink transition-colors group-hover:text-terracotta">{entry.title}</span>
                  <ArrowRight size={16} className="shrink-0 text-ink/35 transition group-hover:translate-x-1 group-hover:text-terracotta" />
                </Link>
              </li>
            ))}
          </ul>
          <CorporateCta className="mt-16" />
        </div>
      </section>
    </main>
  );
}
