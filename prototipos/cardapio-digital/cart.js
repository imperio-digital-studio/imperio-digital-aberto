// Cardápio Digital — Império Digital (original, pt-BR)
// Lógica do carrinho separada da tela para poder testar sem navegador.
(function (root) {
  "use strict";

  function criarCarrinho() {
    return {}; // id -> { item, qtd }
  }

  function adicionar(carrinho, item) {
    if (!item || !item.id || !(item.preco >= 0)) throw new Error("item inválido");
    if (!carrinho[item.id]) carrinho[item.id] = { item: item, qtd: 0 };
    carrinho[item.id].qtd += 1;
    return carrinho;
  }

  function remover(carrinho, id) {
    if (carrinho[id]) {
      carrinho[id].qtd -= 1;
      if (carrinho[id].qtd <= 0) delete carrinho[id];
    }
    return carrinho;
  }

  function total(carrinho) {
    return Object.values(carrinho).reduce(function (soma, linha) {
      return soma + linha.item.preco * linha.qtd;
    }, 0);
  }

  function quantidade(carrinho) {
    return Object.values(carrinho).reduce(function (soma, linha) {
      return soma + linha.qtd;
    }, 0);
  }

  function moeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  // Monta a mensagem do pedido e o link do WhatsApp.
  // telefone: só dígitos com DDI+DDD, ex.: "5511999999999" (trocar pelo número real da loja).
  function linkWhatsApp(carrinho, telefone, nomeLoja) {
    var linhas = Object.values(carrinho);
    if (!linhas.length) return null;
    var texto = "Olá, " + nomeLoja + "! Quero fazer um pedido:\n";
    linhas.forEach(function (linha) {
      texto += "- " + linha.qtd + "x " + linha.item.nome +
        " (" + moeda(linha.item.preco * linha.qtd) + ")\n";
    });
    texto += "Total: " + moeda(total(carrinho));
    return "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto);
  }

  var api = { criarCarrinho, adicionar, remover, total, quantidade, moeda, linkWhatsApp };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CardapioCart = api;
})(typeof window !== "undefined" ? window : globalThis);
