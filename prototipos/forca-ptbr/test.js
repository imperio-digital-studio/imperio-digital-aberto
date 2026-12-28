const { PALAVRAS, normalizar, criarJogo, sortear } = require("./game.js");
let ok = 0, total = 0;
function t(nome, cond) { total++; if (cond) ok++; else console.log("FALHOU:", nome); }

t("normalizar acento", normalizar("ação") === "ACAO");
t("palavras >=10 com dica", PALAVRAS.length >= 10 && PALAVRAS.every(p => p.palavra && p.dica));

let j = criarJogo({ palavra: "BANANA", dica: "Fruta" });
t("exibição inicial", j.exibicao() === "_ _ _ _ _ _");
t("acerto", j.chutar("a").acertou === true && j.exibicao() === "_ A _ A _ A");
t("repetida não pune", j.chutar("A").ok === false && j.erros === 0);
t("erro conta", j.chutar("Z").acertou === false && j.erros === 1);
t("inválida", j.chutar("1").ok === false && j.chutar("AB").ok === false);
j.chutar("B"); j.chutar("N");
t("venceu", j.status() === "venceu");
t("após vencer bloqueia", j.chutar("C").ok === false);

let p = criarJogo({ palavra: "PRAIA", dica: "Mar" }, 3);
p.chutar("Z"); p.chutar("X"); p.chutar("Q");
t("perdeu no limite", p.status() === "perdeu" && p.revelar() === "PRAIA");

let a = criarJogo({ palavra: "AÇÃO", dica: "Fazer" });
a.chutar("a"); a.chutar("c"); a.chutar("o");
t("acentos jogáveis sem acento", a.status() === "venceu");

for (let i = 0; i < 200; i++) {
  const item = sortear();
  const g = criarJogo(item);
  for (const l of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") { if (g.status() !== "jogando") break; g.chutar(l); }
  if (!["venceu", "perdeu"].includes(g.status())) { t("simulação termina", false); break; }
  if (i === 199) t("200 simulações terminam", true);
}
console.log(`${ok}/${total} testes passaram`);
process.exit(ok === total ? 0 : 1);
