import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Clock, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LinkContato } from "@/components/link-contato";
import { FICHA_CAMARA } from "@/lib/conteudo";

/**
 * Destaque da Lei do Mapa de Risco (7.171/2026), no mesmo formato do bloco do Xis.
 *
 * Cuidado factual: a lei institui o mapa, mas a plataforma depende de
 * regulamentação do Executivo. Não escrever que o mapa está no ar, e manter o
 * "poderá" do texto legal para os dados que ele reúne. Foto escolhida para a
 * arte do Mapa em 2026-12-19.
 */
export function MapaDeRiscoSection() {
  return (
    <section id="mapa-de-risco" className="py-16 md:py-24" aria-labelledby="mapa-titulo">
      <div className="container-custom px-4 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal className="lg:order-2">
            <h2
              id="mapa-titulo"
              className="text-balance font-heading text-4xl font-bold tracking-tight md:text-5xl"
            >
              Alagamento: agora é lei mapear as áreas de risco
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Do projeto de Givago nasceu a{" "}
              <strong className="text-foreground">Lei Municipal nº 7.171, de 24/06/2026</strong>, que
              institui o <strong className="text-foreground">Mapa Municipal de Risco Ambiental Urbano</strong>{" "}
              para identificar, monitorar e prevenir situações de risco em Santa Maria.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Pelo texto, o mapa poderá reunir pontos de descarte irregular, áreas de alagamento,
              drenagem obstruída e registros da Defesa Civil. A regulamentação cabe à Prefeitura.
            </p>
            <Badge className="mt-6 gap-1.5 bg-accent/30 py-1 text-accent-foreground">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Aguarda regulamentação da Prefeitura
            </Badge>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="px-6">
                <LinkContato assunto="Demanda do Bairro">Sua rua alaga? Avise o gabinete</LinkContato>
              </Button>
              <Button asChild size="lg" variant="outline" className="px-6">
                <a href={FICHA_CAMARA.mapaDeRisco} target="_blank" rel="noopener noreferrer">
                  Ver o projeto na Câmara
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="lg:order-1">
            <div className="foto-do-mandato overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/mapa-de-risco.webp"
                alt="Givago Ribeiro caminha ao lado de dois agentes da Defesa Civil em Santa Maria"
                width={1024}
                height={768}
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
