# Teste — bot-barbearia (27/12/2026)

`python3 -m unittest test_bot -v` → **10/10 OK** em 0,020s.

Cobre: menu/serviços, fluxo completo (terça 29/12 09:00, R$ 30,00),
horário ocupado sai da lista, sem preferência pega barbeiro livre e lota,
domingo fechado, cancelar libera horário, cancelar inexistente/formato
errado, entrada inválida, combo R$ 50,00 + formato BRL, próximos dias
pulando fechados.

Nota: **8/10** — falta plugar cliente Telegram real, persistência da
agenda e lembrete antes do horário. Nada de terceiros executado, nada publicado.
