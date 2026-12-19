"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * O navegador interno do Instagram e de outros apps pode negar a API nova da
 * área de transferência. O método antigo costuma passar nesses casos.
 */
function copiarPeloMetodoAntigo(texto: string) {
  const campo = document.createElement("textarea");
  campo.value = texto;
  campo.readOnly = true;
  campo.style.position = "fixed";
  campo.style.opacity = "0";
  document.body.appendChild(campo);
  campo.select();
  const copiou = document.execCommand("copy");
  campo.remove();
  return copiou;
}

/** Texto do pedido pronto para colar no formulário da Prefeitura. */
export function CopiarModelo({ texto }: { texto: string }) {
  const [estado, setEstado] = useState<"parado" | "copiado" | "falhou">("parado");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("copiado");
    } catch {
      setEstado(copiarPeloMetodoAntigo(texto) ? "copiado" : "falhou");
    }
  }

  return (
    <div>
      <pre className="select-all whitespace-pre-wrap font-sans text-lg leading-relaxed text-foreground">{texto}</pre>
      <Button type="button" size="lg" onClick={copiar} className="mt-5 w-full sm:w-auto">
        {estado === "copiado" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        {estado === "copiado" ? "Texto copiado" : "Copiar texto"}
      </Button>
      <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
        {estado === "copiado" && "Agora cole no formulário e complete os dados."}
        {estado === "falhou" && "Não deu para copiar. Toque no texto acima e copie manualmente."}
      </p>
    </div>
  );
}
