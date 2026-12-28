# Império Digital — Jogos abertos traduzidos pt-BR, sem propaganda

Data: 27/12/2026. Regra: só candidato com licença conferida em fonte oficial/repo do projeto nesta rodada; nada baixado nem executado. Traduzir/adaptar de verdade, marca Império Digital só na nossa edição, crédito e licença do autor sempre junto. Sem propaganda = remover anúncio/analytics de terceiros da nossa build e não inserir anúncio nosso.

## Prioridade rápida (navegador, pouco texto)

| Jogo | Fonte oficial conferida | Licença exata | Adaptação pt-BR | Esforço | Doar/vender | Risco/trava |
|---|---|---|---|---|---|---|
| 2048 | https://github.com/gabrielecirulli/2048/blob/master/README.md | MIT | Interface, regras, tema Império Digital, modo treino | Baixo | Doar web; vender barato com aviso MIT | Fonte Clear Sans embutida tem licença própria: trocar por fonte OFL antes de distribuir |
| Hextris | https://github.com/Hextris/hextris | GPL-3.0-or-later | Tutorial/interface pt-BR, tema próprio, tirar analytics/anúncio se houver na build | Baixo | Doar; vender só entregando fonte GPL correspondente | Derivado distribuído continua GPL; nome/marca dos autores não vira nossa |
| Clumsy Bird | https://github.com/ellisonleao/clumsy-bird | GPL-3.0 (repo oficial arquivado; sites de terceiros dizem MIT — vale o repo) | Textos pt-BR, arte/tema brasileiros originais | Baixo–Médio | Doar; vender só com fonte GPL | Não confundir com Flappy Bird; conferir licença de cada asset no repo antes de baixar |
| A Dark Room | https://github.com/doublespeakgames/adarkroom | MPL-2.0 | Tradução completa do texto é o valor; glossário pt-BR, acessibilidade | Médio–Alto (muito texto) | Doar ou vender barato respeitando MPL por arquivo | Arquivos MPL modificados seguem MPL e fonte deles deve ficar disponível; conferir áudio/assets no repo |

## Jogos completos (desktop/mobile, mais esforço)

| Jogo | Fonte oficial conferida | Licença exata | Adaptação pt-BR | Esforço | Doar/vender | Risco/trava |
|---|---|---|---|---|---|---|
| Mindustry | https://github.com/Anuken/Mindustry | GPL-3.0 | Revisar/completar pt-BR, guia brasileiro, servidor comunitário sem anúncio | Alto | Doar; vender só com fonte GPL | Não usar nome/logo como marca nossa; build mobile/loja tem regras próprias |
| Shattered Pixel Dungeon | https://github.com/00-Evan/shattered-pixel-dungeon | GPL-3.0 | Revisar pt-BR, guia de iniciante brasileiro | Alto | Doar; vender só com fonte GPL | Autor vende versões em lojas: não sugerir endosso; crédito a Evan/Watabou |
| Endless Sky | https://raw.githubusercontent.com/endless-sky/endless-sky/master/docs/CONTRIBUTING.md | Código/texto GPL-3.0; arte/som por arquivo (domínio público, CC BY/CC BY-SA 3.0+ etc., listado no arquivo `copyright` do repo) | Traduzir missões/interface; pacote pt-BR | Muito alto | Doar; vender só com fonte GPL + créditos por asset | Auditar asset a asset; nada de NC/ND; tradução é obra derivada do texto GPL |
| The Battle for Wesnoth | https://wiki.wesnoth.org/Wesnoth:Copyrights | Código/conteúdo GPL-2.0-or-later; visual/áudio GPL-2.0-or-later ou CC BY-SA 4.0 | Campanha/tutorial pt-BR, revisar tradução | Alto | Doar; vender só com fonte GPL e créditos CC | Add-ons da comunidade têm licenças próprias: fora sem auditoria |
| SuperTuxKart | https://supertuxkart.net/Licensing | Código GPL-3.0; dados mistura GPL/CC BY/CC BY-SA/domínio público, por arquivo `licenses.txt` | pt-BR, pista brasileira original, sem anúncio | Alto | Doar | Auditar arte/música arquivo a arquivo; marcas reais proibidas no jogo |
| OpenTTD | https://github.com/OpenTTD/OpenTTD | GPL-2.0; componentes de terceiros com licenças próprias (ex.: Squirrel Zlib, fmt MIT) | Cenários/mapas brasileiros, tutorial pt-BR | Alto | Doar; vender só com fonte GPL | Assets gráficos/música são conjuntos separados: conferir licença do conjunto usado |
| Luanti (engine, ex-Minetest) | https://docs.luanti.org/for-creators/licensing/ e https://github.com/luanti-org/luanti/blob/master/LICENSE.txt | Engine e Minetest Game LGPL-2.1-or-later; texturas/sons CC BY-SA 3.0/4.0 e exceções no LICENSE.txt | Criar jogo brasileiro próprio sobre a engine, pt-BR | Alto | Doar; vender jogo próprio respeitando LGPL | Mods/jogos da comunidade: licença própria cada um; modificou a engine, publica a fonte modificada |
| DDNet | https://github.com/ddnet/ddnet7/blob/master/license.txt | Código Zlib; conteúdo em `data`/`datasrc` CC BY-SA 3.0 (fonte com licença própria); libs externas próprias | pt-BR, servidor brasileiro, mapas originais | Alto | Doar; vender serviço/servidor com avisos | Multiplayer exige servidor/moderação; conferir license.txt da versão exata antes de baixar |

## Fora / só com cautela

- **OpenRA** (https://github.com/openra/openra, engine GPL-3.0-or-later): os mods usam arquivos dos jogos originais Westwood/EA sob diretrizes de modding da franquia — não vender nem empacotar asset original. Só guia pt-BR/doação, sem redistribuir conteúdo EA.
- Qualquer clone com asset de franquia (Mario, Pokémon, Tetris com marca etc.): código aberto não libera arte/marca de terceiro.
- Jogo "grátis" sem LICENSE no repo oficial: fora até o autor declarar licença.

## Ordem sugerida

1. 2048 pt-BR (MIT, baixo) — vitrine.
2. Hextris pt-BR (GPL, baixo) — segundo jogo web, fonte publicada junto.
3. Clumsy Bird tema brasileiro (GPL, baixo–médio) — arte original nossa.
4. A Dark Room traduzido (MPL, médio–alto) — produto de texto, vender barato/doar.
5. Depois, um grande por vez: Mindustry ou Shattered Pixel Dungeon (guia + revisão pt-BR antes de fork).

Checklist antes de qualquer download/build: reler LICENSE/COPYING da versão exata, listar assets e licenças, trocar fonte/asset sem licença clara, manter créditos, publicar fonte quando GPL/MPL/LGPL exigir, remover analytics/anúncio, testar pt-BR no celular.
