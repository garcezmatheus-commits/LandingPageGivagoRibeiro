import type { Metadata } from "next";
import Link from "next/link";
import { HeartPulse, Landmark, ListChecks, Users } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Trilha } from "@/components/trilha";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { PainelEmendas } from "@/components/emendas/painel-emendas";
import { EXERCICIOS, formatarReais, resumoDoAno } from "@/lib/emendas";
import { MANDATO } from "@/lib/conteudo";

const ANO = 2026;

export const metadata: Metadata = {
  title: "Emendas impositivas",
  alternates: { canonical: "/emendas" },
  description:
    "Quanto o mandato do vereador Givago Ribeiro destinou em emendas impositivas no orçamento de Santa Maria, para quais áreas e para quem, com o documento oficial de cada uma.",
};

export default function PaginaDeEmendas() {
  const { lista, total, porArea, entidades } = resumoDoAno(ANO);
  const orgaos = new Set(lista.filter((e) => e.tipoBeneficiario === "prefeitura").map((e) => e.beneficiario)).size;
  const saude = porArea.find((a) => a.id === "saude");
  const emendasSaude = lista.filter((e) => e.area === "saude").sort((a, b) => b.valor - a.valor);

  const numeros = [
    { icone: Landmark, valor: formatarReais(total), rotulo: `destinados no orçamento de ${ANO}` },
    { icone: ListChecks, valor: String(lista.length), rotulo: "emendas apresentadas" },
    { icone: Users, valor: String(entidades), rotulo: `entidades da comunidade, além de ${orgaos} setores da Prefeitura` },
  ];

  return (
    <>
      <Header />
      <main id="conteudo">
        <section className="bg-primary pb-28 pt-32 md:pb-32 md:pt-40">
          <div className="container-custom px-4 md:px-8">
            <Trilha claro passos={[{ rotulo: "Emendas impositivas" }]} />
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Badge className="mb-3 bg-white/15 text-primary-foreground">Transparência do mandato</Badge>
                <h1 className="font-heading text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
                  Emendas <span className="text-accent">impositivas</span>
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-primary-foreground/85">
                  Cada real que o mandato indicou no orçamento de Santa Maria, para quem foi e o documento oficial de
                  cada emenda.
                </p>
              </div>

              <nav aria-label="Ano do orçamento" className="shrink-0">
                <ul className="inline-flex gap-1 rounded-2xl bg-white/10 p-1.5">
                  {EXERCICIOS.map((exercicio) =>
                    exercicio.ano === ANO ? (
                      <li key={exercicio.ano}>
                        <span
                          aria-current="page"
                          className="block rounded-xl bg-accent px-5 py-2.5 text-center font-heading font-bold text-accent-foreground"
                        >
                          {exercicio.ano}
                        </span>
                      </li>
                    ) : (
                      <li key={exercicio.ano}>
                        <span className="block rounded-xl px-5 py-2 text-center text-primary-foreground/70">
                          <span className="block font-heading font-bold">{exercicio.ano}</span>
                          <span className="block text-[0.65rem] uppercase tracking-wider">{exercicio.situacao}</span>
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <section className="relative z-10 -mt-16 md:-mt-20">
          <div className="container-custom px-4 md:px-8">
            <ul className="grid gap-4 md:grid-cols-3">
              {numeros.map(({ icone: Icone, valor, rotulo }) => (
                <li key={rotulo} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <Icone className="h-6 w-6 text-secondary" aria-hidden="true" />
                  <p className="mt-3 font-heading text-3xl font-bold text-foreground">{valor}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{rotulo}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="container-custom grid gap-6 px-4 md:px-8 lg:grid-cols-[1.4fr_1fr]">
            {saude && (
              <ScrollReveal>
                <article className="relative h-full overflow-hidden rounded-3xl bg-footer p-7 text-footer-foreground md:p-10">
                  <HeartPulse
                    className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-white/5"
                    aria-hidden="true"
                  />
                  <span className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                    Onde mais investimos
                  </span>
                  <h2 className="mt-4 font-heading text-3xl font-bold leading-tight md:text-4xl">
                    Metade das emendas foi para a saúde
                  </h2>
                  <p className="mt-3 max-w-xl text-footer-foreground/80">
                    {formatarReais(saude.valor)} em {saude.quantidade} emendas, do Pronto Atendimento ao bloco
                    cirúrgico do Hospital Casa de Saúde.
                  </p>

                  <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
                    {emendasSaude.map((e) => (
                      <li key={e.numero} className="flex items-baseline justify-between gap-4 py-3 text-sm">
                        <span>{e.titulo}</span>
                        <span className="shrink-0 font-heading font-bold text-accent">{formatarReais(e.valor)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <article className="h-full rounded-3xl border border-border bg-card p-7 md:p-10">
                <h2 className="font-heading text-2xl font-bold text-foreground">O que é emenda impositiva</h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Todo ano, cada vereador pode indicar como será usada uma parte do orçamento da cidade. É a emenda
                    impositiva: o vereador escolhe o destino e a Prefeitura tem a obrigação de executar, salvo
                    impedimento técnico.
                  </p>
                  <p>
                    A compra, a obra ou o repasse para a entidade é feito pela Prefeitura, ao longo do ano. Quando um
                    destino precisa mudar, o vereador apresenta um remanejamento, que também fica registrado na
                    Câmara.
                  </p>
                  <p>
                    Aqui estão as {lista.length} emendas do mandato para {ANO}, com os ajustes feitos até agora.
                  </p>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </section>

        <section className="pb-16 md:pb-24">
          <div className="container-custom px-4 md:px-8">
            <PainelEmendas emendas={lista} fatias={porArea} total={total} />

            <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              Fonte: textos originais das emendas do vereador Givago Ribeiro ao Projeto de Lei 10.128/2025 (orçamento
              de {ANO}), emendas modificativas e requerimentos de remanejamento, no portal legislativo da Câmara
              Municipal de Santa Maria. Consulta em 15/12/2026. Os valores são os destinados no orçamento; a execução
              é da Prefeitura.
            </p>
          </div>
        </section>

        <section className="bg-muted/30 py-16">
          <div className="container-custom px-4 text-center md:px-8">
            <h2 className="font-heading text-2xl font-bold">Sua entidade precisa de apoio?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Fale com o gabinete. As emendas são indicadas no fim de cada ano, quando a Câmara vota o orçamento do ano seguinte.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link href="/#contato">Falar com o gabinete</Link>
              </Button>
              <Button asChild variant="outline">
                <a href={`mailto:${MANDATO.email}`}>{MANDATO.email}</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
