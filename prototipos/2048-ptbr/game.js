'use strict';
/* 2048 pt-BR — Império Digital
   Reescrito do zero a partir do conceito do jogo (deslizar e somar peças iguais).
   Nenhum código de terceiros copiado. Lógica pura, testável em Node e no navegador. */

const TAMANHO = 4;

function tabuleiroVazio() {
  return Array.from({ length: TAMANHO }, () => Array(TAMANHO).fill(0));
}

function clonar(tab) {
  return tab.map((linha) => linha.slice());
}

/* Desliza uma linha para a esquerda somando pares iguais uma única vez.
   Ex.: [2,2,2,2] -> [4,4,0,0] (pontos 8); [2,2,4,0] -> [4,4,0,0] (pontos 4). */
function deslizarLinha(linha) {
  const pecas = linha.filter((v) => v !== 0);
  const saida = [];
  let pontos = 0;
  for (let i = 0; i < pecas.length; i++) {
    if (i + 1 < pecas.length && pecas[i] === pecas[i + 1]) {
      const soma = pecas[i] * 2;
      saida.push(soma);
      pontos += soma;
      i++; // a peça somada não soma de novo neste movimento
    } else {
      saida.push(pecas[i]);
    }
  }
  while (saida.length < TAMANHO) saida.push(0);
  return { linha: saida, pontos };
}

function transpor(tab) {
  return tab[0].map((_, c) => tab.map((linha) => linha[c]));
}

function inverterLinhas(tab) {
  return tab.map((linha) => linha.slice().reverse());
}

function iguais(a, b) {
  return a.every((linha, i) => linha.every((v, j) => v === b[i][j]));
}

/* Move o tabuleiro. direcao: 'esquerda' | 'direita' | 'cima' | 'baixo'.
   Retorna { tabuleiro, pontos, mudou }. Não altera o tabuleiro recebido. */
function mover(tab, direcao) {
  let trabalho = clonar(tab);
  if (direcao === 'direita') trabalho = inverterLinhas(trabalho);
  else if (direcao === 'cima') trabalho = transpor(trabalho);
  else if (direcao === 'baixo') trabalho = inverterLinhas(transpor(trabalho));
  else if (direcao !== 'esquerda') throw new Error('Direção inválida: ' + direcao);

  let pontos = 0;
  trabalho = trabalho.map((linha) => {
    const r = deslizarLinha(linha);
    pontos += r.pontos;
    return r.linha;
  });

  if (direcao === 'direita') trabalho = inverterLinhas(trabalho);
  else if (direcao === 'cima') trabalho = transpor(trabalho);
  else if (direcao === 'baixo') trabalho = transpor(inverterLinhas(trabalho));

  return { tabuleiro: trabalho, pontos, mudou: !iguais(tab, trabalho) };
}

function casasLivres(tab) {
  const livres = [];
  tab.forEach((linha, i) => linha.forEach((v, j) => { if (v === 0) livres.push([i, j]); }));
  return livres;
}

/* Adiciona uma peça 2 (90%) ou 4 (10%) numa casa livre.
   rng injetável para teste determinístico. Retorna novo tabuleiro ou null se cheio. */
function adicionarPeca(tab, rng) {
  const sorteio = rng || Math.random;
  const livres = casasLivres(tab);
  if (!livres.length) return null;
  const [i, j] = livres[Math.floor(sorteio() * livres.length)];
  const novo = clonar(tab);
  novo[i][j] = sorteio() < 0.9 ? 2 : 4;
  return novo;
}

function novoJogo(rng) {
  let tab = tabuleiroVazio();
  tab = adicionarPeca(tab, rng);
  tab = adicionarPeca(tab, rng);
  return tab;
}

function temMovimento(tab) {
  if (casasLivres(tab).length) return true;
  for (let i = 0; i < TAMANHO; i++) {
    for (let j = 0; j < TAMANHO; j++) {
      if (j + 1 < TAMANHO && tab[i][j] === tab[i][j + 1]) return true;
      if (i + 1 < TAMANHO && tab[i][j] === tab[i + 1][j]) return true;
    }
  }
  return false;
}

function venceu(tab) {
  return tab.some((linha) => linha.some((v) => v >= 2048));
}

const api = { TAMANHO, tabuleiroVazio, deslizarLinha, mover, adicionarPeca, novoJogo, temMovimento, venceu, casasLivres };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.Jogo2048 = api;
