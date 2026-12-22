import Image from "next/image";
import { ChevronDown, GraduationCap, Landmark, Gavel } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { TRAJETORIA } from "@/lib/conteudo";

const EXPERIENCIA = [
  { titulo: "Formação Acadêmica", Icone: GraduationCap, itens: TRAJETORIA.formacao, cor: "text-primary", bg: "bg-primary/10", ponto: "bg-primary" },
  { titulo: "Gestão Pública", Icone: Landmark, itens: TRAJETORIA.gestao, cor: "text-secondary", bg: "bg-secondary/10", ponto: "bg-secondary" },
  { titulo: "Atuação Legislativa", Icone: Gavel, itens: TRAJETORIA.legislativa, cor: "text-accent-foreground", bg: "bg-accent/30", ponto: "bg-accent" },
];

export function ApresentacaoSection() {
  return (
    <section id="apresentacao" className="bg-muted/30 py-16 md:py-24" aria-labelledby="apresentacao-titulo">
      <div className="container-custom px-4 md:px-8">
        <ScrollReveal className="mb-14 text-center">
          <h2 id="apresentacao-titulo" className="text-balance font-heading text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Encontrou o bairro parado e decidiu mudar: de atleta a vereador
          </h2>
          <p className="mt-3 text-muted-foreground">
            Uma jornada de raízes, disciplina e compromisso com Santa Maria
          </p>
        </ScrollReveal>

        <div className="mb-12 grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal>
            <Badge className="mb-3">Origem e Raízes</Badge>
            <h3 className="mb-4 font-heading text-2xl font-bold">
              Nascido no Campestre, Comprometido com Santa Maria
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              Nascido e criado no bairro Campestre, Givago Ribeiro tem uma relação visceral com a
              região. Estudou na escola municipal Hylda Vasconcellos e iniciou sua carreira na
              canoagem por meio de um projeto social na barragem do Campestre, experiência que
              moldou sua visão sobre o poder transformador do esporte e da natureza.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="foto-do-mandato overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/givago-origens.webp"
                alt="Givago Ribeiro no bairro Campestre de Santa Maria"
                width={600}
                height={400}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={70}
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="mb-12 grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal delay={100} className="lg:order-2">
            <Badge className="mb-3">Atleta e Educador</Badge>
            <h3 className="mb-4 font-heading text-2xl font-bold">
              Disciplina de Atleta, Visão de Gestor
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              Como atleta de canoagem, representou o Brasil em cinco campeonatos mundiais e alcançou
              a <strong className="text-foreground">10ª posição no ranking mundial em 2009</strong>.
              Competir em mais de 20 países ampliou sua bagagem cultural e seu entendimento de
              políticas bem-sucedidas em educação, esporte, meio ambiente e desenvolvimento urbano.
            </p>
          </ScrollReveal>

          <ScrollReveal className="lg:order-1">
            <div className="foto-do-mandato overflow-hidden rounded-2xl shadow-soft">
              <Image
                src="/images/givago-atleta.webp"
                alt="Givago Ribeiro como atleta de canoagem"
                width={600}
                height={400}
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={70}
                className="h-auto w-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>

        <details className="group rounded-2xl border border-border bg-card">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-6 font-medium text-primary [&::-webkit-details-marker]:hidden">
            Ler a trajetória completa, com formação e cargos
            <ChevronDown
              className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-border p-6 md:p-8">
            <div className="mb-8 max-w-[70ch] space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              Sua trajetória carrega a autenticidade de quem conhece, por dentro, as dualidades
              locais: uma riqueza natural extraordinária, contrastando com desafios socioeconômicos
              reais. É a partir dessas raízes que Givago estrutura um olhar técnico, humano e focado
              em soluções para Santa Maria.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              A passagem do esporte para a gestão foi uma evolução natural: a mesma disciplina, metas
              claras e trabalho em equipe que levaram ao alto rendimento hoje orientam sua forma de
              governar, com planejamento, indicadores e resultados.
            </p>
            </div>
        <ul className="grid gap-8 md:grid-cols-3">
          {EXPERIENCIA.map((bloco) => (
            <li key={bloco.titulo}>
                <div>
                    <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full ${bloco.bg}`}>
                      <bloco.Icone className={`h-5 w-5 ${bloco.cor}`} aria-hidden="true" />
                    </div>
                    <h4 className="mb-3 font-heading text-lg font-bold">{bloco.titulo}</h4>
                    <ul className="space-y-2">
                      {bloco.itens.map((item) => (
                        <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${bloco.ponto}`} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                </div>
            </li>
          ))}
        </ul>
          </div>
        </details>
      </div>
    </section>
  );
}
