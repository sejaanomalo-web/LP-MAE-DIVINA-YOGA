import type { Metadata } from "next";
import { CorporatePortfolio } from "@/components/corporate/corporate-portfolio";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Para Empresas",
  description:
    "Portfólio da Mãe Divina para empresas: NR-1 & Saúde Mental, Mindfulness, Respiração consciente, Laborais com Yoga, Palestras e Roda da Vida.",
};

export default function EmpresasPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Mãe Divina para empresas"
        title="Porque o maior ativo das empresas são as pessoas."
        text="Palestras, práticas e experiências para apoiar equipes mais presentes, saudáveis e capazes de sustentar boas relações."
        image="/images/reinor-meditacao.jpg"
        imageAlt="Reinor sentado em meditação sobre o tapete, ao ar livre"
        position="center 30%"
        titleClassName="text-[3.2rem] sm:text-[4.6rem] lg:text-[6.4rem]"
      />

      <CorporatePortfolio showResults />
    </main>
  );
}
