'use strict';
const assert = require('node:assert');
const J = require('./game.js');

let passaram = 0;
function caso(nome, fn) { fn(); passaram++; console.log('OK  ' + nome); }

// deslizarLinha
caso('[2,2,2,2] -> [4,4,0,0], 8 pontos', () => {
  const r = J.deslizarLinha([2, 2, 2, 2]);
  assert.deepStrictEqual(r.linha, [4, 4, 0, 0]); assert.strictEqual(r.pontos, 8);
});
caso('[2,2,4,0] -> [4,4,0,0], sem somar duas vezes', () => {
  const r = J.deslizarLinha([2, 2, 4, 0]);
  assert.deepStrictEqual(r.linha, [4, 4, 0, 0]); assert.strictEqual(r.pontos, 4);
});
caso('[0,0,2,2] -> [4,0,0,0]', () => {
  assert.deepStrictEqual(J.deslizarLinha([0, 0, 2, 2]).linha, [4, 0, 0, 0]);
});
caso('[2,4,8,16] não muda, 0 pontos', () => {
  const r = J.deslizarLinha([2, 4, 8, 16]);
  assert.deepStrictEqual(r.linha, [2, 4, 8, 16]); assert.strictEqual(r.pontos, 0);
});
caso('[4,4,8,8] -> [8,16,0,0], 24 pontos', () => {
  const r = J.deslizarLinha([4, 4, 8, 8]);
  assert.deepStrictEqual(r.linha, [8, 16, 0, 0]); assert.strictEqual(r.pontos, 24);
});

// mover nas 4 direções
const base = [
  [2, 0, 2, 0],
  [0, 4, 0, 4],
  [2, 0, 0, 0],
  [0, 0, 0, 0],
];
caso('esquerda soma e compacta', () => {
  const r = J.mover(base, 'esquerda');
  assert.deepStrictEqual(r.tabuleiro[0], [4, 0, 0, 0]);
  assert.deepStrictEqual(r.tabuleiro[1], [8, 0, 0, 0]);
  assert.strictEqual(r.pontos, 12); assert.strictEqual(r.mudou, true);
});
caso('direita soma encostando na direita', () => {
  const r = J.mover(base, 'direita');
  assert.deepStrictEqual(r.tabuleiro[0], [0, 0, 0, 4]);
  assert.deepStrictEqual(r.tabuleiro[1], [0, 0, 0, 8]);
});
caso('cima soma coluna', () => {
  const r = J.mover(base, 'cima');
  assert.deepStrictEqual(r.tabuleiro.map((l) => l[0]), [4, 0, 0, 0]);
  assert.strictEqual(r.pontos, 4);
});
caso('baixo soma coluna encostando embaixo', () => {
  const r = J.mover(base, 'baixo');
  assert.deepStrictEqual(r.tabuleiro.map((l) => l[0]), [0, 0, 0, 4]);
});
caso('movimento sem efeito: mudou=false', () => {
  const travado = [[2, 4, 8, 16], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  assert.strictEqual(J.mover(travado, 'esquerda').mudou, false);
});
caso('mover não altera o tabuleiro original', () => {
  const copia = JSON.parse(JSON.stringify(base));
  J.mover(base, 'esquerda');
  assert.deepStrictEqual(base, copia);
});
caso('direção inválida lança erro', () => {
  assert.throws(() => J.mover(base, 'diagonal'));
});

// adicionarPeca / novoJogo com rng determinístico
caso('adicionarPeca põe 2 com rng baixo, sem mutar original', () => {
  const vazio = J.tabuleiroVazio();
  const r = J.adicionarPeca(vazio, () => 0);
  assert.strictEqual(r[0][0], 2);
  assert.strictEqual(vazio[0][0], 0);
});
caso('adicionarPeca põe 4 quando rng >= 0,9 no valor', () => {
  const seq = [0, 0.95]; let i = 0;
  const r = J.adicionarPeca(J.tabuleiroVazio(), () => seq[i++]);
  assert.strictEqual(r[0][0], 4);
});
caso('tabuleiro cheio: adicionarPeca retorna null', () => {
  const cheio = [[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]];
  assert.strictEqual(J.adicionarPeca(cheio, () => 0), null);
});
caso('novoJogo começa com exatamente 2 peças', () => {
  const tab = J.novoJogo(Math.random);
  const pecas = tab.flat().filter((v) => v !== 0);
  assert.strictEqual(pecas.length, 2);
  assert.ok(pecas.every((v) => v === 2 || v === 4));
});

// fim de jogo e vitória
caso('xadrez 2/4 cheio: sem movimento', () => {
  const cheio = [[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]];
  assert.strictEqual(J.temMovimento(cheio), false);
});
caso('cheio mas com par igual vizinho: tem movimento', () => {
  const tab = [[2, 2, 4, 8], [4, 8, 16, 32], [8, 16, 32, 64], [16, 32, 64, 128]];
  assert.strictEqual(J.temMovimento(tab), true);
});
caso('venceu detecta 2048', () => {
  const tab = J.tabuleiroVazio(); tab[2][3] = 2048;
  assert.strictEqual(J.venceu(tab), true);
  assert.strictEqual(J.venceu(J.tabuleiroVazio()), false);
});

// simulação: 200 partidas aleatórias só com movimentos válidos terminam sem travar
caso('simulação 200 partidas aleatórias termina e pontua', () => {
  const dirs = ['esquerda', 'direita', 'cima', 'baixo'];
  let maiorPlacar = 0;
  for (let p = 0; p < 200; p++) {
    let tab = J.novoJogo(Math.random);
    let placar = 0; let passos = 0;
    while (J.temMovimento(tab) && passos < 10000) {
      const r = J.mover(tab, dirs[Math.floor(Math.random() * 4)]);
      if (!r.mudou) { passos++; continue; }
      placar += r.pontos;
      tab = J.adicionarPeca(r.tabuleiro, Math.random) || r.tabuleiro;
      passos++;
    }
    assert.ok(passos < 10000, 'partida não terminou');
    assert.ok(placar > 0, 'placar zerado');
    maiorPlacar = Math.max(maiorPlacar, placar);
  }
  console.log('    maior placar aleatório em 200 partidas: ' + maiorPlacar);
});

console.log('\n' + passaram + ' casos passaram, 0 falharam.');
