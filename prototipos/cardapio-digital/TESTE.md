# Teste local — Cardápio Digital (27/12/2026)

- Lógica (`node test.js`): **6/6 casos OK** — carrinho vazio sem link, adicionar soma (2× R$ 22,90 + R$ 9,90 = R$ 55,70), remover até zerar, item inválido recusado, moeda pt-BR, link `wa.me` com pedido/total codificados.
- HTTP local: `/`, `/index.html`, `/style.css`, `/cart.js` todos **200** com tamanhos conferidos.
- Âncoras de categoria (`#pratos #lanches #bebidas #sobremesas`) batem com os `id` das seções.
- Mobile: grade vira 1 coluna ≤640px e barra de pedido empilha (CSS conferido; sem teste em aparelho real).

**Nota 8,5/10** — falta foto dos pratos, taxa de entrega/endereço no pedido e teste em celular real. Telefone e preços são exemplos: trocar antes de uso real. Nada publicado.
