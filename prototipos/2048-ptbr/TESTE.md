# Teste — 2048 pt-BR Império Digital (protótipo 1)

Data: 2026-12-27. Não publicado. Só local.

## O que é
Reescrito do zero a partir do conceito (deslizar peças, somar iguais, chegar a 2048).
Nenhum código, arte ou texto de terceiros copiado. Marca Império Digital, pt-BR, sem propaganda, sem link externo.

Arquivos: `index.html` (tela), `style.css` (visual), `game.js` (lógica pura), `test.js` (teste automatizado).

Como abrir: abrir `index.html` no navegador. Setas do teclado, deslize no celular ou botões. Recorde salvo no navegador (localStorage).

## Teste automatizado
Comando: `node test.js` (Node v24.22.1)

Resultado em 2026-12-27: **20 casos passaram, 0 falharam**, exit 0.

Cobertura:
- Somar linha: [2,2,2,2]→[4,4], sem somar duas vezes no mesmo movimento, compactação, linha travada.
- Mover nas 4 direções com soma e pontos certos; movimento sem efeito não conta; tabuleiro original não é alterado; direção inválida dá erro.
- Peça nova 2 (90%) / 4 (10%) com sorteio determinístico; tabuleiro cheio retorna null; jogo novo começa com 2 peças.
- Fim de jogo (cheio sem par vizinho) e vitória (2048) detectados.
- Simulação: 200 partidas com movimentos aleatórios, todas terminaram e pontuaram (maior placar aleatório na rodada: 2.860).

Conferência extra: busca por links externos/propaganda nos arquivos — nenhum.

## Nota: 8/10
- Lógica: 9/10 — completa e testada, incluindo casos de borda.
- Tela/uso: 7/10 — jogável no teclado, toque e botões, recorde salvo; mas sem animação de deslize, sem som, sem desfazer, e a tela **não foi testada em navegador real** nesta rodada (só a lógica em Node).
- Para 9–10: testar em navegador/celular de verdade, animação curta, desfazer 1 jogada, compartilhar placar.

## Próximo passo sugerido
Testar no celular do Riva abrindo o arquivo; se aprovar, empacotar como primeiro item grátis da Império Digital (doar) antes de pensar em vender.
