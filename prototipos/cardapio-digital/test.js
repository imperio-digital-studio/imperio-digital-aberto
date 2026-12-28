// Teste local da lógica do carrinho: node test.js
const assert = require("assert");
const cart = require("./cart.js");

let ok = 0;
function caso(nome, fn) { fn(); ok++; console.log("OK -", nome); }

const frango = { id: "marmita-frango", nome: "Marmita de frango grelhado", preco: 22.90 };
const suco = { id: "suco", nome: "Suco natural 500ml", preco: 9.90 };

caso("carrinho vazio: total 0, sem link", () => {
  const c = cart.criarCarrinho();
  assert.strictEqual(cart.total(c), 0);
  assert.strictEqual(cart.quantidade(c), 0);
  assert.strictEqual(cart.linkWhatsApp(c, "5511999999999", "Sabor da Casa"), null);
});

caso("adicionar soma preço e quantidade", () => {
  const c = cart.criarCarrinho();
  cart.adicionar(c, frango); cart.adicionar(c, frango); cart.adicionar(c, suco);
  assert.strictEqual(cart.quantidade(c), 3);
  assert.ok(Math.abs(cart.total(c) - 55.70) < 0.001);
});

caso("remover diminui e apaga no zero", () => {
  const c = cart.criarCarrinho();
  cart.adicionar(c, suco); cart.remover(c, "suco"); cart.remover(c, "suco");
  assert.strictEqual(cart.quantidade(c), 0);
  assert.strictEqual(cart.total(c), 0);
});

caso("item inválido é recusado", () => {
  assert.throws(() => cart.adicionar(cart.criarCarrinho(), { nome: "x" }));
  assert.throws(() => cart.adicionar(cart.criarCarrinho(), { id: "x", preco: -1 }));
});

caso("moeda pt-BR", () => {
  assert.ok(cart.moeda(22.9).includes("22,90"));
  assert.ok(cart.moeda(22.9).includes("R$"));
});

caso("link WhatsApp com pedido e total codificados", () => {
  const c = cart.criarCarrinho();
  cart.adicionar(c, frango); cart.adicionar(c, frango); cart.adicionar(c, suco);
  const link = cart.linkWhatsApp(c, "5511999999999", "Sabor da Casa");
  assert.ok(link.startsWith("https://wa.me/5511999999999?text="));
  const texto = decodeURIComponent(link.split("?text=")[1]);
  assert.ok(texto.includes("2x Marmita de frango grelhado"));
  assert.ok(texto.includes("1x Suco natural 500ml"));
  assert.ok(texto.includes("55,70"));
});

console.log(`\n${ok}/6 casos passaram`);
