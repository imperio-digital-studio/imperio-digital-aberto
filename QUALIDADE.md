# Império Digital — Coordenação de qualidade (27/12/2026)

Revisão do que existe em `CATALOGO.md`, nas 7 listas de categoria e em `prototipos/` nesta data. Nota é julgamento sobre o registro existente, não sobre promessa. Nada aqui declara publicado, vendido ou testado além do que os arquivos provam.

## Critérios (0–10)
Licença limpa e verificada na fonte · adaptação pt-BR de verdade (não cópia) · teste registrado · pronto para doar/vender sem risco à conta/marca · esforço restante.

## Catálogo e listas — nota geral: 7,5/10
- **Pontos fortes:** 7 categorias cobertas; regra de ouro escrita; travas corretas e explícitas — CC NC só doar (cursos), GPL obriga fonte, OFL nunca vender fonte sozinha, Pixabay não empacotar standalone, WhatsApp não-oficial = risco de ban (só Telegram/Cloud API oficial p/ cliente), domínio público EUA ≠ Brasil (morte+71, tradução própria).
- **O que tira nota:** vários itens ainda com "reconfirmar no LICENSE oficial" e URL de fonte secundária no `CATALOGO.md` (OpenTTD, SuperTuxKart, Luanti, WordPress temas, Bootstrap exemplos, Freesound, Pixabay, Telegraf) — esses **não** estão verificados e não podem baixar/usar até reconfirmar. Dark Reader: MIT do repo pode divergir dos termos do site. Evolution: Apache com condições extras, não é Apache puro.
- **Regra de portão:** item com "reconfirmar" = nota máxima 6 até guardar cópia datada do LICENSE oficial. Item NC nunca entra em oferta paga nem como isca.

## Protótipos com teste registrado
| Protótipo | Nota registrada | Prova no arquivo | Falta p/ 9–10 |
|---|---|---|---|
| Template negócio local | 8,5 | HTTP 200 local, âncoras, mobile 820px, acessibilidade básica | Nicho real, foto, WhatsApp real, mapa, prova social verdadeira; trocar contatos de exemplo |
| 2048 pt-BR | 8 (lógica 9, tela 7) | `node test.js` 20/20, 200 partidas simuladas | Testar navegador/celular real, animação, desfazer |
| Bot Telegram | 8 | 8 testes unitários OK, demo sem rede/token | Cliente Telegram real, persistência, dados da loja |
| Jogo da velha pt-BR | 8 (lógica 9, tela 7) | `node test.js` 8/8, IA nunca perde nas simulações | Testar navegador real, animação |

## Protótipos sem TESTE.md nesta revisão — nota: não avaliado
Existem pastas em produção por outros agentes (bots barbearia/pizzaria, calculadora, cardápio, cobrinha, curso HTML, ebook, extensões, forca, kit ícones, loja, memória, página captura, portfólio etc.). Sem `TESTE.md` com comando e resultado, **não declarar pronto/testado**. Portão: cada um só entra no catálogo vendável/doável com teste registrado, nota honesta e limites escritos, igual aos 4 acima.

## Prioridades (ordem de ataque)
1. **Template negócio local personalizado p/ 1 nicho** — maior nota, licença própria, vendável como serviço; fechar contatos reais antes de qualquer publicação.
2. **2048 + jogo da velha testados em celular real** — vitrine grátis Império Digital; sem esse teste, nota trava em 8.
3. **Bot Telegram plugado de verdade** (token de teste, persistência) — caminho seguro, sem risco WhatsApp.
4. **Reconfirmar LICENSE oficial** dos itens marcados "reconfirmar" ou rebaixar/remover do catálogo — qualidade é não vender licença duvidosa.
5. **Ebook curto domínio público Brasil** (conta morte+71 em `ebooks.md`, tradução própria) — médio esforço, valor é a tradução.
6. **Kit ícones/fonte com guia pt-BR** — só curadoria+guia, nunca arquivo cru, fonte nunca sozinha.
7. **Curso NC só como doação separada** — nunca misturar com oferta paga; certificado só curso livre Império Digital, sem MEC/logo alheio.

## Fora / proibido nesta frente
Planilha/infoproduto (ordem do Riva), clone uBlock/Bitwarden, WhatsApp não-oficial p/ cliente pagante sem aviso escrito de ban, vender item NC, vender fonte OFL sozinha, empacotar som Pixabay avulso, usar marca/logo original como nossa, publicar protótipo com contato/preço de exemplo.

## Portão de qualidade p/ todo agente novo
Buscar → verificar licença na fonte oficial → reescrever/adaptar pt-BR → testar com comando registrado em `TESTE.md` → nota honesta com limites → só então subir p/ pasta. Sem teste ou sem licença verificada: fica como candidato, não como produto.
