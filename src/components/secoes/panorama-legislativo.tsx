import { CheckCircle2, ChevronDown, Clock, ExternalLink } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PROJETOS_CONCLUIDOS,
  PROJETOS_EM_TRAMITE,
  PERFIL_CITTA,
  PRODUCAO_LEGISLATIVA,
  TODAS_AS_LEIS,
  type ProjetoDeLei,
} from "@/lib/conteudo";
import { Button } from "@/components/ui/button";
import { AcompanharProjeto } from "@/components/acompanhar-projeto";

/**
 * Os dois grupos não têm o mesmo peso: o que já foi aprovado é resultado, o
 * que está tramitando é promessa. A coluna dos concluídos vem primeiro e com
 * mais destaque visual; a dos em trâmite fica mais discreta.
 */

function Concluido({ projeto }: { projeto: ProjetoDeLei }) {
  return (
    <Card className="border-primary/25 bg-primary/[0.03]">
      <CardContent className="flex gap-4 pt-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="mb-1 flex flex-wrap items-center gap-2">
            <strong className="font-heading text-lg leading-snug">
              {projeto.chamada ?? projeto.titulo}
            </strong>
            <Badge className="shrink-0 bg-primary/10 text-primary">{projeto.numero.split("→").pop()?.trim()}</Badge>
          </span>
          <span className="block text-sm leading-relaxed text-muted-foreground">
            {projeto.situacao}
          </span>
        </span>
      </CardContent>
    </Card>
  );
}

function EmTramite({ projeto }: { projeto: ProjetoDeLei }) {
  return (
    <div className="flex gap-3 border-b border-border py-4 last:border-b-0">
      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium leading-snug">{projeto.chamada ?? projeto.titulo}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{projeto.numero}</span>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{projeto.situacao}</p>
        <AcompanharProjeto projeto={projeto} />
      </div>
    </div>
  );
}

export function PanoramaLegislativoSection() {
  return (
    <section id="leis" className="py-16 md:py-24" aria-labelledby="panorama-titulo">
      <div className="container-custom px-4 md:px-8">
        <ScrollReveal className="mb-12 text-center">
          <h2
            id="panorama-titulo"
            className="text-balance font-heading text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
          >
            Promessa não basta: acompanhe cada lei do mandato
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-muted-foreground">
            Desde {PRODUCAO_LEGISLATIVA.desde}, {PRODUCAO_LEGISLATIVA.leis} projetos do Givago viraram
            lei e outros {PRODUCAO_LEGISLATIVA.emTramitacao} ainda estão em andamento.
          </p>

          <Button asChild variant="outline" size="lg" className="mt-6">
            <a href={PERFIL_CITTA} target="_blank" rel="noopener noreferrer">
              Consultar na Câmara Municipal
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Perfil oficial no sistema legislativo da Câmara de Santa Maria
          </p>
        </ScrollReveal>

        <div className="grid items-start gap-10 lg:grid-cols-5">
          <ScrollReveal className="lg:col-span-3">
            <div className="mb-5 flex items-center gap-2">
              <h3 className="font-heading text-xl font-bold">Leis em destaque</h3>
            </div>
            <ul className="space-y-4">
              {PROJETOS_CONCLUIDOS.map((projeto) => (
                <li key={projeto.numero}>
                  <Concluido projeto={projeto} />
                </li>
              ))}
            </ul>

            <details className="group mt-4 rounded-2xl border border-border bg-card">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-6 font-medium text-primary [&::-webkit-details-marker]:hidden">
                Ver a lista das {TODAS_AS_LEIS.length} leis
                <ChevronDown
                  className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <ul className="border-t border-border px-6">
                {TODAS_AS_LEIS.map((lei) => (
                  <li key={lei.numero} className="border-b border-border py-3 last:border-b-0">
                    <span className="block font-medium leading-snug">{lei.nome}</span>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      Lei {lei.numero}, de {lei.data}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          </ScrollReveal>

          <ScrollReveal delay={100} className="lg:col-span-2">
            <div className="mb-2 flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-muted-foreground">
                Ainda em andamento
              </h3>
            </div>
            <div className="rounded-2xl border border-border bg-card px-5 shadow-soft">
              {PROJETOS_EM_TRAMITE.map((projeto) => (
                <EmTramite key={projeto.numero} projeto={projeto} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
