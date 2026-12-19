# Página /linha-verde: seis documentos (modo projeto existente, versão curta)

Data: 2026-12-18. Pedido do Matheus: material explicativo da Linha Verde para quem comenta "eu quero" no Reels, como aba do site.

## 1. PRD

**Público:** morador de Santa Maria que tem sofá, colchão, móvel ou geladeira para descartar e chega pelo direct, no celular.
**Problema:** a pessoa não sabe como pedir o recolhimento e larga o material na rua.
**Resultado:** em 30 segundos ela entende que o pedido é pelo formulário da Prefeitura e o que precisa ter em mãos.

Primeira versão: passo a passo do pedido, aviso de que depende de aprovação da fiscalização, botão para o canal oficial, guia de destino por tipo de resíduo, contato para denúncia e para o gabinete.
Fora: formulário próprio (o pedido é da Prefeitura), telefone não confirmado, prazo de atendimento (nenhuma fonte informa).

Aceite: toda informação com fonte; botão abre a página oficial; 375 px sem rolagem lateral; menu sem estouro entre 1024 e 1440 px; build limpo.

## 2. TRD

Página estática em `src/app/linha-verde/page.tsx`, mesma pilha do site, sem JavaScript próprio, sem dados de cidadão.

## 3. Fluxo

Reels, comentário "eu quero", direct com o link, página, botão, login da Prefeitura, formulário. Sem cadastro: a página avisa antes que ele é necessário. Pedido negado ou dúvida: contato do gabinete.

## 4. Briefing de UI/UX

Mesma estrutura de /emendas: faixa verde, cartões claros, Archivo e Inter. Ação principal em amarelo já na primeira tela do celular. `scroll-craft`: não, página de serviço.

## 5. Schema

Não se aplica.

## 6. Plano

Página, menu, cabeçalho escuro, sitemap, conferência no navegador, build. Publicação só com o OK do Matheus.

## Fontes e o que ficou de fora

1. `santamaria.rs.gov.br/descarte-legal/linha-verde`, `/onde-destinar-bens-inserviveis-e-outros`, `/coleta-seletiva`, `/sustentar`, lidas em 2026-12-18.
2. Denúncia (153 e WhatsApp 55 99167-8452): notícia 31130 da Prefeitura, feriado de setembro de 2026.
3. Não publicados por falta de confirmação: 3921-7151 (notícia de 2011), 97400-5551 (Diário, abril de 2024) e o WhatsApp da Asmar (a Prefeitura escreve 98111-0146 e o Diário 98111-1046).

## Revisão de 2026-12-18 (pedido do Matheus: melhorar e pesquisar mais)

Dados em `src/lib/linha-verde.ts`; botão de copiar em `src/components/linha-verde/copiar-modelo.tsx` (único JavaScript próprio da página).

Entrou: foto do vídeo, 7.500 toneladas por ano, login pelo gov.br, link direto ao formulário (serviço 863), modelo de pedido para copiar, 15 ecopontos com horário, dias da coleta seletiva, atuação do mandato (PLC 5/2026 e Lei 7241/2026) e dúvidas comuns.

Fontes novas:
1. Página inicial do Descarte Legal: 7.500 toneladas por ano pela Coleta de Focos. As 20 toneladas por dia são conta nossa (7.500 / 365).
2. Tela de login da Prefeitura: entrada com gov.br.
3. Notícia 30744 (01/06/2026): ecopontos recebem linha branca. Lançou com 11; o mapa oficial do Sustentar.E tem 15, com horário e contato.
4. Notícia 31554 (18/12/2026): reconfirma o 153 e o WhatsApp 55 99167-8452.
5. Código de Posturas, arts. 283 e de penalidades. O valor da multa ficou de fora: é em UFM e o valor atual não foi confirmado.
6. Roteiro da coleta seletiva: imagem da página oficial, válido desde 08/05/2023.

Não publicados: nomes e celulares dos responsáveis pelos ecopontos (dado pessoal, estão no mapa oficial). Prazo de recolhimento: nenhuma fonte informa.
Ao mudar a situação do PLC 5/2026, revisar também o texto desta página.

## Simplificação de 2026-12-18 (pedido do Matheus)

"Tem que ficar mais fácil para a população entender, destaca coisas importantes." Referência: a arte "Cohab mais limpa" (quatro passos numerados, exemplos, frases curtas).

Mudou: quatro passos de uma linha, aviso amarelo "Não coloque na calçada antes da resposta", lista item e destino em destaque, ecopontos e coleta seletiva recolhidos (abrem pelo link, `abrir-pelo-link.tsx`), 20 toneladas por dia como número principal (7.500 por ano na fonte), quatro dúvidas. Lei da Zeladoria saiu daqui porque já está na página inicial. Foto trocada pelo quadro de 38,9 s, sorrindo.
