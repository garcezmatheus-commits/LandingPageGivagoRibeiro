"use client";

import * as React from "react";
import { Building2, ExternalLink, History, Search, X } from "lucide-react";
import { AREAS, PORTAL_TEXTO, formatarReais, type AreaEmenda, type Emenda } from "@/lib/emendas";
import { cn } from "@/lib/utils";

interface FatiaArea {
  id: AreaEmenda;
  rotulo: string;
  cor: string;
  valor: number;
  quantidade: number;
  parte: number;
}

const COR: Record<AreaEmenda, string> = Object.fromEntries(AREAS.map((a) => [a.id, a.cor])) as Record<
  AreaEmenda,
  string
>;
const ROTULO: Record<AreaEmenda, string> = Object.fromEntries(AREAS.map((a) => [a.id, a.rotulo])) as Record<
  AreaEmenda,
  string
>;

const porcentagem = (parte: number) =>
  (parte * 100).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";

/** Tira acento e caixa para a busca achar "saude" em "Saúde". */
const normalizar = (texto: string) =>
  texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function Rosca({ fatias, total, ativa }: { fatias: FatiaArea[]; total: number; ativa: AreaEmenda | null }) {
  const raio = 70;
  const circunferencia = 2 * Math.PI * raio;
  let acumulado = 0;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[15rem]">
      <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="90" cy="90" r={raio} fill="none" stroke="var(--color-muted)" strokeWidth="22" />
        {fatias.map((fatia) => {
          const tamanho = fatia.parte * circunferencia;
          const deslocamento = -acumulado;
          acumulado += tamanho;
          return (
            <circle
              key={fatia.id}
              cx="90"
              cy="90"
              r={raio}
              fill="none"
              stroke={fatia.cor}
              strokeWidth={ativa === fatia.id ? 26 : 22}
              strokeDasharray={`${Math.max(tamanho - 1.5, 0)} ${circunferencia}`}
              strokeDashoffset={deslocamento}
              className="transition-[stroke-width,opacity] duration-300"
              style={{ opacity: ativa && ativa !== fatia.id ? 0.25 : 1 }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[0.65rem] font-semibold uppercase tracking-widest text-muted-foreground">
          Total destinado
        </span>
        <span className="font-heading text-lg font-bold leading-tight text-foreground md:text-xl">
          {formatarReais(total)}
        </span>
      </div>
    </div>
  );
}

function CartaoEmenda({ emenda }: { emenda: Emenda }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-6">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs">
        <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 font-semibold uppercase tracking-wide text-foreground">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COR[emenda.area] }} aria-hidden="true" />
          {ROTULO[emenda.area]}
        </span>
        <span className="font-medium text-muted-foreground">Emenda nº {emenda.numero}</span>
      </div>

      <h3 className="font-heading text-lg font-bold leading-snug text-foreground">{emenda.titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{emenda.objeto}</p>

      {emenda.nota && (
        <p className="mt-3 flex gap-2 rounded-xl bg-accent/15 px-3 py-2 text-xs leading-relaxed text-accent-foreground">
          <History className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {emenda.nota}
        </p>
      )}

      <div className="mt-auto pt-5">
        <div className="flex items-start gap-2 border-t border-border pt-4 text-sm font-medium text-foreground">
          <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          {emenda.beneficiario}
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <a
            href={`${PORTAL_TEXTO}${emenda.idPortal}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary underline-offset-4 hover:underline"
          >
            Documento oficial
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">(abre o portal da Câmara em nova aba)</span>
          </a>
          <span className="font-heading text-xl font-bold text-primary">{formatarReais(emenda.valor)}</span>
        </div>
      </div>
    </article>
  );
}

export function PainelEmendas({
  emendas,
  fatias,
  total,
}: {
  emendas: Emenda[];
  fatias: FatiaArea[];
  total: number;
}) {
  const [area, setArea] = React.useState<AreaEmenda | null>(null);
  const [busca, setBusca] = React.useState("");

  const termo = normalizar(busca.trim());
  const visiveis = emendas
    .filter((e) => !area || e.area === area)
    .filter(
      (e) =>
        !termo ||
        normalizar(`${e.titulo} ${e.objeto} ${e.beneficiario} ${e.numero} ${ROTULO[e.area]}`).includes(termo)
    )
    .sort((a, b) => b.valor - a.valor);
  const somaVisivel = visiveis.reduce((s, e) => s + e.valor, 0);
  const filtrando = area !== null || termo !== "";

  const limpar = () => {
    setArea(null);
    setBusca("");
  };

  return (
    <>
      <section aria-labelledby="titulo-distribuicao" className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
        <h2 id="titulo-distribuicao" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
          Para onde foi o recurso
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">Toque numa área para ver só as emendas dela.</p>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-[15rem_1fr] md:gap-14">
          <Rosca fatias={fatias} total={total} ativa={area} />

          <ul className="space-y-2">
            {fatias.map((fatia) => {
              const ativa = area === fatia.id;
              return (
                <li key={fatia.id}>
                  <button
                    type="button"
                    aria-pressed={ativa}
                    onClick={() => setArea(ativa ? null : fatia.id)}
                    className={cn(
                      "w-full rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      ativa ? "bg-muted" : "hover:bg-muted/60",
                      area && !ativa && "opacity-55"
                    )}
                  >
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <span className="flex items-center gap-2 font-semibold text-foreground">
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: fatia.cor }} aria-hidden="true" />
                        {fatia.rotulo}
                        <span className="text-xs font-normal text-muted-foreground">
                          {fatia.quantidade} {fatia.quantidade === 1 ? "emenda" : "emendas"}
                        </span>
                      </span>
                      <span className="text-sm">
                        <strong className="text-foreground">{porcentagem(fatia.parte)}</strong>{" "}
                        <span className="text-muted-foreground">({formatarReais(fatia.valor)})</span>
                      </span>
                    </span>
                    <span className="mt-2 block h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                      <span
                        className="block h-full rounded-full"
                        style={{ width: `${Math.max(fatia.parte * 100, 1.5)}%`, backgroundColor: fatia.cor }}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="titulo-lista" className="mt-12">
        <h2 id="titulo-lista" className="sr-only">
          Lista de emendas
        </h2>
        <label htmlFor="busca-emendas" className="sr-only">
          Pesquisar emendas
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="busca-emendas"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Pesquisar por entidade, escola, esporte ou número da emenda"
            className="h-14 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-base shadow-soft placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {visiveis.length} {visiveis.length === 1 ? "emenda" : "emendas"} · {formatarReais(somaVisivel)}
            {area && ` · ${ROTULO[area]}`}
          </p>
          {filtrando && (
            <button
              type="button"
              onClick={limpar}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-medium text-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Ver todas
            </button>
          )}
        </div>

        {visiveis.length > 0 ? (
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((emenda) => (
              <li key={emenda.numero}>
                <CartaoEmenda emenda={emenda} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <p className="font-heading text-lg font-bold text-foreground">Nenhuma emenda encontrada</p>
            <p className="mt-1 text-sm text-muted-foreground">Tente outro termo ou veja a lista completa.</p>
            <button
              type="button"
              onClick={limpar}
              className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </section>
    </>
  );
}
