"use client";

import * as React from "react";
import Link from "next/link";
import type { ASSUNTOS } from "@/lib/conteudo";

export const EVENTO_ASSUNTO = "givago:assunto-do-contato";

/** Leva ao formulário já com o assunto escolhido, se a pessoa ainda não escolheu outro. */
export const LinkContato = React.forwardRef<
  HTMLAnchorElement,
  Omit<React.ComponentPropsWithoutRef<typeof Link>, "href"> & { assunto: (typeof ASSUNTOS)[number] }
>(({ assunto, onClick, ...props }, ref) => (
  <Link
    ref={ref}
    href="/#contato"
    onClick={(e) => {
      onClick?.(e);
      window.dispatchEvent(new CustomEvent(EVENTO_ASSUNTO, { detail: assunto }));
    }}
    {...props}
  />
));
LinkContato.displayName = "LinkContato";
