'use strict';
const { SIMBOLOS, criarJogo, virar, fecharErradas } = require('./game.js');
let ok = 0, total = 0;
function t(nome, cond) { total++; if (cond) ok++; else console.log('FALHOU:', nome); }
// baralho: 16 cartas, cada símbolo 2x
let j = criarJogo(SIMBOLOS, () => 0.5);
t('16 cartas', j.cartas.length === 16);
t('cada símbolo 2x', SIMBOLOS.every(s => j.cartas.filter(c => c.simbolo === s).length === 2));
// virar mesma carta 2x é inválido
t('1ª virada ok', virar(j, 0).ok);
t('mesma carta inválida', !virar(j, 0).ok);
// erro trava e fecha
let outro = j.cartas.find(c => c.simbolo !== j.cartas[0].simbolo && !c.virada);
let r = virar(j, outro.id);
t('erro detectado', r.resultado === 'errou' && j.jogadas === 1);
t('travado após erro', !virar(j, 5).ok);
fecharErradas(j, r.fechar);
t('destrava e fecha', !j.travado && !j.cartas[0].virada);
// par correto
let par = j.cartas.filter(c => c.simbolo === j.cartas[0].simbolo);
virar(j, par[0].id);
t('par detectado', virar(j, par[1].id).resultado === 'par' && j.pares === 1);
t('carta achada não vira', !virar(j, par[0].id).ok);
// vitória: resolver tudo
for (const s of SIMBOLOS) {
  const cs = j.cartas.filter(c => c.simbolo === s && !c.achada);
  if (cs.length === 2) { virar(j, cs[0].id); r = virar(j, cs[1].id); }
}
t('vitória', r.resultado === 'vitoria' && j.pares === 8);
// 200 partidas simuladas com memória perfeita sempre vencem em 8 jogadas
let vitorias = 0;
for (let n = 0; n < 200; n++) {
  const g = criarJogo();
  for (const s of SIMBOLOS) {
    const cs = g.cartas.filter(c => c.simbolo === s);
    virar(g, cs[0].id); const rr = virar(g, cs[1].id);
    if (rr.resultado === 'vitoria' && g.jogadas === 8) vitorias++;
  }
}
t('200 simulações vencem', vitorias === 200);
console.log(`${ok}/${total} testes passaram`);
process.exit(ok === total ? 0 : 1);
