import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { corporateResults, corporateSolutions } from "@/data/corporate";
import { whatsappUrl } from "@/lib/whatsapp";

export const corporateProposalUrl = whatsappUrl("Olá, Reinor! Quero receber uma proposta de ações da Mãe Divina para minha empresa.");

export function CorporatePortfolio({ showResults = false }: { showResults?: boolean }) {
  return (
    <section id="portfolio" className="scroll-mt-20 bg-paper py-24 md:py-36">
      <div className="content-shell">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">Portfólio</p>
            <h2 className="display-title mt-6 text-[3.4rem] sm:text-[4.8rem] lg:text-[6.4rem]">Cuidado que cabe na rotina da empresa.</h2>
            <p className="mt-8 max-w-2xl text-sm leading-8 text-ink-soft">
              Pessoas bem cuidadas sustentam equipes mais presentes, saudáveis e criativas. Por isso, unimos Yoga, meditação, educação em saúde mental e Segurança do Trabalho em ações desenhadas a partir do contexto real de cada organização — sem fórmulas prontas.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="bg-[#e4c1a8] px-5 py-6 sm:px-8 md:py-8">
            <ol className="border-t border-ink/15">
              {corporateSolutions.map((item) => (
                <li key={item.slug} className="border-b border-ink/15">
                  <Link href={`#${item.slug}`} className="group flex items-center gap-5 py-4">
                    <span className="w-9 shrink-0 font-display text-xl text-terracotta">{item.numeral}</span>
                    <span className="flex-1 font-display text-2xl text-ink transition-colors group-hover:text-terracotta md:text-[1.7rem]">{item.title}</span>
                    <ArrowRight size={16} className="shrink-0 text-ink/35 transition group-hover:translate-x-1 group-hover:text-terracotta" />
                  </Link>
                </li>
              ))}
            </ol>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20 max-w-3xl">
          <div className="space-y-6 text-sm leading-8 text-ink-soft">
            <p>
              A adequação à NR-01 não deve ser vista apenas como uma obrigação legal, mas como uma <strong className="font-semibold text-ink">DECISÃO ESTRATÉGICA</strong> de negócios.
            </p>
            <p>
              Dados da Organização Mundial da Saúde (OMS) apontam que depressão e ansiedade geram perdas globais superiores a US$ 1 trilhão por ano em produtividade.
            </p>
          </div>
          <p className="my-10 border-l-2 border-terracotta pl-6 font-display text-[2.2rem] font-medium leading-[1.1] text-terracotta md:text-[2.8rem]">
            E você, sabe quanto sua empresa está deixando de faturar?
          </p>
          <div className="space-y-6 text-sm leading-8 text-ink-soft">
            <p>
              Empresas que identificam, monitoram e controlam os riscos psicossociais reduzem passivos trabalhistas, melhoram o clima organizacional, aumentam a produtividade e fortalecem sua reputação perante o mercado.
            </p>
            <p>
              Para ajudar os empresários a se adequar às Normas Legais de SST (Segurança e Saúde do Trabalho), a Mãe Divina Yoga apresenta um <strong className="font-semibold text-ink">PORTFÓLIO</strong> com <strong className="font-semibold text-ink">PLANOS DE AÇÃO</strong> validados e estratégicos para cada empresa.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 bg-paper-warm p-5 md:grid-cols-2 lg:grid-cols-3">
          {corporateSolutions.map((item, index) => (
            <Reveal key={item.slug} delay={(index % 3) * 0.06} id={item.slug} className="scroll-mt-28">
              <article className="group flex h-full flex-col overflow-hidden border border-ink/12 bg-[#fffaf5]">
                <Link href={`/empresas/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden>
                  <Image
                    src={(item.cardImage ?? item.image).src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: (item.cardImage ?? item.image).position ?? "center" }}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <span className="font-display text-xl text-terracotta">{item.numeral}</span>
                  <h3 className="mt-4 font-display text-[2.2rem] font-medium leading-[1.02] md:text-[2.5rem]">{item.title}</h3>
                  <p className="mt-5 flex-1 text-[0.8125rem] leading-7 text-ink-soft">{item.summary}</p>
                  <Link
                    href={`/empresas/${item.slug}`}
                    className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 self-start border border-terracotta/35 px-5 text-[0.65rem] font-bold uppercase text-terracotta transition-colors hover:bg-terracotta hover:text-white"
                  >
                    Conhecer <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-[0.65rem] leading-5 text-ink/50">
          As ações de Yoga e bem-estar são complementares e não substituem inventário de riscos, avaliação técnica, acompanhamento clínico ou demais obrigações de Saúde e Segurança do Trabalho.
        </p>

        {showResults ? <CorporateResults /> : null}

        <CorporateCta className="mt-16" />
      </div>
    </section>
  );
}

const resultNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

function CorporateResults() {
  return (
    <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <Reveal>
        <p className="eyebrow">Resultados para a empresa</p>
        <h2 className="display-title mt-6 text-[2.8rem] sm:text-[3.6rem] lg:text-[4.4rem]">O que muda quando as pessoas são cuidadas.</h2>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="bg-[#e4c1a8] px-5 py-6 sm:px-8 md:py-8">
          <ol className="border-t border-ink/15">
            {corporateResults.map((result, index) => (
              <li key={result} className="flex items-center gap-5 border-b border-ink/15 py-4">
                <span className="w-9 shrink-0 font-display text-xl text-terracotta">{resultNumerals[index]}</span>
                <span className="flex-1 font-display text-2xl text-ink md:text-[1.7rem]">{result}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </div>
  );
}

export function CorporateCta({ className = "" }: { className?: string }) {
  return (
    <div id="contato-empresas" className={`flex flex-col gap-8 bg-forest p-8 text-white md:flex-row md:items-center md:justify-between md:p-12 ${className}`}>
      <div>
        <p className="text-[0.62rem] font-semibold uppercase text-gold">Próximo passo</p>
        <p className="mt-3 max-w-2xl font-display text-4xl font-medium leading-[1.05] text-[#fffaf5] md:text-5xl">Conte: como podemos ajudar sua empresa a continuar crescendo?</p>
      </div>
      <a href={corporateProposalUrl} target="_blank" rel="noreferrer" className="button-light shrink-0">Solicitar proposta <MessageCircle size={16} /></a>
    </div>
  );
}
