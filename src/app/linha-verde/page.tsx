import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Cpu, Droplet, HardHat, Lightbulb, Recycle, Refrigerator, Sofa, TriangleAlert } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Trilha } from "@/components/trilha";
import { Button } from "@/components/ui/button";
import { AbrirPeloLink } from "@/components/linha-verde/abrir-pelo-link";
import { CopiarModelo } from "@/components/linha-verde/copiar-modelo";
import { PROJETOS_EM_TRAMITE } from "@/lib/conteudo";
import {
  COLETA_SELETIVA,
  ECOPONTOS,
  LINKS,
  MODELO_DE_PEDIDO,
  PERGUNTAS,
  TOTAL_ECOPONTOS,
} from "@/lib/linha-verde";

export const metadata: Metadata = {
  title: "Linha Verde: como descartar móveis, colchão e geladeira",
  alternates: { canonical: "/linha-verde" },
  description:
    "Passo a passo para pedir à Prefeitura de Santa Maria o recolhimento de móveis e colchões pela Linha Verde, os ecopontos que recebem geladeira e eletrônicos, e onde descartar cada coisa.",
};

const SERVE_PARA = ["Sofá", "Colchão", "Móveis velhos", "Geladeira", "Fogão"];

const PASSOS = [
  { titulo: "Abra o site", texto: "Toque no botão amarelo desta página." },
  { titulo: "Entre na sua conta", texto: "Pode usar o gov.br. Se não tiver, faça o cadastro na hora." },
  { titulo: "Diga o que é e mande fotos", texto: "Escreva também o endereço e o seu telefone." },
  { titulo: "Espere a resposta", texto: "A Prefeitura olha o pedido e avisa se vai buscar." },
];

const DESTINOS = [
  { icone: Sofa, item: "Sofá, colchão e móveis", destino: "Linha Verde", dica: "Peça pela internet.", href: LINKS.formulario },
  {
    icone: Refrigerator,
    item: "Geladeira, fogão e máquina de lavar",
    destino: "Linha Verde ou ecoponto",
    dica: "Peça para buscar ou leve você mesmo.",
    href: "#ecopontos",
  },
  { icone: Cpu, item: "Celular, TV, computador e pilhas", destino: "Ecoponto", dica: "Leve de graça, mesmo estragado.", href: "#ecopontos" },
  { icone: Recycle, item: "Papel, plástico, vidro e lata", destino: "Coleta seletiva", dica: "Limpo e separado do lixo comum.", href: "#coleta-seletiva" },
  { icone: Droplet, item: "Óleo de cozinha", destino: "Escola municipal", dica: "Em garrafa PET bem fechada.", href: LINKS.destinos },
  { icone: Lightbulb, item: "Lâmpada", destino: "Loja que vende", dica: "A loja é obrigada por lei a receber.", href: LINKS.destinos },
  { icone: HardHat, item: "Entulho de obra e pneu", destino: "Empresa especializada", dica: "Veja os contatos na lista da Prefeitura.", href: LINKS.destinos },
];

const PROJETO_POSTURAS = PROJETOS_EM_TRAMITE.find((p) => p.titulo === "Código de Posturas");

/** Folhas só em tons mais escuros que o fundo, para o contraste do texto não cair. */
const FUNDO_DE_FOLHAS = "bg-primary bg-[url(/images/textura-folhas.svg)] bg-[length:380px] md:bg-[length:520px]";

const TITULO = "font-heading text-3xl font-bold text-foreground md:text-5xl";
const SUMARIO =
  "flex min-h-16 cursor-pointer py-4 list-none items-center justify-between gap-4 font-heading text-xl font-bold text-foreground [&::-webkit-details-marker]:hidden";

function Seta() {
  return <ChevronDown className="h-6 w-6 shrink-0 text-primary group-open:rotate-180" aria-hidden="true" />;
}

function BotaoPedido() {
  return (
    <Button asChild variant="accent" size="lg" className="h-14 w-full text-lg font-bold sm:w-auto">
      <a href={LINKS.formulario} target="_blank" rel="noopener noreferrer">
        Fazer o meu pedido
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only">(abre o site da Prefeitura em nova aba)</span>
      </a>
    </Button>
  );
}

export default function PaginaLinhaVerde() {
  return (
    <>
      <Header />
      <AbrirPeloLink />
      <main id="conteudo">
        <section className={`${FUNDO_DE_FOLHAS} pb-12 pt-28 md:pb-20 md:pt-36`}>
          <div className="container-custom grid gap-8 px-4 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10 md:px-8">
            <div>
              <Trilha claro passos={[{ rotulo: "Linha Verde" }]} />
              <h1 className="font-heading text-4xl font-bold leading-tight text-primary-foreground lg:text-6xl">
                Sofá velho tem destino. <span className="block text-accent">Não é a rua.</span>
              </h1>
              <p className="mt-4 max-w-xl text-xl leading-relaxed text-primary-foreground">
                Peça para a Prefeitura buscar. O nome do serviço é <strong className="text-accent">Linha Verde</strong>.
              </p>
              <ul aria-label="Serve para" className="mt-5 flex flex-wrap gap-2">
                {SERVE_PARA.map((item) => (
                  <li key={item} className="rounded-full bg-white/15 px-4 py-1.5 text-base font-medium text-primary-foreground">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <BotaoPedido />
              </div>
            </div>
            <Image
              src="/images/givago-linha-verde-cohab.webp"
              alt="Givago Ribeiro sorrindo na Cohab Santa Marta, com uma lixeira cheia ao fundo."
              width={1080}
              height={1250}
              priority
              sizes="(min-width: 768px) 38vw, 100vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_12%] md:aspect-[1080/1250]"
            />
          </div>
        </section>

        <section id="como-pedir" className="py-12 md:py-20">
          <div className="container-custom px-4 md:px-8">
            <h2 className={TITULO}>Como pedir</h2>
            <ol className="mt-6 grid gap-x-12 md:mt-8 md:grid-cols-2">
              {PASSOS.map(({ titulo, texto }, i) => (
                <li key={titulo} className="flex gap-4 border-b border-border py-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-2xl font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground md:text-2xl">{titulo}</h3>
                    <p className="mt-1 text-lg leading-snug text-muted-foreground">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex gap-4 rounded-2xl bg-accent p-5 text-accent-foreground md:items-center md:p-7">
              <TriangleAlert className="h-9 w-9 shrink-0" aria-hidden="true" />
              <p className="text-lg leading-snug md:text-xl">
                <strong className="block font-heading text-2xl md:text-3xl">Não coloque na calçada antes da resposta.</strong>
                <span className="mt-1 block">Nem todo pedido é aprovado.</span>
              </p>
            </div>

            <details className="group mt-6 rounded-2xl border border-border bg-card px-5">
              <summary className={SUMARIO}>
                Não sabe o que escrever? Copie aqui
                <Seta />
              </summary>
              <div className="pb-5">
                <CopiarModelo texto={MODELO_DE_PEDIDO} />
              </div>
            </details>
          </div>
        </section>

        <section id="onde-vai" className="bg-muted/40 py-12 md:py-20">
          <div className="container-custom px-4 md:px-8">
            <h2 className={TITULO}>O que você quer jogar fora?</h2>
            <p className="mt-3 text-lg text-muted-foreground">Cada coisa tem um lugar certo. Toque para ver.</p>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {DESTINOS.map(({ icone: Icone, item, destino, dica, href }) => (
                <li key={item}>
                  <a
                    href={href}
                    {...(href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-4 py-5"
                  >
                    <Icone className="h-9 w-9 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                    <span className="grid flex-1 gap-x-8 gap-y-1 md:grid-cols-[1.2fr_1fr_1.2fr] md:items-center">
                      <span className="text-lg font-medium leading-snug text-foreground">{item}</span>
                      <strong className="font-heading text-xl leading-snug text-primary group-hover:underline">{destino}</strong>
                      <span className="text-muted-foreground">{dica}</span>
                    </span>
                    <ChevronDown className="h-5 w-5 shrink-0 -rotate-90 text-primary" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-4">
              <details id="ecopontos" className="group rounded-2xl border border-border bg-card px-5">
                <summary className={SUMARIO}>
                  Onde ficam os {TOTAL_ECOPONTOS} ecopontos
                  <Seta />
                </summary>
                <div className="pb-6">
                  <p className="max-w-3xl text-lg leading-relaxed text-foreground">
                    É de graça, <strong>de segunda a sexta</strong>. Vai levar geladeira ou fogão?{" "}
                    <strong>Ligue antes</strong>: o telefone está{" "}
                    <a href={LINKS.mapaEcopontos} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">
                      no mapa
                    </a>
                    . Nas férias, o horário das escolas pode mudar.
                  </p>
                  {ECOPONTOS.map(({ regiao, pontos }) => (
                    <div key={regiao} className="mt-7">
                      <h3 className="border-b-2 border-primary pb-2 font-heading text-lg font-bold text-primary">{regiao}</h3>
                      <ul className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
                        {pontos.map(({ nome, endereco, horario }) => (
                          <li key={nome}>
                            <p className="font-bold text-foreground">{nome}</p>
                            <p className="text-muted-foreground">{endereco}</p>
                            <p className="text-muted-foreground">{horario}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>

              <details id="coleta-seletiva" className="group rounded-2xl border border-border bg-card px-5">
                <summary className={SUMARIO}>
                  Que dia passa a coleta seletiva
                  <Seta />
                </summary>
                <div className="pb-6">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b-2 border-primary font-heading text-foreground">
                        <th scope="col" className="py-3 pr-3">Dia</th>
                        <th scope="col" className="py-3 pr-3">De dia</th>
                        <th scope="col" className="py-3">À noite</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {COLETA_SELETIVA.map(({ dia, diurna, noturna }) => (
                        <tr key={dia} className="align-top">
                          <th scope="row" className="py-3 pr-3 font-bold text-foreground">{dia}</th>
                          <td className="py-3 pr-3 text-muted-foreground">{diurna}</td>
                          <td className="py-3 text-muted-foreground">{noturna}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-4 text-muted-foreground">
                    Seu bairro tem mais de uma área? Veja a sua{" "}
                    <a href={LINKS.seletiva} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">
                      no mapa da Prefeitura
                    </a>
                    . Roteiro publicado em maio de 2023.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <section className={`${FUNDO_DE_FOLHAS} py-12 text-primary-foreground md:py-20`}>
          <div className="container-custom grid gap-10 px-4 md:grid-cols-2 md:items-center md:px-8">
            <div>
              <p className="font-heading text-6xl font-bold leading-none text-accent lg:text-8xl">20 toneladas</p>
              <p className="mt-3 text-xl leading-snug">
                de lixo são recolhidas <strong>por dia</strong>, em média, de lugares proibidos em Santa Maria.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold">Viu alguém jogando lixo na rua? Denuncie.</h2>
              <p className="mt-3 text-lg leading-relaxed">
                Jogar lixo na rua ou em terreno é proibido e <strong>pode dar multa</strong>.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <Button asChild variant="accent" size="lg" className="h-14 text-lg font-bold">
                  <a href="tel:153">Ligar 153</a>
                </Button>
                <Button asChild size="lg" className="h-14 bg-white/15 text-lg hover:bg-white/25">
                  <a href="https://wa.me/5555991678452" target="_blank" rel="noopener noreferrer">
                    WhatsApp (55) 99167-8452
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container-custom grid gap-12 px-4 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-8">
            <div>
              <h2 className={TITULO}>Dúvidas</h2>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {PERGUNTAS.map(({ pergunta, resposta }) => (
                  <details key={pergunta} className="group">
                    <summary className={SUMARIO}>
                      {pergunta}
                      <Seta />
                    </summary>
                    <p className="pb-5 text-lg leading-relaxed text-muted-foreground">{resposta}</p>
                  </details>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">Pediu e ninguém respondeu?</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                Fale com o nosso gabinete. A gente ajuda a cobrar uma resposta.
              </p>
              <Button asChild size="lg" variant="secondary" className="mt-5 h-14 w-full text-lg sm:w-auto">
                <Link href="/#contato">Falar com o gabinete</Link>
              </Button>
              {PROJETO_POSTURAS && (
                <p className="mt-8 border-t border-border pt-6 leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">Na Câmara:</strong> nosso projeto ({PROJETO_POSTURAS.numero}) quer a
                  comunidade ajudando a fiscalizar o lixo jogado na rua. Ele ainda está em análise.
                </p>
              )}
            </div>
          </div>
          <p className="container-custom mt-12 px-4 text-sm leading-relaxed text-muted-foreground md:px-8">
            A Linha Verde é um serviço da Prefeitura de Santa Maria, e as regras podem mudar. Consultado em 18/12/2026:{" "}
            <a href={LINKS.descarteLegal} className="underline underline-offset-4">Descarte Legal</a> (7.500 toneladas por
            ano, cerca de 20 por dia), <a href={LINKS.linhaVerde} className="underline underline-offset-4">Linha Verde</a>,{" "}
            <a href={LINKS.noticiaEcopontos} className="underline underline-offset-4">ecopontos</a> e{" "}
            <a href={LINKS.codigoDePosturas} className="underline underline-offset-4">Código de Posturas</a>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
