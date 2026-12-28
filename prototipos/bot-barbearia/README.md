# Bot Telegram — Agendamento Barbearia (Império Digital)

Protótipo original pt-BR, só biblioteca padrão, sem chave/rede.

Fluxo: menu → serviço (corte/barba/combo/pezinho com preço e duração) →
barbeiro → dia (próximos 5 dias abertos) → horário livre → nome → confirmação.
Também: serviços/preços, funcionamento/endereço, cancelar, atendente.
Fechado domingo/segunda; "sem preferência" pega o barbeiro livre.

Para uso real: ligar `responder()` ao Bot API oficial do Telegram com token
do dono, persistir `Agenda.reservas` (hoje em memória) e trocar
serviços/preços/endereço/barbeiros pelos reais.

Testes: `python3 -m unittest test_bot -v`
