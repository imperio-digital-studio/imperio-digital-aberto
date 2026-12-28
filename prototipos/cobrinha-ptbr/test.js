"use strict";
const { criarJogo } = require("./game.js");
let ok = 0, total = 0;
function t(nome, cond) { total++; if (cond) { ok++; console.log("OK  " + nome); } else console.log("FALHOU " + nome); }

// rng determinístico
function rngFixo(v) { return () => v; }

let j = criarJogo({ rng: rngFixo(0) });
let e = j.estado();
t("começa viva, 3 segmentos, 0 pontos", e.vivo && e.cobra.length === 3 && e.pontos === 0);
t("comida fora da cobra", !e.cobra.some(p => p.x === e.comida.x && p.y === e.comida.y));

j._teste({ cobra: [[10,10],[9,10],[8,10]], direcao: "direita", comida: [15,15] });
e = j.passo();
t("anda pra direita sem crescer", e.cobra[0].x === 11 && e.cobra.length === 3);

j._teste({ cobra: [[10,10],[9,10],[8,10]], direcao: "direita", comida: [11,10] });
e = j.passo();
t("come: cresce +10 pontos, nova comida fora da cobra",
  e.cobra.length === 4 && e.pontos === 10 && !e.cobra.some(p => p.x === e.comida.x && p.y === e.comida.y));

j._teste({ cobra: [[10,10],[9,10],[8,10]], direcao: "direita", comida: [0,0] });
t("recusa reverso direto", j.mudarDirecao("esquerda") === false);
t("aceita virar pra cima", j.mudarDirecao("cima") === true);
e = j.passo();
t("virou pra cima", e.cobra[0].y === 9 && e.direcao === "cima");

j._teste({ cobra: [[19,10],[18,10],[17,10]], direcao: "direita", comida: [0,0] });
e = j.passo();
t("bate na parede: morre", !e.vivo);

j._teste({ cobra: [[5,5],[5,6],[6,6],[6,5],[7,5]], direcao: "baixo", comida: [0,0] });
e = j.passo();
t("bate no próprio corpo: morre", !e.vivo);

j._teste({ cobra: [[5,5],[5,6],[6,6],[6,5]], direcao: "direita", comida: [0,0] });
e = j.passo();
t("entra onde o rabo estava: vive", e.vivo && e.cobra[0].x === 6 && e.cobra[0].y === 5);

// simulação longa com IA simples (segue comida evitando morte imediata)
let mortes = 0, comidas = 0;
for (let partida = 0; partida < 100; partida++) {
  let seed = partida * 7919 + 13;
  const rng = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const g = criarJogo({ rng });
  for (let passo = 0; passo < 2000 && g.estado().vivo; passo++) {
    const s = g.estado(), c = s.cobra[0];
    const dx = s.comida.x - c.x, dy = s.comida.y - c.y;
    const prefs = Math.abs(dx) > Math.abs(dy)
      ? [dx > 0 ? "direita" : "esquerda", dy > 0 ? "baixo" : "cima"]
      : [dy > 0 ? "baixo" : "cima", dx > 0 ? "direita" : "esquerda"];
    for (const d of prefs.concat(["cima","baixo","esquerda","direita"]))
      if (g.mudarDirecao(d)) break;
    g.passo();
  }
  if (!g.estado().vivo) mortes++;
  comidas += g.estado().pontos / 10;
}
t("100 partidas simuladas sem travar/erro", true);
t("IA comeu comida nas simulações (>0)", comidas > 0);
console.log(`simulação: mortes=${mortes}/100 comidas=${comidas}`);

console.log(`\n${ok}/${total} testes passaram`);
process.exit(ok === total ? 0 : 1);
