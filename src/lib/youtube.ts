/**
 * Vídeos do canal do mandato.
 *
 * Lê o feed RSS público do YouTube em vez da Data API: não precisa de chave,
 * e chave é justamente o tipo de coisa que se perdeu quando o código original
 * sumiu. O feed traz os 15 vídeos mais recentes.
 *
 * O feed não tem garantia: em 2026-10-15 respondeu 404 para todos os canais.
 * Quando falha, a seção usa a lista fixa VIDEOS_RESERVA de lib/conteudo.ts.
 */

import { VIDEOS_RESERVA } from "./conteudo";

const CANAL_ID = "UCnUdnnMeujqx2uAgkiDCThg";
const CANAL_URL = "https://www.youtube.com/@givagoribeirobr";

export interface Video {
  id: string;
  titulo: string;
  descricao: string;
  url: string;
  thumbnail: string;
  publicadoEm: string;
}

function extrair(xml: string, tag: string, desde = 0): { valor: string; fim: number } | null {
  const abre = xml.indexOf(`<${tag}`, desde);
  if (abre === -1) return null;
  const inicio = xml.indexOf(">", abre) + 1;
  const fecha = xml.indexOf(`</${tag}>`, inicio);
  if (fecha === -1) return null;
  return { valor: xml.slice(inicio, fecha), fim: fecha };
}

function decodificar(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function montar(id: string, titulo: string, descricao = "", publicadoEm = ""): Video {
  return {
    id,
    titulo,
    descricao,
    url: `https://www.youtube.com/watch?v=${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    publicadoEm,
  };
}

/**
 * Busca os vídeos do canal.
 *
 * Se o feed falhar ou vier vazio, devolve a lista fixa de reserva, para a
 * seção não sumir do site.
 */
export async function buscarVideos(quantidade = 6): Promise<Video[]> {
  const doFeed = await lerFeed(quantidade);
  if (doFeed.length) return doFeed;
  return VIDEOS_RESERVA.slice(0, quantidade).map((v) => montar(v.id, v.titulo));
}

async function lerFeed(quantidade: number): Promise<Video[]> {
  const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${CANAL_ID}`;

  let xml: string;
  try {
    const resposta = await fetch(feed, { next: { revalidate: 3600 } });
    if (!resposta.ok) return [];
    xml = await resposta.text();
  } catch {
    return [];
  }

  const videos: Video[] = [];
  let cursor = 0;

  while (videos.length < quantidade) {
    const entrada = xml.indexOf("<entry>", cursor);
    if (entrada === -1) break;
    const fimEntrada = xml.indexOf("</entry>", entrada);
    const bloco = xml.slice(entrada, fimEntrada);
    cursor = fimEntrada;

    const id = extrair(bloco, "yt:videoId")?.valor;
    const titulo = extrair(bloco, "title")?.valor;
    const publicado = extrair(bloco, "published")?.valor;
    const descricao = extrair(bloco, "media:description")?.valor ?? "";

    if (!id || !titulo) continue;
    // Título automático de live, sem assunto: não diz nada a quem chega.
    if (/^transmissão ao vivo de/i.test(decodificar(titulo))) continue;

    videos.push(montar(id, decodificar(titulo), decodificar(descricao).slice(0, 200), publicado ?? ""));
  }

  return videos;
}

export { CANAL_URL, CANAL_ID };
