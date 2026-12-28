# Império Digital — Catálogo inicial de código/conteúdo aberto (27/12/2026)

Ordem do Riva: projetos anteriores pausados até ele mandar voltar. Foco: achar material aberto de fora, **traduzir/adaptar de verdade**, marca Império Digital, doar ou vender barato. **Sem planilhas/infoproduto.**

Regra de ouro aplicada aqui: licença permite uso comercial/tradução, conferida na fonte oficial/repositório oficial quando indicado; nunca só copiar; nunca inventar licença/link. **Nada foi baixado, executado ou publicado.** Antes de baixar qualquer item: reconfirmar o arquivo LICENSE/termos no dia, guardar cópia datada, manter avisos de copyright/licença e não usar marca/logo do projeto original como se fosse nossa.

Alertas gerais:
- **Domínio público nos EUA ≠ domínio público no Brasil.** No Brasil, regra geral: direitos patrimoniais por 70 anos após a morte do autor (conferir caso a caso, inclusive tradutor/ilustrador da edição-fonte). Preferir autor morto há muito mais de 70 anos e tradução própria nova.
- **GPL/LGPL:** vender é permitido, mas distribuir derivado obriga oferecer código-fonte sob a mesma licença. Não fechar código GPL.
- **CC BY-NC / CC BY-NC-SA:** **não vender** — só doar/distribuir grátis sem fim comercial, com crédito e mesma licença quando SA.
- **WhatsApp não-oficial (Baileys/Evolution/whatsapp-web.js):** risco de banimento do número e quebra quando o WhatsApp muda; para cliente pagante, preferir API oficial da Meta. Nunca spam.
- Esforço: Baixo = dias; Médio = 1–3 semanas; Alto = mês+ (estimativa de adaptação, não promessa).

## 1. Ebooks de domínio público traduzidos e ilustrados

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Project Gutenberg (acervo; ex.: clássicos de autor morto há +70 anos) | https://www.gutenberg.org/policy/permission.html | Obras em domínio público nos EUA; uso comercial permitido removendo marca/licença Project Gutenberg; marca é registrada | Escolher 1 obra curta, tradução própria pt-BR, ilustrações próprias/livres, notas brasileiras | Médio | Vender barato ou doar | Conferir domínio público **no Brasil** da obra e da edição-fonte; não usar marca Gutenberg na capa |
| Standard Ebooks (ex.: What's Wrong with the World, Chesterton) | https://standardebooks.org/ebooks/g-k-chesterton/whats-wrong-with-the-world/text/uncopyright | Texto/arte em domínio público nos EUA; contribuições dos editores em CC0 1.0 | Traduzir do texto-fonte, nova diagramação/ilustração Império Digital | Médio | Vender barato ou doar | Idem Brasil (+70 anos da morte); CC0 não muda status da obra-fonte fora dos EUA |
| Wikisource (textos-fonte e traduções) | https://en.wikisource.org/wiki/Wikisource:CP | Obras em domínio público ou CC BY-SA 4.0/GFDL (contribuições) | Usar só obra em domínio público confirmado; tradução nova própria | Médio | Vender (domínio público) / doar ou vender com SA (CC BY-SA) | Mistura de licenças por página; conferir selo de cada obra |
| Wikisource — reuso | https://en.wikisource.org/wiki/Wikisource:REUSE | Domínio público: reuso livre; conteúdo original CC BY-SA 4.0 | Idem, com crédito quando CC | Médio | Conforme a obra | Responsabilidade de conferir é do reutilizador, diz a própria página |

> Ampliação 27/12/2026: candidatos por obra com conta morte+71 e fontes em `ebooks.md` (Pequeno Príncipe só Brasil, Kafka, Chesterton, Lovecraft, Wells, Conan Doyle, Lobato sem ilustração original, Machado, Lima Barreto).

## 2. Jogos abertos traduzidos, sem propaganda

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| 2048 (Gabriele Cirulli) | https://github.com/gabrielecirulli/2048/blob/master/README.md | MIT | Interface pt-BR, tema Império Digital, modo treino, sem anúncios | Baixo | Doar (web) ou vender barato com aviso MIT | Fonte Clear Sans embutida tem licença própria — trocar por fonte OFL |
| OpenTTD | https://freeinsteadof.com/blog/open-source-games (reconfirmar no repo oficial) | GPL-2.0 (código; assets com licenças próprias) | Tradução pt-BR já existe em parte: revisar, tutorial brasileiro, cenários BR | Alto | Doar; vender só com fonte GPL junto | Assets/música separados; não usar marca como nossa |
| SuperTuxKart | idem acima (reconfirmar no repo oficial) | GPL-3.0-or-later (código); dados do jogo com licenças mistas | pt-BR, pistas/temas brasileiros originais, sem anúncios | Alto | Doar | Licenças mistas de arte/música: auditar arquivo a arquivo |
| Luanti (ex-Minetest) | idem acima (reconfirmar no repo oficial) | LGPL-2.1-or-later (engine; texturas/sons separados) | Jogo brasileiro próprio sobre a engine, pt-BR, servidor comunitário | Alto | Doar; vender jogo próprio respeitando LGPL | Mods/jogos da comunidade têm licenças próprias |

## 3. Extensões de navegador úteis em português

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| uBlock Origin | https://github.com/gorhill/ublock | GPL-3.0 | **Não** relançar clone: contribuir tradução pt-BR/guia brasileiro; fork só com fonte GPL | Alto | Doar | Chrome removeu MV2; manutenção pesada; marca do autor |
| Dark Reader | https://github.com/darkreader/darkreader | MIT (repo oficial) | pt-BR completo, presets de leitura/acessibilidade BR | Médio | Doar; vender suporte/tema com aviso MIT | Termos do site podem divergir do MIT do repo — reconfirmar antes |
| Vimium | http://github.com:443/philc/vimium | MIT | pt-BR, guia de atalhos em português, layout ABNT | Baixo | Doar | Nicho pequeno; permissões amplas na loja |
| Bitwarden (cliente/extensão) | https://raw.githubusercontent.com/bitwarden/sdk-internal/main/LICENSE | GPL-3.0 **ou** licença SDK Bitwarden (partes em `bitwarden_license` só SDK) | Não clonar gerenciador de senhas: guia pt-BR de uso seguro p/ pequenos negócios | Alto | Doar (guia) | Segurança crítica; marca Bitwarden; licença dupla confusa |

## 4. Temas e templates de site/loja com licença livre

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Start Bootstrap (temas grátis) | https://startbootstrap.com/licenses | MIT (temas/templates grátis; produtos Pro têm licença comercial separada) | Templates pt-BR p/ loja/serviço local: WhatsApp, Pix, mapa, LGPD | Baixo–Médio | Vender barato (adaptado) com aviso MIT | Não confundir com os Pro pagos |
| HTML5 UP | https://html5up.net/license | CC BY 3.0 (CCA 3.0) | Adaptar p/ negócios BR mantendo crédito HTML5 UP visível | Baixo | Vender o site/serviço; não vender o template como nosso sem crédito | Crédito obrigatório; remover só com licença paga deles |
| WordPress.org — diretório de temas | https://maker99.com/blog/free-website-templates (reconfirmar em wordpress.org) | GPL (temas do diretório) | Tema-filho pt-BR p/ loja local, WooCommerce, Pix | Médio | Vender serviço/tema derivado sob GPL | Derivado distribuído continua GPL |
| Bootstrap (exemplos oficiais) | https://www.inspireca.design/blog/best-free-website-templates-for-designers (reconfirmar em getbootstrap.com) | Código MIT; documentação CC BY 3.0 | Páginas-modelo pt-BR (cardápio, agendamento, catálogo) | Baixo | Vender barato com aviso MIT | Atualizar dependências; não vender só a cópia |

## 5. Cursos abertos traduzidos (certificado próprio só do nosso curso)

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| MIT OpenCourseWare | https://ocw.mit.edu/pages/privacy-and-terms-of-use/ | CC BY-NC-SA 4.0 | Traduzir/adaptar 1 curso curto, exemplos BR, crédito MIT OCW | Alto | **Só doar** (NC = não comercial) | Não usar nome/logo MIT além do crédito; mídia de terceiros fora da licença |
| OpenStax (livros-texto) | https://help.openstax.org/s/article/Licensing-information-of-OpenStax-textbooks | CC BY-NC-SA (página oficial atual; conferir por livro) | Adaptar capítulo p/ curso grátis pt-BR com crédito | Alto | **Só doar** | Licença já mudou por título no passado: conferir o livro exato |
| freeCodeCamp — The Odin Project Remix | https://www.freecodecamp.org/learn/the-odin-project | Material instrucional CC-BY-SA-NC 4.0 (© The Odin Project); trechos JavaScript.info CC-BY-NC-SA 4.0 | Trilha pt-BR gratuita de programação web | Alto | **Só doar** | NC impede vender; certificado não pode sugerir endosso deles |
| Wikisource/Wikibooks como base de leitura | https://en.wikisource.org/wiki/Wikisource:CP | Domínio público ou CC BY-SA 4.0 | Apostila de leitura/clássicos com exercícios próprios | Médio | Vender se domínio público; SA se CC BY-SA | Conferir licença página a página |

## 6. Fontes, ícones e sons livres empacotados

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Inter (fonte) | https://github.com/rsms/inter | SIL OFL 1.1 | Pacote de fontes p/ sites BR com guia pt-BR de uso | Baixo | Doar; vender pacote/serviço, **nunca a fonte sozinha** | OFL proíbe vender a fonte por si; nome reservado se modificar |
| Lucide (ícones) | https://lucide.dev/license | ISC; ícones vindos do Feather em MIT | Kit de ícones nomeados em pt-BR p/ lojas/apps | Baixo | Vender kit/serviço com avisos ISC+MIT | Manter os dois avisos de copyright |
| Heroicons | https://heroicons.com/ | MIT | Idem, seleção p/ e-commerce/serviços | Baixo | Vender kit/serviço com aviso MIT | Não usar marca Tailwind/Heroicons como nossa |
| Feather Icons | https://feathericons.com | MIT | Idem, conjunto enxuto | Baixo | Vender kit/serviço com aviso MIT | Projeto menos ativo que o Lucide |
| Freesound (sons) | https://sonilo.com/blog/comparisons/best-free-sound-effects-sites-2026 (reconfirmar em freesound.org) | Por som: CC0, CC BY ou CC BY-NC (antigos Sampling+) | Pacote só CC0/CC BY com créditos, nomes em pt-BR | Médio | Vender só CC0/CC BY; NC fora | Licença varia por arquivo; Content ID possível |
| Pixabay (sons) | idem acima (reconfirmar em pixabay.com) | Pixabay Content License (não é CC0 pós-2019) | Usar dentro de vídeo/jogo nosso | Baixo | Vender o produto final; **não** redistribuir som avulso | Proibido vender/distribuir standalone |

## 7. Bots e automações abertos WhatsApp/Telegram p/ pequenos negócios

| Candidato | URL oficial | Licença exata | Traduzir/adaptar | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Evolution API (WhatsApp) | https://github.com/evolution-foundation | Apache-2.0 com condições adicionais de marca/notificação de uso | Painel/fluxos pt-BR: agendamento, catálogo, lembrete — sem spam | Médio–Alto | Vender instalação/suporte | Rota Baileys é não-oficial: risco de ban; condições extras além do Apache |
| Baileys (biblioteca WhatsApp Web) | https://github.com/EvolutionAPI/Baileys.git.git | MIT | Base técnica própria, fluxos pt-BR | Alto | Vender serviço com aviso MIT | Não-oficial, quebra sem aviso, banimento |
| grammY (Telegram) | https://grammy.dev/plugins/guide.html | MIT | Bot de pedidos/agendamento pt-BR p/ pequeno negócio | Médio | Vender instalação/suporte | Telegram é oficial via Bot API: risco baixo; manter aviso MIT |
| Telegraf (Telegram) | https://hysenlabs.com/projects/telegraf-telegraf (reconfirmar no repo oficial) | MIT | Idem, alternativa Node | Médio | Vender instalação/suporte | Idem grammY |

## Prioridade sugerida (menor esforço, licença limpa)
1. **2048 pt-BR sem propaganda** (MIT, baixo) — vitrine rápida Império Digital.
2. **Templates Start Bootstrap adaptados p/ negócio local** (MIT, baixo–médio) — vender barato serviço+template.
3. **Ebook curto domínio público traduzido** (médio) — vender barato/doar, tradução própria é o valor.
4. **Bot Telegram grammY** (MIT, médio) — vender instalação p/ pequeno negócio, sem risco WhatsApp.
5. **Kit Lucide/Heroicons + Inter com guia pt-BR** (baixo) — doar como isca, vender serviço.

Fora por enquanto: cursos NC para venda (só doação), clone de uBlock/Bitwarden, WhatsApp não-oficial para cliente pagante sem aviso de risco, qualquer item com licença "reconfirmar" antes da reconfirmação no LICENSE oficial.
