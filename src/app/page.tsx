import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BotaoContatoFlutuante } from "@/components/botao-contato-flutuante";
import { HeroSection } from "@/components/secoes/hero";
import { CredenciaisSection } from "@/components/secoes/credenciais";
import { ApresentacaoSection } from "@/components/secoes/apresentacao";
import { PanoramaLegislativoSection } from "@/components/secoes/panorama-legislativo";
import { XisSection } from "@/components/secoes/xis";
import { ChamadaContatoSection } from "@/components/secoes/chamada-contato";
import { PilaresSection } from "@/components/secoes/pilares";
import { NoticiasSection } from "@/components/secoes/noticias";
import { MapaDeRiscoSection } from "@/components/secoes/mapa-de-risco";
import { YoutubeSection } from "@/components/secoes/youtube";
import { ContatoSection } from "@/components/secoes/contato";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <HeroSection />
        <CredenciaisSection />
        <PanoramaLegislativoSection />
        <XisSection />
        <ChamadaContatoSection />
        <NoticiasSection />
        <MapaDeRiscoSection />
        <PilaresSection />
        <ApresentacaoSection />
        <YoutubeSection />
        <ContatoSection />
      </main>
      <Footer />
      <BotaoContatoFlutuante />
    </>
  );
}
