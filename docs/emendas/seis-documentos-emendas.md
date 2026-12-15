# Página /emendas: seis documentos (modo projeto existente, versão curta)

Data: 2026-12-15. Pedido do Matheus: página no modelo de luizrobertomeneghetti.com/emendas-impositivas,
com as emendas do Givago, começando por 2026, na identidade visual do site.

## 1. PRD

**Público:** eleitor de Santa Maria, entidades beneficiadas, imprensa.
**Problema:** o mandato destina perto de R$ 1 milhão por ano em emendas impositivas e isso não aparece em lugar nenhum do site.
**Resultado:** uma página que mostra, em 30 segundos, quanto foi destinado, para quais áreas e para quem, com o documento oficial de cada emenda.

Funcionalidades da primeira versão:
1. Total destinado, número de emendas e de beneficiários.
2. Destaque da área com mais recurso.
3. Distribuição por área (gráfico de rosca e barras) que filtra a lista.
4. Busca por texto (objeto, entidade, número).
5. Cards por emenda: área, número, objeto, beneficiário, valor, link para o texto oficial na Câmara, nota de remanejamento quando houver.
6. Explicação curta do que é emenda impositiva e fonte dos dados.

Fora da primeira versão: ano de 2027 (emendas ainda em votação em 2026-12-15), situação de execução (pago, entregue), fotos por emenda.

Critérios de aceite:
1. Soma dos cards igual ao total exibido (R$ 983.009,70) e igual à soma dos documentos oficiais.
2. Clicar numa área filtra a lista; clicar de novo limpa.
3. Busca sem resultado mostra estado vazio com botão para limpar.
4. Funciona em 375 px sem rolagem lateral; sem erro no console; build limpo.
5. Nenhuma afirmação de execução que os documentos não comprovam.

## 2. TRD

Mesma pilha do site (Next.js 15, Tailwind v4, lucide). Página estática em `src/app/emendas/page.tsx`.
Dados em `src/lib/emendas.ts`, tipados e com campo `ano` para o exercício seguinte entrar sem mudar componente.
Gráfico em SVG próprio, sem biblioteca (o site corta peso de JS desde 2026-08-31).
Interatividade (filtro e busca) num único componente cliente, `src/components/emendas/painel-emendas.tsx`.
Sem banco, sem variável de ambiente, sem formulário novo.

Fonte dos dados: API pública do portal legislativo da Câmara (Città), proposições do autor Givago anexadas ao PL 10.128/2025 (PLOA 2026), mais as emendas modificativas de 2025-11-30/12-01 e os requerimentos de remanejamento de 2026-05-07. Cada card aponta para `cmsantamaria.cittatec.com.br/portal-legislativo/proposicoes/texto-original/<id>`.

## 3. Fluxo

1. Visitante chega pelo menu (item "Emendas") ou link direto.
2. Lê total e destaque; rola até a distribuição.
3. Toca numa área: lista filtra, contador atualiza, botão "Ver todas" aparece.
4. Digita na busca: lista filtra junto com a área. Sem resultado: mensagem e "Limpar filtros".
5. Abre o documento oficial em nova aba.
6. Fim da página: contato do gabinete.

Sem dados de espera (página estática). Ano 2027 aparece como "em votação", sem link.

## 4. Briefing de UI/UX

Referência aproveitada: faixa de título com seletor de ano, card de destaque escuro, rosca com barras clicáveis, busca, grade de cards com etiqueta de área.
Identidade Givago: verde `primary` na faixa de topo (mesmo padrão de /noticias), amarelo `accent` só no número principal e na dor, fundo creme, Archivo nos títulos, Inter no corpo, cards `rounded-2xl` com `shadow-soft`.
Cores das áreas tiradas da paleta do site (verde, azul, terracota, amarelo, azul do rodapé) mais dois neutros, com contraste AA nas etiquetas.
Acessibilidade: barras são botões com `aria-pressed`; busca com `label`; total do filtro anunciado em `aria-live`; respeita `prefers-reduced-motion`.
Texto sem hífen nem travessão (regra de copy do Matheus).
`scroll-craft`: recomendação não (página institucional de dados, decisão do Matheus em aberto).

## 5. Schema

Não há persistência. Estrutura de cada emenda em `src/lib/emendas.ts`:
`numero`, `ano` (exercício), `area`, `titulo`, `objeto`, `beneficiario`, `tipoBeneficiario` (entidade ou Prefeitura), `valor` (número em reais), `idPortal`, `nota?`.

## 6. Plano

1. Dados e testes de soma (script de conferência roda no build de tipos). Verifica: soma = 983.009,70.
2. Página e componente cliente. Verifica: tsc e `next build`.
3. Menu, cabeçalho escuro no topo, sitemap.
4. Conferência no navegador em 375, 768 e 1440 px, filtros e busca.
5. Commit local. Publicação (push) só com o OK do Matheus.
