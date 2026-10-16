/**
 * Atualiza a lista fixa de vídeos (VIDEOS_RESERVA em src/lib/conteudo.ts).
 *
 * Uso: node scripts/atualizar-videos.mjs
 *
 * Lê a página pública de vídeos do canal, sem chave de API. É raspagem de
 * página: o YouTube muda esse formato sem aviso, por isso roda só à mão e
 * nunca em produção. Se quebrar, a lista pode ser editada direto no arquivo.
 */

import { readFile, writeFile } from "node:fs/promises";

const CANAL = "https://www.youtube.com/@givagoribeirobr/videos";
const ARQUIVO = new URL("../src/lib/conteudo.ts", import.meta.url);
const QUANTIDADE = 6;
const INICIO = "// inicio:videos-reserva";
const FIM = "// fim:videos-reserva";

const resposta = await fetch(CANAL, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36",
    "Accept-Language": "pt-BR",
    // Pula a tela de consentimento de cookies.
    Cookie: "SOCS=CAI",
  },
});
if (!resposta.ok) throw new Error(`Página do canal respondeu ${resposta.status}`);

const html = await resposta.text();
const bloco = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
if (!bloco) throw new Error("ytInitialData não encontrado: o formato da página mudou.");

const videos = [];
(function percorrer(no) {
  if (videos.length >= QUANTIDADE || !no || typeof no !== "object") return;
  const lockup = no.lockupViewModel;
  if (lockup?.contentType === "LOCKUP_CONTENT_TYPE_VIDEO") {
    const titulo = lockup.metadata?.lockupMetadataViewModel?.title?.content;
    if (lockup.contentId && titulo && !videos.some((v) => v.id === lockup.contentId)) {
      videos.push({ id: lockup.contentId, titulo });
    }
  }
  for (const filho of Object.values(no)) percorrer(filho);
})(JSON.parse(bloco[1]));

if (!videos.length) throw new Error("Nenhum vídeo encontrado: o formato da página mudou.");

const fonte = await readFile(ARQUIVO, "utf8");
const a = fonte.indexOf(INICIO);
const b = fonte.indexOf(FIM);
if (a === -1 || b === -1) throw new Error("Marcadores da lista não encontrados em conteudo.ts.");

const linhas = videos.map((v) => `  { id: ${JSON.stringify(v.id)}, titulo: ${JSON.stringify(v.titulo)} },`);
const novo = `${fonte.slice(0, a)}${INICIO}\n${linhas.join("\n")}\n  ${fonte.slice(b)}`;
await writeFile(ARQUIVO, novo);

console.log(`${videos.length} vídeos gravados em src/lib/conteudo.ts:`);
for (const v of videos) console.log(`  ${v.id}  ${v.titulo}`);
