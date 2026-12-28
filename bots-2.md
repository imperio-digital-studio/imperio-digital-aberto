# Império Digital — Bots/automações abertos p/ pequenos negócios (rodada 2)

Agente 29/39, 2026-12-27. Complementa `bots.md` (grammY/Telegraf/python-telegram-bot, WhatsApp oficial x Baileys/WAHA/Evolution, Chatwoot) sem repetir. Regra: licença verificada na fonte, traduzir/adaptar/reescrever pt-BR marca Império Digital, nunca só copiar, nunca spam. Nada baixado/executado/publicado nesta busca.

## Veredito

- **Vender primeiro:** Activepieces (núcleo MIT) como motor de automação visual p/ cliente + Node-RED (Apache-2.0) p/ eventos/IoT/alerta. Licença limpa p/ hospedar e cobrar implantação/suporte.
- **Cuidado:** Typebot e n8n **não são open source OSI** (FSL / Sustainable Use License): pode usar p/ cliente, não pode vender/hospedar a plataforma como produto. Botpress MIT é só SDK/integrações da nuvem deles, não o construtor self-hosted. Flowise arquivado em 2026: só fork próprio com manutenção nossa.
- WhatsApp continua: oficial Meta p/ cliente pagante; não-oficial = risco ban (ver `bots.md`).

## Candidatos novos

| Candidato | URL oficial | Licença verificada | Adaptar pt-BR / produto | Esforço | Vender/doar | Risco |
|---|---|---|---|---|---|---|
| Activepieces | https://github.com/activepieces/activepieces | Community MIT; `packages/ee` licença comercial | Fluxos visuais: lead→planilha/CRM, pedido→aviso Telegram/e-mail, lembrete, relatório; templates pt-BR Império Digital | Médio (Docker+Postgres/Redis) | Vender implantação+mensalidade; doar 3 fluxos modelo | Não usar recurso enterprise sem licença; custo servidor/IA do cliente |
| Node-RED | https://github.com/node-red/node-red | Apache-2.0 (OpenJS Foundation) | Alerta estoque/temperatura, MQTT, webhook→Telegram, painel simples loja/oficina | Baixo-médio (1 processo) | Vender kit alerta; doar fluxo exemplo | Editor sem login por padrão: ativar adminAuth+HTTPS antes de expor; nós comunitários têm licenças próprias |
| Huginn | https://github.com/huginn/huginn | MIT | Vigiar preço/concorrente/edital, RSS/e-mail→resumo e alerta Telegram; digest diário p/ dono | Médio (Rails+worker+MySQL/Postgres) | Vender monitoramento; doar guia | Manutenção voluntária; scraping respeitar termos/robots e LGPD |
| Rasa Open Source | https://github.com/RasaHQ/rasa | Apache-2.0, **maintenance mode** | Chatbot FAQ/agendamento com NLU pt-BR treinado c/ frases próprias, canal Telegram/web | Alto | Só projeto sob medida; doar dataset exemplo | Legado: sem evolução upstream; custo treino/manutenção nosso |
| Botpress (repo atual) | https://github.com/botpress/botpress | MIT nos pacotes do repo (SDK/CLI/integrações); v12 antigo AGPL-3.0 legado | Integração própria p/ Botpress Cloud, bot suporte com IA | Médio | Vender implantação sobre nuvem deles; não vender como self-hosted | Runtime é nuvem paga deles; preço/quota reconfirmar antes de orçar |
| Windmill | https://github.com/windmill-labs/windmill | AGPLv3 no fonte (clientes/OpenAPI Apache-2.0); imagens Community incluem código enterprise/proprietário c/ limites | Scripts Python/TS viram formulário/API/cron: orçamento, relatório, rotina interna | Médio-alto (código) | Uso interno/cliente conforme AGPL ou licença comercial; não revender como serviço sem conferir | Armadilha: imagem pronta ≠ AGPL puro; vender/hospedar exige leitura do LICENSE ou contrato |
| Typebot | https://github.com/baptisteArno/typebot.io *(reconfirmar LICENSE no repo oficial)* | FSL-1.1-Apache-2.0 desde 2024 (antes AGPL); vira Apache-2.0 2 anos após cada release | Formulário conversacional lead/orçamento no site, fluxo pt-BR próprio | Baixo-médio | Pode construir bot p/ cliente; **não** vender acesso à instância nem hospedar p/ terceiros | Source-available, não OSI; nome/marca deles fora da nossa marca |
| n8n | reconfirmar em docs.n8n.io/license antes de usar | Sustainable Use License (fair-code, não OSI); enterprise separado | Automação interna e consultoria de fluxo no servidor do cliente | Baixo-médio | Consultoria/instalação interna sim; white-label/hospedar cobrando acesso, não sem acordo | Muita gente vende errado: cliente não pode montar fluxo na nossa instância paga sem licença embed |
| Flowise | https://github.com/FlowiseAI/Flowise | Apache-2.0 fora de `enterprise/` (comercial); repo **arquivado ago/2026** | Chat com documentos do negócio (RAG) reescrito/fork mantido por nós | Alto | Só se assumirmos manutenção/segurança do fork | Sem patch upstream: risco segurança; não prometer suporte do projeto |

## Pacotes Império Digital (reescrever, não copiar)

1. **Automação Essencial (Activepieces MIT):** 5 fluxos pt-BR — novo lead, pedido recebido, lembrete de horário, cobrança educada com opt-in, relatório semanal. Vender implantação + suporte.
2. **Alerta da Loja (Node-RED Apache):** webhook/MQTT→Telegram, painel local, login ativado. Vender kit + instalação.
3. **Vigia de Preço/Edital (Huginn MIT):** monitoramento com digest, fonte pública e respeito a termos. Vender mensalidade; doar modelo de digest.
4. **Orçamento Conversacional (Typebot FSL ou formulário próprio):** fluxo pt-BR no site do cliente, dados com consentimento LGPD. Cobrar o fluxo, não a plataforma.
5. **FAQ com IA local/documentos:** preferir Activepieces/Rasa; Flowise só fork auditado. Sem promessa de resposta perfeita, humano no circuito.

## Travas

- Guardar LICENSE/aviso da versão exata; enterprise/ee fora sem contrato.
- FSL/SUL/AGPL: ler antes de hospedar p/ terceiro ou cobrar acesso.
- LGPD/opt-in/opt-out, sem lista fria/spam, token fora de código/chat, saída p/ humano.
- Preço separa implantação, servidor, suporte e custo de API/mensagem (Meta/IA/nuvem).
- Testar protótipo local e registrar nota antes de ofertar; nada publicado sem ordem.

## Prioridade

1. Activepieces MIT — motor vendável limpo.
2. Node-RED Apache — alerta simples e barato.
3. Huginn MIT — monitoramento diferenciado.
4. Typebot/n8n — só dentro da licença, sem revender plataforma.
5. Rasa/Botpress/Windmill/Flowise — sob medida, com trava escrita.
