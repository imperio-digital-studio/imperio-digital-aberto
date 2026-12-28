# Bot Telegram — atendimento pequeno negócio (Império Digital)

Protótipo **original** pt-BR, lógica pura Python (só biblioteca padrão), sem chave real, sem rede.
Menu, cardápio, horários/endereço, pedido com carrinho/total, confirmar/cancelar, atendente.

Rodar demo: `python3 bot.py` · Testes: `python3 -m unittest -v`

Para produção: criar bot no BotFather, guardar token em variável de ambiente (nunca no código),
plugar `responder(chat_id, texto)` num cliente Telegram (ex.: grammY MIT) e trocar `NEGOCIO`
pelos dados reais da loja. Sessões em memória — produção pede banco simples.
