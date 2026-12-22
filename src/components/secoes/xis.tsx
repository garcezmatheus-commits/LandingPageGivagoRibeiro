import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FICHA_CAMARA } from "@/lib/conteudo";

/**
 * Lei da Cidade do Xis — única com documentação primária completa no acervo
 * (PL e lei sancionada em PDF), por isso ganha destaque com foto em vez de
 * entrar só como linha no Panorama Legislativo.
 *
 * Cuidado factual já registrado no projeto: a denominação legal é "Cidade do
 * Xis". "Capital do xis" é chamada criativa usada em peças de divulgação e
 * não pode aparecer aqui como se fosse o título da lei.
 */
export function XisSection() {
  return (
    <section id="lei-do-xis" className="bg-muted/30 py-16 md:py-24" aria-labelledby="xis-titulo">
      <div className="container-custom px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <h2
              id="xis-titulo"
              className="text-balance font-heading text-4xl font-bold tracking-tight md:text-5xl"
            >
              Tradição de Santa Maria: a Cidade do Xis virou lei
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Em 2023, Givago apresentou o Projeto de Lei nº 9.715/2023, que denomina
              Santa Maria como <strong className="text-foreground">&ldquo;Cidade do Xis&rdquo;</strong> e
              institui o Festival do Xis no calendário oficial de eventos do município.
              Aprovado na Câmara, o projeto foi sancionado como{" "}
              <strong className="text-foreground">Lei Municipal nº 6.879, em 26/03/2024</strong>.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A tradição segue viva: o 4º Festival Nacional do Xis aconteceu de 13 a
              15 de novembro de 2026, na Gare, evento que a lei do mandato ajudou a
              colocar no calendário da cidade.
            </p>
            <Button asChild size="lg" variant="outline" className="mt-6 px-6">
              <a href={FICHA_CAMARA.cidadeDoXis} target="_blank" rel="noopener noreferrer">
                Ver o projeto na Câmara
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="foto-do-mandato overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/festival-do-xis.webp"
                alt="Sanduíche gigante preparado no Festival do Xis, em Santa Maria"
                width={1225}
                height={816}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={70}
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
