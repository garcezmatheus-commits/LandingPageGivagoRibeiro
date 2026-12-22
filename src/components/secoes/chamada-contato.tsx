import { MessageSquare, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LinkContato } from "@/components/link-contato";
import { MANDATO } from "@/lib/conteudo";

/**
 * Convite para falar com o gabinete no meio da página.
 *
 * Ocupa a faixa da antiga Frase, que repetia um compromisso genérico. O
 * formulário fica no fim de uma página longa; aqui quem tem um problema acha
 * o caminho cedo. Sem WhatsApp por decisão do Matheus (2026-12-22).
 */
export function ChamadaContatoSection() {
  return (
    <section className="bg-primary py-14 md:py-20" aria-labelledby="chamada-titulo">
      <div className="container-custom flex flex-col gap-8 px-4 md:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2
            id="chamada-titulo"
            className="text-balance font-heading text-3xl font-bold leading-tight tracking-tight text-primary-foreground md:text-4xl"
          >
            Tem um problema na sua rua? O gabinete quer saber
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-primary-foreground/90">
            Escreva pelo site ou ligue. Atendimento de segunda a sexta-feira.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button asChild size="lg" variant="accent" className="px-6">
            <LinkContato assunto="Demanda do Bairro">
              <MessageSquare aria-hidden="true" />
              Fale com o gabinete
            </LinkContato>
          </Button>
          <Button
            asChild
            size="lg"
            className="border border-white/40 bg-transparent px-6 text-white hover:bg-white/10"
          >
            <a href="tel:+555532207220">
              <Phone aria-hidden="true" />
              Ligar: {MANDATO.telefone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
