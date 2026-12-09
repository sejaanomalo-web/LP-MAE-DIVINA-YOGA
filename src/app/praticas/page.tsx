import type { Metadata } from "next";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { VideoLinkSection } from "@/components/ui/video-link-section";
import { praticasVideo } from "@/data/media";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Hatha Yoga e Nossas Práticas",
  description: "História do Yoga, caminho, asanas e benefícios das práticas da Mãe Divina Yôga.",
};

const benefits = [
  "Mais mobilidade, força e consciência corporal",
  "Alívio de tensões e melhor relação com o estresse",
  "Qualidade do sono e capacidade de desacelerar",
  "Equilíbrio, postura e propriocepção",
  "Foco, clareza e presença na vida cotidiana",
  "Um espaço regular de autocuidado e escuta",
];

export default function PraticasPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Hatha Yoga"
        title="Prática é caminho."
        text="Uma tradição viva que integra corpo, respiração, atenção e presença, respeitando todos os corpos e momentos de vida."
        image="/images/postura-guerreiro.jpg"
        imageAlt="Alunos na postura do guerreiro durante aula na Mãe Divina"
        position="center 35%"
      />

      <VideoLinkSection video={praticasVideo} />

      <section id="historia" className="bg-paper py-24 md:py-36">
        <div className="content-shell grid gap-14 lg:grid-cols-[0.65fr_1.35fr]">
          <Reveal>
            <span className="eyebrow">01 · História</span>
            <p className="mt-8 font-display text-4xl leading-[1.08] text-terracotta md:text-5xl">Uma tradição antiga, uma experiência sempre presente.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display-title text-[2.4rem] sm:text-[3rem] lg:text-[3.5rem]">O Yoga atravessa séculos porque continua fazendo sentido no corpo.</h2>
            <div className="mt-9 grid gap-7 text-sm leading-8 text-ink-soft md:grid-cols-2 md:text-base md:leading-8 lg:text-[1.0625rem] lg:leading-9">
              <p>O Yoga se desenvolveu na Índia como um conjunto amplo de caminhos de investigação da consciência. Filosofia, ética, meditação, respiração e disciplina corporal foram se encontrando em diferentes escolas e períodos.</p>
              <p>O Hatha Yoga dá atenção especial ao corpo e à energia como meios de transformação. Na Mãe Divina, essa tradição é oferecida com linguagem acessível, adaptações e cuidado com a singularidade de cada aluno.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="caminho" className="bg-terracotta py-24 text-white md:py-36">
        <div className="content-shell">
          <Reveal className="max-w-4xl">
            <span className="eyebrow !text-gold">02 · Caminho</span>
            <h2 className="display-title mt-6 text-[3.5rem] text-[#fffaf5] sm:text-[5rem] lg:text-[7.5rem]">Muito além da flexibilidade.</h2>
            <p className="mt-7 max-w-2xl text-sm leading-8 text-white/72">O tapete é um laboratório: percebemos hábitos, treinamos presença e aprendemos a responder com mais consciência. O que se pratica em aula é levado para a vida, na forma como o ser humano se relaciona consigo, com o mundo e com as pessoas.</p>
          </Reveal>
          <div className="mt-16 grid border-y border-white/20 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Yamas e Niyamas",
                text: "Ética e autodisciplina",
                description:
                  "São os dez preceitos éticos e de autodisciplina que formam os dois primeiros passos dos oito ramos do Yoga nos Yoga Sutras de Patañjali. Eles servem como base moral e interna antes de avançar para posturas físicas (asanas), respiração e meditação. E se refletem nas ações e escolhas (Karma Yoga) que fazemos também em sociedade. Uma atitude de respeito por si mesmo, pelo outro e pelo meio ambiente.",
              },
              {
                title: "Asana",
                text: "A arte de habitar o corpo",
                description:
                  "São posturas psicofísicas de permanência ou em movimento. A palavra vem do sânscrito e significa originalmente “assento” ou “postura”. Trabalham a propriocepção, a capacidade de perceber sua posição, movimento e lugar no espaço, exigindo do praticante autocontrole e força moderada, e levando, ao final da prática, a um estado elevado de atenção. Despertam o foco sobre si mesmo e uma autoinvestigação sobre sua verdadeira essência.",
              },
              {
                title: "Pranayama",
                text: "Refinar a respiração",
                description:
                  "Prática do Yoga que consiste no controle, na expansão e na condução consciente da respiração, com o objetivo de harmonizar o corpo, a mente e a energia vital. No sânscrito, Prana significa energia vital, enquanto Ayama é expansão ou regulação.",
              },
              {
                title: "Pratyahara",
                text: "Voltar a atenção para dentro",
                description:
                  "Redução da distração causada pelos estímulos externos para voltar a atenção para dentro. É o primeiro passo do processo meditativo. Parado ou em movimento, o foco total está em não reagir aos estímulos externos e internos, para uma absorção dos sentidos em si mesmo.",
              },
              {
                title: "Dharana",
                text: "Fixar a atenção",
                description:
                  "É o ato de prender ou fixar a atenção da mente a um único objeto, lugar ou ideia, sem deixar que ela se disperse (ekagrata). A atenção plena e dirigida na qual o indivíduo é apenas observador.",
              },
              {
                title: "Dhyana",
                text: "Cultivar a presença consciente",
                description:
                  "Dhyana (ध्यान) é uma palavra em sânscrito que significa meditação, contemplação profunda ou estado de consciência meditativa. Existem várias formas de meditação, mas o objetivo é um só: plena atenção consciente, o estado de presença do que você é.",
              },
              {
                title: "Samadhi",
                text: "Estado elevado de consciência",
                description:
                  "Conhecido por vários nomes em diversas tradições, esse é o estágio mais avançado da consciência humana. Estado de profunda integração e quietude mental em que a consciência se unifica ao objeto de contemplação. É o momento em que o Ser se realiza em si mesmo, como caminho, meio e fim, e o entendimento intelectual se une à intuição e aos sentidos e o humano encontra sua divindade.",
              },
              {
                title: "Integração",
                text: "Levar a prática à vida",
                description:
                  "Os elementos do Yoga que trabalhamos na Mãe Divina são integrados para que possam ser aplicados no cotidiano, levando mais consciência às ações práticas e às escolhas de cada pessoa, tendo como resultado uma vida mais plena, livre e feliz.",
              },
            ].map(({ title, text, description }, index) => (
              <Reveal key={title} delay={(index % 4) * 0.08} className="border-b border-white/15 py-8 sm:border-r sm:px-7 lg:last:border-r-0">
                <span className="text-[0.6rem] text-white/38">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 font-display text-3xl font-semibold">{title}</h3>
                <p className="mt-2 text-xs text-white/55">{text}</p>
                <p className="mt-5 text-[0.8rem] leading-6 text-white/78">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="asanas" className="bg-sand py-24 md:py-36">
        <div className="content-shell grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal className="relative min-h-[520px] overflow-hidden md:min-h-[700px]">
            <Image src="/images/asanas-carol.jpg" alt="Carol na postura do barco com as mãos nos pés, sobre o tapete ao ar livre" fill sizes="(max-width: 1024px) 100vw, 52vw" className="object-cover object-[center_45%]" />
          </Reveal>
          <Reveal delay={0.08}>
            <span className="eyebrow">03 · Propósito</span>
            <h2 className="display-title mt-6 text-[3.3rem] sm:text-[4.6rem] lg:text-[6.5rem]">Firmeza sem rigidez. Suavidade sem ausência.</h2>
            <p className="body-copy mt-8">As posturas são propostas com permanência e fluidez, sempre integradas à respiração. Variações, apoios e pausas fazem parte da prática. O objetivo não é reproduzir uma forma perfeita, mas perceber com mais qualidade o corpo real que está ali.</p>
            <Link href="/#aula-gratis" className="button-primary mt-9">Experimentar uma aula <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section id="beneficios" className="bg-forest py-24 text-white md:py-36">
        <div className="content-shell grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <span className="eyebrow !text-gold">04 · Benefícios</span>
            <h2 className="display-title mt-6 text-[3.4rem] text-[#fffaf5] sm:text-[4.6rem] lg:text-[6.5rem]">Mudanças que se percebem por dentro e por fora.</h2>
            <p className="mt-7 text-xs leading-6 text-white/58">Os efeitos variam para cada pessoa e dependem da regularidade, do momento de vida e das necessidades individuais.</p>
          </Reveal>
          <div className="border-t border-white/20">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit} delay={index * 0.05} className="flex items-center gap-5 border-b border-white/15 py-6">
                <Check size={17} className="shrink-0 text-gold" />
                <p className="font-display text-2xl font-medium text-[#fffaf5] md:text-3xl">{benefit}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <Reveal className="content-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-display text-4xl font-medium leading-[1.05] md:text-5xl">A prática começa com uma respiração e uma decisão.</p>
          <a href={whatsappUrl("Olá! Quero encontrar a melhor turma de Hatha Yoga para mim.")} target="_blank" rel="noreferrer" className="button-primary shrink-0">Encontrar minha turma <MessageCircle size={16} /></a>
        </Reveal>
      </section>
    </main>
  );
}
