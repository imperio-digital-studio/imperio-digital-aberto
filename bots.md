# Império Digital — Bots e automações WhatsApp/Telegram para pequenos negócios

Data: 2026-12-27. Regra: licença verificada, traduzir/adaptar de verdade, marca Império Digital, nunca só copiar, nunca spam. Nenhum código de terceiros foi baixado ou executado nesta pesquisa.

## Veredito curto

1. **Produto seguro para vender primeiro: bot Telegram** com grammY (MIT) sobre a Bot API oficial do Telegram. Sem custo por mensagem da plataforma; custo é hospedagem/manutenção. Cliente precisa aceitar que o público usa Telegram — no Brasil isso limita a venda, mas o risco de ban é baixo seguindo as regras da plataforma.
2. **WhatsApp para cliente pagante: só rota oficial** (WhatsApp Business Platform / Cloud API da Meta, direto ou via provedor/BSP). Tem custo por mensagem entregue conforme categoria/país, template aprovado para iniciar conversa fora da janela de atendimento, opt-in registrado e opt-out. Preço exato: reconfirmar na tabela oficial da Meta antes de orçar — não usar número de blog.
3. **WhatsApp não-oficial (Baileys, whatsapp-web.js, WAHA, Evolution via Baileys): não vender como solução segura.** A licença do código permite uso comercial, mas isso **não** autoriza perante o WhatsApp: conectar número como dispositivo vinculado/Web fora da API oficial viola os termos e pode gerar bloqueio temporário ou banimento permanente do número do cliente. Uso aceitável aqui: laboratório, número próprio descartável, protótipo interno — sempre com aviso de risco por escrito se um dia for demonstrado a cliente. Nunca disparo em massa, lista fria ou spam: além do ban, fere LGPD e a regra da casa.

## Candidatos reais e licença

### Telegram — caminho seguro

| Candidato | URL oficial | Licença | Uso comercial | Adaptar pt-BR (Império Digital) | Risco |
|---|---|---|---|---|---|
| Telegram Bot API (plataforma) | core.telegram.org/bots | Plataforma oficial, gratuita p/ desenvolvedor | Sim, dentro dos termos do Telegram | Bot criado via @BotFather; fluxos, menus e textos próprios em pt-BR | Baixo. Bot não inicia conversa: usuário chama primeiro. Limites de envio da plataforma; token é segredo total |
| grammY | https://github.com/grammyjs/grammY | MIT | Sim, manter aviso de copyright/licença | Framework TypeScript/JS: pedidos, agendamento, orçamento, FAQ, lembrete | Baixo; projeto ativo, plugins oficiais (menu, conversa, i18n) |
| Telegraf | https://github.com/telegraf/telegraf | MIT | Sim, manter aviso | Alternativa Node.js conhecida | Baixo na plataforma; manutenção/release mais lenta que grammY — preferir grammY em projeto novo |
| python-telegram-bot | https://github.com/python-telegram-bot/python-telegram-bot | LGPL-3.0 (exemplos em domínio público, segundo o projeto) | Sim usando como biblioteca; modificação da biblioteca segue LGPL | Alternativa Python se a automação já for Python | Baixo na plataforma; obrigação LGPL se redistribuir biblioteca modificada |

### WhatsApp — oficial x não-oficial

| Candidato | URL oficial | Licença do código | Oficial? | Adaptar pt-BR | Risco |
|---|---|---|---|---|---|
| WhatsApp Business Platform / Cloud API (Meta) | Documentação oficial da Meta (reconfirmar URL/preço antes de orçar) | Serviço da Meta, não é código aberto | **Sim** | Templates pt_BR aprovados: confirmação, lembrete, pedido pronto, orçamento; atendimento dentro da janela de 24h após mensagem do cliente | Custo por mensagem, aprovação de template, qualidade/opt-out afetam limite; sem risco de ban por cliente não-oficial se seguir política |
| Evolution API | https://raw.githubusercontent.com/EvolutionAPI/evolution-api/main/README.md | Apache-2.0 **com condições adicionais**: preservar logo/copyright no frontend e exibir aviso de uso; versões novas podem exigir ativação — reconfirmar no LICENSE oficial antes de usar | Suporta Cloud API oficial **e** rota Baileys não-oficial | Painel/fluxos pt-BR, integrações (Chatwoot, Typebot etc.) | Na rota Baileys: ban. Nas condições extras: não é Apache puro; marca Império Digital não pode apagar logo/aviso exigidos |
| Baileys | github.com/WhiskeySockets/Baileys | MIT | Não — biblioteca WebSocket p/ WhatsApp Web, sem afiliação com WhatsApp | Base técnica de protótipo | **Alto: ban do número**, quebra sem aviso quando o WhatsApp muda; projeto desaconselha bulk/automação em massa |
| whatsapp-web.js | https://docs.wwebjs.dev/ | Apache-2.0 | Não — controla WhatsApp Web em navegador (Puppeteer) | Protótipo reativo | **Alto: ban**; o próprio projeto avisa que WhatsApp não permite bots/clientes não-oficiais e não garante que não será bloqueado; exige navegador no servidor |
| WAHA | https://github.com/devlikeapro/ (repo waha) | Apache-2.0 no núcleo aberto | Não — API HTTP sobre sessão WhatsApp Web vinculada | API REST p/ integrar sistema próprio | **Alto: ban** igual aos demais não-oficiais; conferir o que é núcleo aberto x recurso pago na versão escolhida |
| Chatwoot (caixa de entrada) | https://github.com/chatwoot/chatwoot | MIT no núcleo; pasta `enterprise/` sob licença comercial separada | Conecta WhatsApp pela API oficial e Telegram por bot | Atendimento humano + bot na mesma caixa, macros e respostas pt-BR | Médio operacional (servidor, atualização); não usar recurso enterprise sem licença; custo Meta continua na rota oficial |

## Produtos vendáveis (adaptados, não cópia)

1. **Bot Telegram de pedidos/agendamento** (grammY): cardápio/serviços, horário, nome/telefone, resumo do pedido, aviso ao dono, botão falar com humano. Vender instalação + mensalidade de suporte/hospedagem.
2. **Bot Telegram de orçamento/FAQ**: perguntas guiadas, faixa de preço só se o cliente fornecer tabela, coleta de dados com consentimento, encaminhamento humano.
3. **WhatsApp oficial de confirmação/lembrete**: template utilidade aprovado, opt-in na reserva/compra, opt-out simples, registro de consentimento. Cobrar implantação + repasse transparente do custo Meta/provedor.
4. **Caixa única Chatwoot + bot**: Telegram e WhatsApp oficial no mesmo atendimento, respostas rápidas pt-BR, transferência bot→humano.
5. **Doação/isca**: guia pt-BR “bot sem ban: Telegram oficial x WhatsApp oficial x não-oficial” e modelo de fluxo de agendamento — sem entregar automação de spam.

## Travas obrigatórias antes de vender

- Reconferir LICENSE oficial da versão exata que será usada; guardar aviso MIT/Apache/LGPL no pacote.
- WhatsApp: contrato/proposta diz por escrito se é oficial ou não-oficial; não-oficial nunca com promessa de “sem ban”.
- LGPD: finalidade clara, consentimento/opt-in, opt-out, mínimo de dados, quem acessa, prazo de guarda; sem comprar lista, sem mensagem fria em massa.
- Segurança: token/chave fora do código e fora de chat; acesso do cliente revogável; backup da configuração/fluxos.
- Humano no circuito: toda automação tem saída para atendente e horário de atendimento.
- Preço: separar implantação, hospedagem, suporte e custo por mensagem Meta/provedor; reconfirmar tarifa oficial no dia do orçamento.

## Prioridade Império Digital

1. grammY Telegram agendamento/pedidos pt-BR — licença limpa, risco baixo, vitrine rápida.
2. Chatwoot núcleo MIT + Telegram — pacote atendimento para pequeno negócio.
3. WhatsApp Cloud API oficial — quando houver cliente pagante e conta Meta verificada; começar por lembrete/confirmação com opt-in.
4. Evolution/Baileys/WAHA/whatsapp-web.js — só estudo/protótipo interno, fora da oferta segura.
