"use client";

import { useEffect } from "react";

/** Link para um <details> fechado só rola até ele. Aqui ele também abre. */
export function AbrirPeloLink() {
  useEffect(() => {
    function abrir(hash: string) {
      const alvo = hash ? document.getElementById(hash.slice(1)) : null;
      if (alvo instanceof HTMLDetailsElement) alvo.open = true;
    }
    // Pelo clique, e não só por hashchange: tocar de novo no mesmo link não muda o hash.
    function aoClicar(evento: MouseEvent) {
      const link = (evento.target as Element).closest?.('a[href^="#"]');
      if (link) abrir(link.getAttribute("href") ?? "");
    }
    abrir(window.location.hash);
    document.addEventListener("click", aoClicar);
    return () => document.removeEventListener("click", aoClicar);
  }, []);

  return null;
}
